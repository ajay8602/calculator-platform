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

## Hybrid calculator discovery and recommendation engine

### Design principle
Use AI to understand what a person means; use the maintained catalogue and deterministic code to decide which tools exist and to perform calculations. AI is an interpretation aid, not the source of truth for calculator availability, formulas, or numerical results.

### Request flow
1. Accept a free-text problem description.
2. Run deterministic preprocessing and metadata/keyword matching against the catalogue.
3. Optionally use an AI interpretation adapter to identify intent, entities, candidate input values, units, and ambiguity in the user's description.
4. Normalize extracted values and validate them against calculator input schemas.
5. Combine semantic intent match, metadata/keyword match, and input compatibility into a ranked set of catalogue calculator IDs.
6. If critical information is missing or confidence is low, ask a focused follow-up question rather than making an unsupported assumption.
7. Explain why the top recommendation fits and show relevant alternatives with their differences.
8. After user confirmation, pass validated values to the selected calculator UI.
9. Run the calculator's deterministic, tested calculation function and display formula, assumptions, units, and result explanation.

### Deterministic fallback
If the AI adapter is unavailable, the platform must still provide catalogue browsing, keyword search, metadata matching, and rule-based recommendations. The UI should not imply that AI analysis occurred when it did not.

### Catalogue metadata
Each calculator entry should define:
- Stable ID, name, category, route, and short description.
- Intents, problem types, keywords, synonyms, and example user phrases.
- Intended audience and common use cases.
- Required and optional inputs, types, units, and validation constraints.
- Related calculator IDs and alternative tools.
- Guide, formula, worked example, assumptions, and limitations.
- Recommendation rules or tags that help distinguish it from similar calculators.

### Ranking and explainability
- Only recommend calculator IDs present in the maintained catalogue.
- Use deterministic scoring signals such as intent match, required-input compatibility, domain tags, and explicit user goals.
- Treat AI-proposed intent and extracted values as candidates that must be validated.
- Return a short reason for each recommendation, not just a score.
- Do not invent missing values; mark unknown fields and ask for confirmation.
- Keep ranking logic testable and independent of the AI provider.

### Suggested module boundaries
- `catalogue/`: typed calculator metadata and lookup.
- `matching/`: keyword, synonym, metadata, and rule-based matching.
- `interpretation/`: provider-neutral AI adapter for intent and entity extraction.
- `ranking/`: deterministic scoring and alternative selection.
- `questions/`: missing-information and clarification rules.
- `handoff/`: validated prefill data passed to calculator pages.
- `explanations/`: user-facing recommendation reasons.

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
Every change should pass formatting/linting, TypeScript checks, unit tests, and a production build. High-impact calculators require formula review and explicit assumptions. Discovery logic should be tested for ambiguous descriptions, missing details, irrelevant matches, AI-unavailable fallback, and invalid extracted values.

## Homepage entry paths and optional category context

The homepage presents two entry paths side by side or in a clear visual hierarchy:
- Natural-language problem input for users who know their goal but not the calculator name.
- Category browsing for users who prefer to explore or already know the domain.

Category selection is optional. The discovery request may include both a problem description and a selected category. In that case, pass the category as context to matching and ranking rather than creating a separate discovery pipeline.

The recommendation layer should use the selected category as a preference, not an absolute filter by default. If a relevant calculator outside the selected category is a materially better match, it may be shown with a brief explanation and an option to broaden results. Direct category browsing should list the active catalogue entries for that category without requiring AI interpretation.

Both entry paths resolve through the same catalogue IDs, calculator routes, guides, input schemas, and calculation modules.
