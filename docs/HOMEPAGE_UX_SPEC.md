# Homepage UX Specification

## 1. Purpose

The homepage is the main entry point to the calculator platform. It must help two kinds of visitors:
- People who know the problem they want to solve but do not know which calculator to use.
- People who already know the topic or calculator category and want to browse directly.

Both paths are available to guests and lead into the same maintained calculator catalogue.

## 2. Homepage goals

1. Make the platform's purpose clear within a few seconds.
2. Make problem-based discovery the primary guided action without hiding direct browsing.
3. Let visitors browse categories without entering a problem.
4. Support an optional category preference alongside a problem description.
5. Build trust by explaining recommendations and not promising unsupported answers.
6. Let a visitor experience useful functionality without registering.
7. Keep the experience useful on mobile, tablet, and desktop.

## 3. Page structure and order

### A. Header
- Platform logo/name (working name until the product name is confirmed).
- Navigation links: Home, All Calculators, How It Works.
- Search entry point for calculator name, category, or task.
- Do not make registration the primary homepage action. A subtle Sign in link may be offered, but it must not block guest use.

### B. Hero and problem-description input

Suggested heading: **What would you like to calculate?**

Suggested supporting text: "Describe what you're trying to work out. We'll help you find the right calculator."

Elements:
- Multi-line text area with a natural-language prompt.
- Example prompt: "I want to buy a house and estimate my monthly loan EMI."
- Optional category selector, defaulting to "All categories".
- Primary action: **Find the right calculator**.
- Helper text: "Try it free—no account required. You can also browse calculators by category below."

Behaviour:
- Problem description is required to submit this path.
- Category selection is optional and acts as ranking context.
- Preserve the user's text if a request fails so they can retry.
- Show loading, error, and retry states.
- Do not demand sign-in before discovery.

### C. Category browsing

Suggested heading: **Browse by category**

Supporting text: "Already know what you're looking for? Explore calculators by topic."

Display category cards generated from active catalogue data. Each card includes category name, short description, and active calculator count when available. Do not show empty categories or invented counts.

Category browsing works without AI and without an account.

### D. Get started with a calculator

Show a curated list of active calculators. Do not label items "Popular" unless actual usage analytics support that claim.

Each card includes calculator name, purpose, category, and a link to open the calculator. Opening and using supported calculators does not require registration.

### E. How it works

1. Describe a problem or browse a category.
2. Choose a recommended calculator or one you selected.
3. Enter or confirm values and review the result, formula, and assumptions.

Explain that recommendations help identify a suitable tool; deterministic calculator code performs the actual calculation.

### F. Footer

Include working links to calculator browsing and product information. Add privacy/terms links only when those pages exist. Include concise, appropriate disclaimers.

## 4. Guest experience and contextual account prompts

The homepage and core calculator journey are guest-accessible. Registration must not be required to browse, search, discover a calculator, read guides, enter values, calculate, or view ordinary results.

Show an account prompt only after a guest explicitly requests a feature that needs persistent identity, such as:
- Save this calculation.
- Keep calculation history across visits.
- Save favourites or scenarios.
- Sync a workspace across devices.

Prompt content must explain the specific benefit and allow dismissal. Do not interrupt a calculation with an unrelated signup modal. Preserve the current task and inputs while the prompt is shown. After successful registration/sign-in, ask for consent before transferring guest work into the account. If the visitor dismisses the prompt, return them to their current work.

AI discovery may have a clearly disclosed usage allowance. When the allowance is reached, explain it and keep deterministic search/browsing available. Do not invent exact quotas before product and infrastructure testing.

## 5. Discovery result states

### Recommended
- Best-fit calculator first with a plain-language reason.
- Show missing required details and available alternatives.
- Provide a clear action to continue to the calculator.
- Explain when a stronger match is outside an optional category preference.

### Needs clarification
- Ask the single most useful next question.
- Preserve the problem text and already supplied values.
- Allow the visitor to revise or browse instead.

### No confident match
- Do not fabricate a recommendation.
- Offer catalogue search, categories, and rephrasing.

### AI unavailable or guest AI allowance reached
- Continue with deterministic keyword, synonym, and metadata matching.
- Explain that AI assistance is temporarily unavailable or the guest allowance has been reached.
- Do not claim AI interpretation was performed when it was not.

## 6. Search behaviour

Search calculator names, aliases, category names, and common task phrases. Results must come from active catalogue entries. Search is available without an account.

## 7. Responsive layout

### Desktop
Constrained content width, prominent problem input, optional category context, multi-column category grid, and curated calculator links.

### Tablet
Reduce grid columns while keeping cards readable. Avoid horizontal scrolling.

### Mobile
Single-column layout, full-width input/action, responsive category cards, accessible collapsed navigation, and no sticky element obscuring content or focus.

## 8. Accessibility and content requirements

- Target WCAG 2.2 AA.
- Use semantic headings and persistent accessible form labels.
- Ensure keyboard access and visible focus.
- Announce loading, errors, and results to assistive technology.
- Do not rely on colour alone.
- Respect reduced-motion preferences.
- Use plain language.

## 9. Data and component boundaries

Homepage data comes from the maintained catalogue: active categories, calculator counts, calculator cards, and curated starter tools.

Suggested components:
- `SiteHeader`
- `HomepageHero`
- `ProblemDescriptionForm`
- `OptionalCategorySelect`
- `CategoryGrid`
- `CategoryCard`
- `StarterCalculatorSection`
- `CalculatorCard`
- `HowItWorksSection`
- `SiteFooter`
- `DiscoveryResults`
- `FollowUpQuestion`
- `ContextualAccountPrompt`

Keep matching, interpretation, ranking, and calculation logic outside presentational components.

## 10. MVP scope

Included:
- Responsive guest-first homepage.
- Problem-description input and optional category context.
- Catalogue-driven category browsing and search.
- Curated starter calculators.
- Public guides and guest calculator usage.
- Recommendation, clarification, no-match, loading, error, and AI-unavailable states.
- Contextual account prompt design for future persistent features.
- Accessible interactions.

Deferred:
- Authentication implementation until persistent account features are built.
- Saved history and cross-device sync.
- Premium tiers and payment.
- Usage-based popularity ranking until analytics exist.
- Reviews, ratings, comments, and social features.

## 11. Homepage acceptance checklist

- [ ] Visitor can describe a problem without signing in.
- [ ] Visitor can browse categories without signing in.
- [ ] Visitor can search without signing in.
- [ ] Visitor can open a supported calculator, calculate, and view results without signing in.
- [ ] No empty categories or fabricated catalogue counts.
- [ ] Discovery has recommendation, clarification, no-match, loading, error, and fallback states.
- [ ] AI limits are transparent and do not disable basic browsing/calculation.
- [ ] Registration is not demanded before core value.
- [ ] Account prompts are contextual, dismissible, and preserve guest work.
- [ ] Guest work is transferred only after authentication and explicit consent.
- [ ] Homepage is responsive and keyboard accessible.
