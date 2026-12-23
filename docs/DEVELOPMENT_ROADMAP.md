# Development Roadmap

## Phase 0 — Product discovery and foundation
- [x] Create repository and initial documentation.
- [x] Agree on two complementary discovery paths: direct calculator browsing and problem-based discovery.
- [x] Prioritise problem-based discovery as the first guided user journey.
- [x] Adopt guest-first access: core discovery and calculations work without registration.
- [ ] Confirm product name and MVP audience.
- [x] Propose and document the first ten calculators.
- [x] Select initial development stack: Next.js, React, TypeScript, Tailwind CSS.
- [x] Define the security engineering baseline and threat model.

## Phase 1 — Problem-based discovery MVP
- [x] Define the calculator catalogue metadata required for recommendations.
- [x] Design the problem-description entry experience.
- [ ] Define intent extraction and calculator matching rules.
- [ ] Define follow-up questions for missing or ambiguous information.
- [ ] Show the best-fit calculator, alternatives, and reasons for each recommendation.
- [ ] Pass confirmed user inputs into the selected calculator where possible.
- [ ] Add tests for matching, ranking, ambiguity, and missing information.
- [ ] Define transparent guest AI usage limits and deterministic fallback behavior.

## Phase 2 — Direct calculator discovery
- [x] Implement the initial catalogue-driven homepage category grid.
- [x] Implement initial calculator search and category filtering.
- [ ] Add calculator detail pages with guides and worked examples.
- [ ] Add shared navigation between problem-based and direct discovery.
- [ ] Ensure all core browsing, guides, and calculations work for guests.

## Phase 3 — Application and calculator framework
- [x] Initialise Next.js + TypeScript application scaffold.
- [x] Add Tailwind CSS and shared root layout.
- [x] Add initial baseline security response headers.
- [ ] Define shared input/result/formula contracts.
- [ ] Add schema-based server-side validation, formatting, and unit utilities.
- [ ] Add reusable result and explanation components.
- [ ] Add rate limiting, request bounds, and abuse controls for API endpoints.
- [ ] Add CSP with deployment-appropriate nonce handling.
- [ ] Add lint, type-check, tests, production build, dependency scanning, and secret scanning workflows.
- [ ] Run local install, typecheck, lint, and production build; fix all findings.

## Phase 4 — First calculators
- [x] Implement the Home Loan EMI calculator with validated inputs, deterministic calculations, result breakdown, and usage guidance.
- [x] Add expanded Home Loan EMI boundary, validation, and financial-invariant tests.
- [x] Extract deterministic calculator discovery matching and add Home Loan EMI query examples/tests.
- [ ] Verify the expanded automated tests, type-check, and GitHub Pages static export in CI.
- [x] Implement Percentage & Discount calculator, query matching, value extraction, and tests.
- [x] Add validated backend calculation functions for loan affordability, savings goal, compound interest, BMI, marks percentage, IPv4 CIDR/subnet, fuel trip cost, and profit margin.
- [x] Add min/max, boundary, invalid-input, and financial/network invariant tests for all eight additional calculators.
- [x] Expand deterministic discovery matching and tests across all ten MVP calculator IDs.
- [ ] Build and verify calculator-specific UI routes for the remaining eight calculators.
- [ ] Run full test suite, type-check, production build, and GitHub Pages deployment; resolve all CI failures.

## Phase 5 — Accounts and persistence (only after guest MVP)
- [ ] Validate demand for saved calculations and cross-device history.
- [ ] Select an established authentication approach; avoid custom password handling unless justified.
- [ ] Design secure session/cookie settings, CSRF defenses, and object-level authorization.
- [ ] Implement contextual signup/sign-in prompts only for account-dependent actions.
- [ ] Preserve guest work and transfer it only after successful authentication and explicit user consent.
- [ ] Add data retention, export, and deletion behavior before storing personal calculation history.

## Phase 6 — Quality and expansion
- [ ] Add scenario comparison where appropriate.
- [ ] Improve accessibility, SEO, and performance.
- [ ] Conduct security review and dynamic testing before production release.
- [ ] Collect feedback and prioritise next calculators.
- [ ] Consider premium AI usage or paid plans only after validating demand and defining transparent limits/pricing.
- [ ] Add further domains based on demand.
