# Calculator Platform

A guest-first, AI-assisted calculator platform. Visitors can browse, discover, and use supported calculators before creating an account. Registration will be requested contextually for persistent features such as saved history and cross-device sync.

## Product direction
- Describe a problem in everyday language or browse the calculator catalogue.
- Use core calculators as a guest without a registration wall.
- Show transparent formulas, units, assumptions, and explanations.
- Use deterministic calculator functions for authoritative results.
- Introduce AI-assisted discovery with transparent usage limits and a deterministic fallback.
- Treat security, privacy, and safe handling of user input as core engineering requirements.

## Tech stack
- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Zod for schema validation at trust boundaries
- Vitest / Playwright planned for tests

## Run locally
Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Before opening a pull request, run:

```bash
npm run typecheck
npm run lint
npm run build
```

## Current implementation status
The first homepage foundation is in place: responsive guest-first landing page, catalogue-driven categories, calculator search/filtering, and a clearly labelled deterministic keyword preview. The preview is not an AI integration and does not perform calculations yet. Home Loan EMI is the first planned working calculator.

## Security
See [docs/SECURITY.md](docs/SECURITY.md). The initial app disables the X-Powered-By header and adds baseline browser security headers. Server-side validation, abuse/rate controls, CSP with deployment-appropriate nonce handling, and automated security checks must be implemented and verified before production. No application can be guaranteed completely secure.

## Documentation
- [Project vision](docs/PROJECT_VISION.md)
- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Homepage UX specification](docs/HOMEPAGE_UX_SPEC.md)
- [Calculator catalogue](docs/CALCULATOR_CATALOGUE.md)
- [Catalogue data schema](docs/CATALOGUE_DATA_SCHEMA.md)
- [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Security engineering baseline](docs/SECURITY.md)
- [Development roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Architecture decisions](docs/DECISIONS.md)
