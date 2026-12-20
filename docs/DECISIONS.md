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
- Decision: Support direct discovery through categories and search, plus problem-based discovery through natural-language descriptions.
- Consequences: Both paths lead to the same catalogue and calculator pages.

## D-005: Prioritise problem-based discovery for the first guided experience
- Status: Accepted
- Context: Users may know their desired outcome but not the calculator's name.
- Decision: Build the problem-description flow first, while retaining direct browsing as a complementary path.
- Consequences: The first discovery workflow needs natural-language intake, catalogue-grounded recommendations, transparent reasoning, follow-up questions, and input handoff.

## D-006: Use a hybrid calculator recommendation approach
- Status: Accepted
- Context: Keyword-only matching is brittle, while relying entirely on AI can produce inconsistent or unsupported recommendations.
- Decision: Combine deterministic rules and keyword/metadata matching with AI-assisted understanding of natural-language problems. AI may identify intent, extract candidate inputs, and help interpret ambiguity, but recommendations must resolve to entries in the maintained calculator catalogue. Ask users to confirm critical extracted values and ask follow-up questions when required details are missing. Actual calculations must run through tested, deterministic calculator functions, never be delegated to AI-generated arithmetic.
- Consequences: The discovery engine needs a structured catalogue, a transparent matching/ranking layer, an AI interpretation adapter that can be replaced or disabled, validation and confirmation steps, and automated tests. The platform must remain useful through catalogue search and deterministic rules if the AI service is unavailable.
