# Architecture and Product Decisions

Record important decisions here, including context, options considered, decision, and consequences.

## D-001: Start with a modular monolith
- Status: Proposed
- Context: The product needs many independent calculators but does not initially need distributed services.
- Decision: Start with one web application and keep calculation modules isolated by domain.
- Consequences: Easier development and deployment; module boundaries must be maintained as the catalogue grows.

## D-002: Keep calculation logic pure
- Status: Proposed
- Context: Formula correctness and testability are central to user trust.
- Decision: Implement calculations as pure functions separate from UI and network code.
- Consequences: Functions are easier to test, reuse, and review.

## D-003: No login for basic calculations
- Status: Proposed
- Context: Basic utility tools should be immediately accessible.
- Decision: Keep the MVP usable without an account.
- Consequences: Saved history and cross-device sync are deferred.

## D-004: Provide two complementary calculator discovery paths
- Status: Accepted
- Context: Some users already know which calculator they want; others know their problem but do not know which calculator can help.
- Decision: Support both (1) direct discovery through categories and calculator search, and (2) problem-based discovery where users describe their problem in natural language and receive relevant calculator recommendations.
- Consequences: The homepage and navigation must make both paths easy to find. Both paths lead to the same calculator catalogue and calculator pages, so guides, formulas, validation, and calculation behavior remain consistent. Recommendations must explain why a calculator fits and ask follow-up questions when important details are missing.
