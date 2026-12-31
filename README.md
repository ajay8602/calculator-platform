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
- Zod for schema validation
- Node.js test runner for calculator and discovery tests

## Run locally
Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Before opening a pull request, run:

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Current implementation status
The homepage supports guest-first calculator browsing, category filters, catalogue search, and deterministic problem-to-calculator matching. Ten MVP calculators have deterministic calculation functions and automated tests. Guest-facing pages are implemented for Home Loan EMI, Percentage & Discount, and the remaining eight MVP calculators through a shared calculator workbench. The natural-language discovery preview is deterministic keyword matching, not an AI integration. AI interpretation, follow-up questions, richer guides, and account persistence remain future work.

## Security
See [docs/SECURITY.md](docs/SECURITY.md). Calculator inputs are validated with Zod before deterministic calculation, results are computed locally in the browser, and no login is required. The initial app disables the X-Powered-By header and adds baseline browser security headers. CSP, automated dependency/secret scanning, and a production security review remain outstanding. No application can be guaranteed completely secure.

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
