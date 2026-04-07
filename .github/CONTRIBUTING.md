# Contributing to Rabot Bazaar

Thank you for your interest in contributing to Rabot Bazaar! This project is part of the [Rabot Town](https://github.com/rabot-town) open-source community for supply chain professionals.

---

## Ways to Contribute

- **Fix a bug** — Browse [open bug reports](https://github.com/rabot-town/rabot-bazaar/labels/bug) and submit a PR
- **Build a feature** — Pick up a [bounty issue](https://github.com/rabot-town/rabot-bazaar/labels/bounty) or a [help wanted](https://github.com/rabot-town/rabot-bazaar/labels/help%20wanted) item
- **Improve documentation** — README, inline docs, architecture diagrams
- **Report a bug** — Use the [bug report template](ISSUE_TEMPLATE/bug_report.md)
- **Suggest a feature** — Use the [feature request template](ISSUE_TEMPLATE/feature_request.md)
- **Share domain expertise** — Supply chain professionals: help us get categories, attributes, and workflows right

---

## Getting Started

1. Fork the repo and clone your fork
2. Follow the [installation guide in README.md](../README.md#getting-started)
3. Create a branch: `git checkout -b feat/your-feature-name`
4. Make your changes
5. Run tests: `pnpm test`
6. Run lint: `pnpm lint`
7. Commit using [conventional commits](#commit-conventions)
8. Push and open a pull request against `main`

---

## Development Setup

```bash
git clone https://github.com/YOUR_FORK/rabot-bazaar.git
cd rabot-bazaar
pnpm install
docker-compose up -d
cp apps/api/.env.example apps/api/.env
pnpm dev
```

---

## Commit Conventions

We follow [Conventional Commits](https://www.conventionalcommits.org):

```
feat: add listing image upload
fix: correct price display in listing card
docs: update getting started guide
chore: upgrade MedusaJS to 2.1.0
refactor: extract ListingCard to shared component
test: add listing search filter tests
```

Types: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `perf`, `ci`

---

## Code Style

- **TypeScript** everywhere — no `any` types without a comment explaining why
- **Tailwind CSS** for styling — follow the design tokens in `apps/storefront/tailwind.config.ts`
- **shadcn/ui** components where applicable
- Functional components only (no class components)
- Prefer server components in Next.js App Router unless client interaction is needed
- Add JSDoc comments on exported functions and types

---

## Pull Request Guidelines

- Link your PR to an issue: `Closes #123`
- Keep PRs focused — one feature or fix per PR
- Add tests for new functionality
- Include screenshots for UI changes
- Update relevant documentation

---

## Architecture Decisions

When making significant architectural decisions, open a discussion first. Reference:
- [Mercur](https://github.com/mercurjs/mercur) — our primary architecture reference
- [MedusaJS docs](https://docs.medusajs.com) — the commerce engine

---

## Community

- GitHub Discussions: https://github.com/rabot-town/rabot-bazaar/discussions
- Rabot Town org: https://github.com/rabot-town

---

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](../LICENSE).
