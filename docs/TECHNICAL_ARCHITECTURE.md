# Technical Architecture (Proposed)

## Initial stack
- Web: Next.js + React + TypeScript
- Styling: Tailwind CSS and an accessible component system
- Validation: Zod or an equivalent schema validator
- Calculation core: pure TypeScript functions, independent of React
- Tests: Vitest for calculation logic; Playwright for user journeys
- Charts: add a charting library only when a calculator needs it
- Deployment: decide after MVP hosting and operational requirements are known
- CI: GitHub Actions for lint, type-check, tests, and build

These are proposed choices, not locked decisions.

## High-level structure
```text
calculator-platform/
├── docs/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   │   └── calculators/
│   │       ├── finance/
│   │       ├── health/
│   │       ├── education/
│   │       ├── engineering/
│   │       ├── technology/
│   │       └── everyday/
│   ├── lib/
│   └── types/
├── tests/
├── .github/workflows/
├── package.json
└── README.md
```

## Calculator module contract
Each calculator should separate:
- Input types and validation schema
- Pure calculation function
- Result type and formatting
- Formula and assumptions explanation
- UI component
- Unit and edge-case tests

Calculation functions should not read browser state, perform network calls, or depend on UI components.

## Quality gates
Every change should pass formatting/linting, TypeScript checks, unit tests, and a production build. High-impact calculators require formula review and explicit assumptions.
