# Development Roadmap

## Phase 0 — Product discovery and foundation
- [x] Create repository and initial documentation.
- [x] Agree on two complementary discovery paths: direct calculator browsing and problem-based discovery.
- [x] Prioritise problem-based discovery as the first guided user journey.
- [ ] Confirm product name and MVP audience.
- [x] Propose and document the first ten calculators.
- [ ] Confirm technology choices and deployment target.

## Phase 1 — Problem-based discovery MVP
- [x] Define the calculator catalogue metadata required for recommendations.
- [ ] Design the problem-description entry experience.
- [ ] Define intent extraction and calculator matching rules.
- [ ] Define follow-up questions for missing or ambiguous information.
- [ ] Show the best-fit calculator, alternatives, and reasons for each recommendation.
- [ ] Pass confirmed user inputs into the selected calculator where possible.
- [ ] Add tests for matching, ranking, ambiguity, and missing information.

## Phase 2 — Direct calculator discovery
- [ ] Add calculator categories and searchable catalogue.
- [ ] Add calculator detail pages with guides and worked examples.
- [ ] Add shared navigation between problem-based and direct discovery.

## Phase 3 — Application and calculator framework
- [ ] Initialise Next.js + TypeScript application.
- [ ] Add styling system and shared layout.
- [ ] Define shared input/result/formula contracts.
- [ ] Add schema-based validation, formatting, and unit utilities.
- [ ] Add reusable result and explanation components.
- [ ] Add lint, type-check, test, and build workflows.

## Phase 4 — First calculators
- [ ] Home-loan EMI
- [ ] Percentage and discount
- [ ] Compound interest
- [ ] BMI (with appropriate limitations)
- [ ] CIDR/subnet calculator

## Phase 5 — Quality and expansion
- [ ] Add scenario comparison where appropriate.
- [ ] Improve accessibility, SEO, and performance.
- [ ] Collect feedback and prioritise next calculators.
- [ ] Consider accounts, saved calculations, and exports only after validating the need.
- [ ] Add further domains based on demand.
