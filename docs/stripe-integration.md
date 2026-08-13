# Stripe Integration

VoltGrid processes payments through Stripe PaymentIntents at checkout.

## Payment flow

1. `POST /api/checkout` — creates a PaymentIntent and returns `client_secret` to the frontend.
2. The frontend invokes `stripe.confirmPayment()` with that secret.
3. On success, Stripe fires a `payment_intent.succeeded` webhook.
4. The backend webhook handler finalizes the order and decrements variant inventory atomically.

Configure `STRIPE_SECRET_KEY` (backend) and `VITE_STRIPE_PUBLISHABLE_KEY` (frontend) in `.env`. When keys are absent, checkout falls back to a demo completion path for local development.

## Inventory reservation

When a PaymentIntent is created, the ordered quantity is reserved from `ProductVariant` stock inside a Prisma transaction. Insufficient inventory causes the transaction to roll back and returns a 409 to the frontend.

The reservation is released automatically if the PaymentIntent expires (Stripe TTL) and a `payment_intent.cancelled` webhook is received.
