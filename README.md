# VoltGrid — Electronics Store

VoltGrid is a full-stack **electronics e-commerce platform** built for selling gadgets, computers, audio gear, and smart home devices. It ships with a customer storefront, an admin console for inventory and fulfillment, Stripe-powered checkout, and an AI shopping assistant that helps customers find the right products or check order status.

**Stack:** NestJS · Prisma · PostgreSQL (pgvector) · Redis · React (Vite) · TypeScript · Tailwind · Stripe.

```
ecommerce-website/
├── backend/    NestJS API
├── frontend/   React SPA (storefront + admin)
└── docs/       Architecture and flow documentation
```

## What's included

- **Storefront** — browse electronics by category, keyword and semantic search, shopping cart, and Stripe checkout.
- **Admin panel** — manage products and categories, fulfill orders (status updates, refunds, returns), view customers, and monitor basic metrics.
- **Authentication** — email/password with verification emails, Google OAuth, and role-based access (Guest / Customer / Admin). Short-lived JWT access tokens with rotating opaque refresh tokens.
- **Checkout** — Stripe PaymentIntents, webhook capture, atomic inventory holds to prevent overselling, and idempotent refunds.
- **AI assistant** — streaming chat for product recommendations ("best laptop for coding under $1,200?") plus personalized suggestions. Supports Hugging Face and OpenAI-compatible models; falls back to full-text search when no model is configured.
- **Operations** — BullMQ job queue (with inline fallback), analytics events, structured logging, and health checks.

## Documentation

Detailed guides live in [`docs/`](./docs):
[schema](./docs/schema.md) ·
[auth](./docs/auth.md) ·
[cart](./docs/cart.md) ·
[checkout](./docs/checkout.md) ·
[orders](./docs/orders.md) ·
[catalog](./docs/catalog.md) ·
[ai](./docs/ai.md) ·
[background jobs](./docs/background-jobs.md).

## Setup and run

### Prerequisites
- **Node.js 20+**
- **PostgreSQL 14+** with **`pgvector`** and **`citext`**, plus a role that can `CREATE EXTENSION`.
  - macOS: `brew install postgresql@16 pgvector`
  - Debian/Ubuntu: `apt install postgresql postgresql-16-pgvector`
  - then `createdb ecommerce`
- **Redis** (optional) — powers the job queue. Set `QUEUE_ENABLED=false` to skip it.
- **SMTP sink** (optional) — [Mailpit](https://mailpit.axllent.org) works with the default `.env` (SMTP `:1025`, UI http://localhost:8025).

### Backend → http://localhost:4000/api
```bash
cd backend
cp .env.example .env          # set DATABASE_URL (Google/Stripe/AI keys optional)
npm install
npm run prisma:generate
npm run prisma:migrate        # schema + extensions
npm run db:seed               # demo electronics catalog, customers, orders
npm run start:dev
```

### Frontend → http://localhost:5173
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### Demo accounts
- Admin → `admin@voltgrid.test` / `Admin123!`
- Customer → `olivia.bennett@example.com` / `Password123!`

## Optional integrations
Everything below is optional — the store runs with sensible fallbacks when keys are missing.

- **Stripe** — `STRIPE_SECRET_KEY` (backend) + `VITE_STRIPE_PUBLISHABLE_KEY` (frontend). For webhooks: `stripe listen --forward-to localhost:4000/api/checkout/webhook` and set `STRIPE_WEBHOOK_SECRET`. Without keys, checkout uses a demo completion path.
- **Google OAuth** — `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`, callback `http://localhost:4000/api/auth/google/callback`.
- **AI models** — set `AI_CHAT_PROVIDER` / `AI_EMBEDDING_PROVIDER` (and HF or OpenAI-compatible keys) in `backend/.env`, then reindex with `POST /api/admin/catalog/reindex` and apply `backend/prisma/sql/ai-indexes.sql`. Details in [docs/ai.md](./docs/ai.md).

> All monetary values are stored and transmitted as integer cents (minor currency units).
