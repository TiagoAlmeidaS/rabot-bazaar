# Rabot Bazaar

**The open marketplace for supply chain equipment and surplus**

Rabot Bazaar is an open-source, multi-vendor marketplace purpose-built for the supply chain industry. Buy, sell, and trade used warehouse equipment, forklifts, industrial racking, conveyors, robotics, packaging materials, and surplus inventory — all in one place.

Inspired by [Faire](https://faire.com), [eBay](https://ebay.com), and Craigslist. Built on [MedusaJS](https://medusajs.com) and [Mercur](https://github.com/mercurjs/mercur).

Part of the [Rabot Town](https://github.com/rabot-town) open-source community for supply chain professionals.

---

## Why Rabot Bazaar?

Supply chain teams constantly deal with excess inventory, decommissioned equipment, and capital assets that need to move fast. Existing general-purpose marketplaces (eBay, Facebook Marketplace, Craigslist) lack:

- Industry-specific categories (forklifts, racking, conveyor systems, WMS licenses)
- Condition grading tailored to industrial equipment
- Integration with shipping and freight logistics
- Trust mechanisms built for B2B transactions
- Bulk lot and pallet-level listings

Rabot Bazaar solves this for the supply chain community.

---

## Features

| Feature | Status |
|---|---|
| Multi-vendor marketplace | 🚧 In Development |
| Vendor registration & onboarding | 🚧 In Development |
| Product listing CRUD | 🚧 In Development |
| Supply chain category system | 🚧 In Development |
| Search with filters (category, condition, price, location) | 🚧 In Development |
| Buyer–seller messaging | 🚧 In Development |
| Image upload for listings | 🚧 In Development |
| Reputation & review system | 🚧 In Development |
| Escrow payments | 🗓 Planned |
| Freight/shipping integration (rabot-shipping) | 🗓 Planned |
| Bulk lot & pallet listings | 🗓 Planned |
| Equipment condition grading system | 🗓 Planned |
| API for WMS/ERP integration | 🗓 Planned |

---

## Equipment Categories

- **Forklifts & Lift Equipment** — counterbalance, reach trucks, pallet jacks, dock equipment
- **Warehouse Racking & Shelving** — selective pallet rack, drive-in, push-back, mezzanines
- **Conveyor Systems** — belt, roller, sortation, accumulation
- **Packaging Equipment** — stretch wrappers, case sealers, label applicators, scales
- **Robotics & Automation** — AMRs, AGVs, robotic arms, vision systems
- **Material Handling** — carts, dollies, bins, totes, containers
- **HVLS Fans & Climate** — large industrial fans, dock levelers, dock seals
- **Surplus Inventory** — excess stock, liquidation lots, MRO supplies
- **WMS / Software Licenses** — used software subscriptions, license transfers

---

## Architecture

```
rabot-bazaar/
├── apps/
│   ├── api/              # MedusaJS backend (Node.js, PostgreSQL, Redis)
│   ├── storefront/       # Next.js buyer-facing storefront
│   └── vendor-panel/     # Next.js vendor dashboard
├── packages/
│   └── shared/           # Shared TypeScript types and utilities
├── docker-compose.yml    # Local dev services (Postgres, Redis, MinIO)
└── turbo.json            # Turborepo monorepo config
```

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Clients                              │
│  ┌─────────────────┐   ┌─────────────────────────────────┐  │
│  │   Storefront    │   │        Vendor Panel             │  │
│  │  (Next.js)      │   │        (Next.js)                │  │
│  │  Port 3000      │   │        Port 3001                │  │
│  └────────┬────────┘   └───────────────┬─────────────────┘  │
└───────────┼────────────────────────────┼────────────────────┘
            │                            │
            ▼                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    MedusaJS API                             │
│                   (Node.js / Port 9000)                     │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐   │
│  │ Listings │ │ Vendors  │ │Messaging │ │  Reputation  │   │
│  │ Module   │ │ Module   │ │ Module   │ │  Module      │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────┘   │
│  ┌──────────┐ ┌──────────────────────────────────────────┐  │
│  │  Escrow  │ │        MedusaJS Core                     │  │
│  │  Module  │ │  (Products, Orders, Customers, Payments) │  │
│  └──────────┘ └──────────────────────────────────────────┘  │
└──────────┬──────────────────────────────────────────────────┘
           │
           ▼
┌──────────────────────────────────────────────────┐
│                Infrastructure                    │
│  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │PostgreSQL│  │  Redis   │  │ MinIO (S3)    │  │
│  │  :5432   │  │  :6379   │  │ :9001         │  │
│  └──────────┘  └──────────┘  └───────────────┘  │
└──────────────────────────────────────────────────┘
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend / API | [MedusaJS v2](https://medusajs.com) (Node.js, TypeScript) |
| Storefront | [Next.js 14](https://nextjs.org) (App Router) |
| Vendor Panel | [Next.js 14](https://nextjs.org) (App Router) |
| UI Components | [shadcn/ui](https://ui.shadcn.com) + [Tailwind CSS](https://tailwindcss.com) |
| Database | [PostgreSQL 16](https://postgresql.org) |
| Cache / Queue | [Redis](https://redis.io) |
| File Storage | S3-compatible ([MinIO](https://min.io) for local dev) |
| Monorepo | [Turborepo](https://turbo.build) |
| Package Manager | [pnpm](https://pnpm.io) |

---

## Getting Started

### Prerequisites

- Node.js >= 20
- pnpm >= 9
- Docker + Docker Compose

### Installation

```bash
# Clone the repository
git clone https://github.com/rabot-town/rabot-bazaar.git
cd rabot-bazaar

# Install dependencies
pnpm install

# Start infrastructure services
docker-compose up -d

# Copy environment files
cp apps/api/.env.example apps/api/.env
cp apps/storefront/.env.example apps/storefront/.env.local
cp apps/vendor-panel/.env.example apps/vendor-panel/.env.local

# Run database migrations
pnpm --filter api db:migrate

# Seed initial data (categories, test vendors)
pnpm --filter api db:seed

# Start all services in development mode
pnpm dev
```

The services will be available at:
- **Storefront**: http://localhost:3000
- **Vendor Panel**: http://localhost:3001
- **API**: http://localhost:9000
- **Medusa Admin**: http://localhost:9000/app
- **MinIO Console**: http://localhost:9001

### Environment Variables

#### `apps/api/.env`

```env
DATABASE_URL=postgres://rabot:rabot@localhost:5432/rabot_bazaar
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-jwt-secret-here
COOKIE_SECRET=your-cookie-secret-here
STORE_CORS=http://localhost:3000
ADMIN_CORS=http://localhost:9000
AUTH_CORS=http://localhost:3000,http://localhost:3001

# S3 / MinIO
S3_FILE_URL=http://localhost:9000
S3_ACCESS_KEY_ID=minioadmin
S3_SECRET_ACCESS_KEY=minioadmin
S3_BUCKET=rabot-bazaar
S3_ENDPOINT=http://localhost:9000

# Payment (Stripe)
STRIPE_API_KEY=sk_test_...
```

#### `apps/storefront/.env.local`

```env
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:9000
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

---

## Development

```bash
# Run all apps
pnpm dev

# Run specific app
pnpm --filter storefront dev
pnpm --filter api dev
pnpm --filter vendor-panel dev

# Build all
pnpm build

# Run tests
pnpm test

# Lint
pnpm lint
```

---

## Project Structure

```
rabot-bazaar/
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── modules/
│   │   │   │   ├── listings/      # Custom listing module
│   │   │   │   ├── vendors/       # Vendor management module
│   │   │   │   ├── messaging/     # Buyer-seller messaging module
│   │   │   │   ├── escrow/        # Escrow payment module
│   │   │   │   └── reputation/    # Reviews and reputation module
│   │   │   └── api/               # Custom REST API routes
│   │   ├── medusa-config.ts
│   │   └── package.json
│   ├── storefront/
│   │   ├── src/
│   │   │   ├── app/               # Next.js App Router pages
│   │   │   └── components/        # UI components
│   │   ├── tailwind.config.ts
│   │   └── package.json
│   └── vendor-panel/
│       ├── src/
│       │   ├── app/
│       │   └── components/
│       └── package.json
├── packages/
│   └── shared/
│       ├── src/
│       │   ├── types/             # Shared TypeScript types
│       │   └── utils/             # Shared utilities
│       └── package.json
├── docker-compose.yml
├── turbo.json
└── package.json
```

---

## Inspiration & References

- **[Mercur](https://github.com/mercurjs/mercur)** — Multi-vendor marketplace built on MedusaJS; primary architecture reference
- **[MedusaJS](https://github.com/medusajs/medusa)** — The commerce engine powering Rabot Bazaar
- **[Faire](https://faire.com)** — Wholesale marketplace UX and vendor onboarding patterns
- **[eBay](https://ebay.com)** — Listing, search, and trust system reference
- **[Craigslist](https://craigslist.org)** — Simplicity-first classifieds UX

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](.github/CONTRIBUTING.md) before submitting a pull request.

See [open issues](https://github.com/rabot-town/rabot-bazaar/issues) for ways to get involved — including [bounty issues](https://github.com/rabot-town/rabot-bazaar/labels/bounty) with rewards for implementation.

---

## Related Rabot Town Projects

- [rabot-wms](https://github.com/rabot-town/rabot-wms) — Warehouse Management System
- [rabot-shipping](https://github.com/rabot-town/rabot-shipping) — Shipping integrations
- [rabot-ai](https://github.com/rabot-town/rabot-ai) — AI for supply chain

---

## License

MIT — see [LICENSE](LICENSE)

---

<p align="center">
  Built with care by the <a href="https://github.com/rabot-town">Rabot Town</a> community
</p>
