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
- Consequences: Both paths lead to the same calculator catalogue and calculator pages, so guides, formulas, validation, and calculation behavior remain consistent. Recommendations must explain why a calculator fits and ask follow-up questions when important details are missing.

## D-005: Prioritise problem-based discovery for the first guided experience
- Status: Accepted
- Context: A user may know the outcome they want but not the name of the calculator. This is a key differentiator for the platform.
- Decision: Build the problem-description flow first: the user describes a problem, the platform identifies the intended calculation, asks for essential missing details, and recommends the best-fit calculator with alternatives and clear next steps. Keep direct category/search discovery as a complementary path in the product plan.
- Consequences: The first discovery workflow must be designed around natural-language problem intake, catalogue-grounded recommendations, transparent reasoning, follow-up questions, and passing confirmed inputs into the selected calculator.
