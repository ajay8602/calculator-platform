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
