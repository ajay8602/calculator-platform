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

## D-003: Guest-first access; accounts for persistent features
- Status: Accepted
- Context: Visitors should experience real product value before being asked to register. Basic calculator access should not be blocked by a login wall.
- Decision: Guests can browse, search, discover calculators, use core calculators, complete calculations, and view results. Ask for registration contextually when a visitor requests persistent features such as saved history, favourites, saved scenarios, or cross-device sync. Preserve the current guest task and transfer it only with explicit user consent after successful authentication.
- Consequences: The application needs a guest session strategy for temporary state, transparent AI/service usage limits, and a contextual account prompt. Authentication and persistent storage are introduced only when those features are implemented. Avoid treating IP addresses as unique identities.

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

## D-007: Combine problem discovery with optional category browsing on the homepage
- Status: Accepted
- Context: Some users can describe the problem they want to solve but do not know the calculator name. Others already know the relevant category or prefer to browse before choosing a tool. A user may also want to provide both a problem and a category to give the recommendation engine more context.
- Decision: Present natural-language problem discovery and direct category browsing together on the homepage. Category selection is optional. When both a problem and category are provided, use the category as additional context or a ranking preference, not as a strict filter by default. Both paths use the same maintained catalogue and lead to the same calculator pages.
- Consequences: The homepage needs a problem input and category navigation. The discovery request may include an optional category ID. Matching and ranking should account for that context while still surfacing a materially better match outside the selected category when appropriate. Direct category browsing must work independently of AI discovery.

## D-008: Treat security as a baseline engineering requirement
- Status: Accepted
- Context: The platform accepts user input and may later integrate AI, accounts, persistence, and external services. Security controls are cheaper and more reliable when included in architecture and implementation from the start.
- Decision: Follow the security requirements in docs/SECURITY.md: secure defaults, data minimisation, server-side validation, safe output rendering, bounded/rate-limited APIs, secure headers and HTTPS, secret hygiene, dependency and CI security checks, and explicit threat reviews for new capabilities. Defer accounts and persistence until justified and design their controls before implementation.
- Consequences: Security requirements become part of code review and acceptance criteria. Security checks are added to CI progressively. The project will not claim to be completely secure; controls and risks must be reviewed continuously.
