# Authentication & Authorization

VoltGrid supports two sign-in paths — email/password and Google OAuth — both producing the same session contract: **short-lived JWT access tokens** backed by **long-lived opaque refresh tokens** that rotate on every use. Role assignments (`GUEST`, `CUSTOMER`, `ADMIN`) govern route access through globally registered guards.

Server-side auth lives in [`backend/src/auth`](../backend/src/auth) and [`backend/src/common/guards`](../backend/src/common/guards). The storefront wires sessions through [`frontend/src/lib/api.ts`](../frontend/src/lib/api.ts) and [`frontend/src/providers/auth-provider.tsx`](../frontend/src/providers/auth-provider.tsx).

## Token model

| Token | Lifetime | Storage | Transport |
| --- | --- | --- | --- |
| **Access** (JWT) | short (`JWT_ACCESS_TTL`, default 15 min) | in-memory on the client | `Authorization: Bearer` header |
| **Refresh** (opaque) | long (`REFRESH_TOKEN_TTL_DAYS`, default 30 days) | **SHA-256 hash** in `refresh_tokens` | `httpOnly` cookie |

- Access JWT payload: `{ sub: userId, email, role }`, signed with `JWT_ACCESS_SECRET`.
- Refresh token: 48 bytes of CSPRNG (`generateOpaqueToken`). Only the raw cookie value is ever exposed; the database stores `sha256(token)` so a leak cannot be replayed.
- Cookie flags: `httpOnly`, `sameSite=lax`, `secure` in production, path `/`.
- `TokenService` (`token.service.ts`) handles issuance, rotation, and revocation; `AuthService` (`auth.service.ts`) owns credentials, OAuth, and verification flows.

## Registration + email verification

```mermaid
sequenceDiagram
  participant U as Shopper
  participant API as Backend
  participant M as Mailer (queue)
  U->>API: POST /auth/register {email,password,name}
  API->>API: reject if email already taken
  API->>API: create User (CUSTOMER, emailVerifiedAt=null)
  API->>API: create VerificationToken (sha256, 24h, EMAIL_VERIFICATION)
  API->>M: enqueue verification email (link with raw token)
  API-->>U: "Check your email to verify"
  U->>API: POST /auth/verify-email {token}
  API->>API: atomically consume token (single-use)
  API->>API: set emailVerifiedAt; activate if INVITED
  API-->>U: "Email verified, you can sign in"
```

- Passwords are hashed with **argon2id** before persistence.
- Verification tokens are single-use: an atomic conditional `updateMany` (`consumedAt IS NULL AND expiresAt > now`) prevents concurrent redemptions from double-spending.
- Unverified accounts may exist but **cannot sign in** — `validateCredentials` requires `emailVerifiedAt`.
- Verification activates `INVITED` accounts; it does **not** restore `SUSPENDED` or `DEACTIVATED` ones.

## Credential login

```mermaid
sequenceDiagram
  participant U as Browser
  participant API as Backend
  U->>API: POST /auth/login {email,password} (+ x-cart-token if guest)
  API->>API: argon2.verify; require verified + active account
  API->>API: merge guest cart into the user account
  API->>API: issue access JWT + create refresh token
  API-->>U: 200 {accessToken, user} + Set-Cookie: refresh_token (httpOnly)
```

- After a successful login, any guest cart (`x-cart-token`) is folded into the user's cart via `CartService.mergeGuestCartIntoUser` — devices added before authentication remain in the bag.
- Login failures return a generic message (`Invalid email or password`) to avoid revealing which emails are registered.

## Google OAuth

```mermaid
sequenceDiagram
  participant U as Browser
  participant API as Backend
  participant G as Google
  U->>API: GET /auth/google
  API->>G: redirect to consent screen
  G-->>API: GET /auth/google/callback?code=...
  API->>API: find-or-create user, link OAuthAccount, mark verified
  API->>API: issue access JWT + refresh token (Set-Cookie)
  API-->>U: 302 redirect to {WEB_APP_URL}/auth/callback
  U->>API: POST /auth/refresh  (restores access token from cookie)
  U->>API: POST /cart/merge    (folds guest cart into account)
```

