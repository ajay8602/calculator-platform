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
│   │   ├── calculator-discovery/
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

## Calculator discovery module
The discovery experience should use a maintained catalogue of calculators. Each catalogue entry should describe:
- Stable calculator ID, name, category, and route.
- Problem types and common phrases it addresses.
- Intended audience and use cases.
- Required and optional inputs, including units.
- Related calculators and alternative tools.
- Guide/example availability.
- Relevant cautions and limitations.

A discovery flow can combine category browsing, keyword search, guided questions, and natural-language problem matching. Keep recommendation logic separate from calculator execution. Recommendations should return catalogue-backed calculator IDs and explain their relevance.

## Calculator module contract
Each calculator should separate:
- Input types and validation schema
- Pure calculation function
- Result type and formatting
- Formula and assumptions explanation
- User guide and worked example
- UI component
- Unit and edge-case tests

Calculation functions should not read browser state, perform network calls, or depend on UI components.

## Quality gates
Every change should pass formatting/linting, TypeScript checks, unit tests, and a production build. High-impact calculators require formula review and explicit assumptions. Discovery logic should be tested for ambiguous descriptions, missing details, and irrelevant matches.
