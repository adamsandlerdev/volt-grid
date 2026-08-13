# Documentation

This folder explains how VoltGrid works under the hood — an electronics e-commerce storefront and admin API. Each document covers one area of the system: its purpose, design decisions, and the source files to inspect when debugging.

| Doc | What's inside |
| --- | --- |
| [schema.md](./schema.md) | Database tables, enums, relationships, indexes, and naming conventions. |
| [auth.md](./auth.md) | Sign-in flows, JWT + rotating refresh tokens, OAuth, email verification, password reset, roles. |
| [cart.md](./cart.md) | Guest vs authenticated carts, line-item management, stock checks, cart merge on login. |
| [checkout.md](./checkout.md) | Cart-to-order conversion, inventory holds, Stripe PaymentIntent, webhooks, and expiry. |
| [orders.md](./orders.md) | Admin fulfillment, refunds (reserve-then-charge + cleanup job), returns, order timeline. |
| [catalog.md](./catalog.md) | Categories, electronics products, storage/color variants, images, search indexing. |
| [ai.md](./ai.md) | Shopping assistant, recommendations, pluggable models, behavior without API keys. |
| [background-jobs.md](./background-jobs.md) | Queue + inline fallback, cron sweeps, analytics, logging and health checks. |

Setup instructions and local development steps are in the [root README](../README.md).