- `findOrCreateGoogleUser` matches on `(provider, providerAccountId)` and upserts by email; Google sign-ins are treated as email-verified.
- The OAuth redirect cannot carry `x-cart-token`, so after `/auth/callback` restores the session the frontend calls `POST /cart/merge`.
- When Google credentials are absent, the strategy initializes with placeholders and fails only at the real handshake — the rest of the store continues to operate.

## Refresh-token rotation & reuse detection

```mermaid
sequenceDiagram
  participant U as Browser
  participant API as Backend
  U->>API: POST /auth/refresh (cookie: refresh_token)
  API->>API: hash token, look up record
  alt valid & not revoked & not expired
    API->>API: create NEW refresh token
    API->>API: revoke old (revokedAt, replacedById = new)
    API-->>U: {accessToken, user} + new refresh cookie
  else revoked token replayed (theft)
    API->>API: revoke ALL tokens for the user (kill lineage)
    API-->>U: 401
  end
```

- **Every** refresh rotates the token (single-use). The superseded token references its replacement via `replacedById`.
- Submitting an already-revoked token triggers theft detection — the user's entire refresh lineage is revoked and a fresh login is required everywhere.

## Logout & password reset

- **Logout** (`POST /auth/logout`): revokes the presented refresh token and clears the cookie.
- **Forgot** (`POST /auth/password/forgot`): always returns success (no enumeration); sends a reset token (1 h TTL) only when the account has a password.
- **Reset** (`POST /auth/password/reset`): consumes the token, updates the argon2 hash, and **revokes every session** (`revokeAllForUser`) so a stolen refresh cookie cannot survive the reset. New password must be 8–72 characters.

## Authorization

Three global guards execute in order on every request ([`app.module.ts`](../backend/src/app.module.ts)):

1. **`ThrottlerGuard`** — rate limiting (120 req / 60 s by default).
2. **`JwtAuthGuard`** — validates the bearer JWT. On `@Public()` routes a missing or invalid token is acceptable, but a *valid* one is still decoded and attached (public endpoints may personalize). `JwtStrategy.validate` reloads the user and rejects suspended or deleted accounts.
3. **`RolesGuard`** — checks `@Roles(...)` against `user.role`.

| Decorator | Effect |
| --- | --- |
| `@Public()` | No auth required (token attached if present). |
| `@Roles(Role.ADMIN)` | Caller needs that role (or one of the listed ones). |
| `@CurrentUser()` | Injects `{ id, email, role }` for the signed-in user. |

What each role enables in practice:

- **GUEST** — unsigned visitor; can browse electronics, maintain a guest cart, and complete checkout.
- **CUSTOMER** — registered account with order history and personalized AI recommendations.
- **ADMIN** — full catalog, order, and customer management plus the admin dashboard.

Default policy is **deny** — routes without `@Public()` require a matching role.

## Frontend session handling

- The access token resides **in memory only** (`api.ts`) — never in `localStorage`, limiting XSS exposure from storage.
- An axios interceptor performs a **single-flight** `/auth/refresh` on `401` and retries once; concurrent 401s share that one refresh.
- `AuthProvider` restores the session on load by calling `/auth/refresh` (the cookie is the durable credential).
- `RequireAuth` (`components/route-guards.tsx`) gates routes by auth and role — unsigned shoppers redirect to `/login`, wrong-role users bounce to `/`.

## Security properties (summary)

- argon2id password hashing; opaque refresh tokens stored only as SHA-256 hashes.
- Single-use rotating refresh tokens with stolen-token lineage revocation.
- Email verification before login; password reset kills all sessions.
- No user enumeration on login / forgot-password / resend-verification.
- `httpOnly` refresh cookie; access token in memory only.
- Production refuses to boot with the default `JWT_ACCESS_SECRET`.
- Global rate limiting on all routes.
