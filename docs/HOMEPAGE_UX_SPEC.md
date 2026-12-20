# Homepage UX Specification

## 1. Purpose

The homepage is the main entry point to the calculator platform. It must help two kinds of visitors:

- People who know the problem they want to solve but do not know which calculator to use.
- People who already know the topic or calculator category and want to browse directly.

Both paths must remain equally discoverable and lead into the same maintained calculator catalogue.

## 2. Homepage goals

1. Make the platform's purpose clear within a few seconds.
2. Make problem-based discovery the primary guided action without hiding direct browsing.
3. Let visitors browse categories without entering a problem.
4. Support an optional category preference alongside a problem description.
5. Build trust by explaining what recommendations do and by not promising unsupported answers.
6. Keep the experience useful on mobile, tablet, and desktop.
7. Do not require sign-in for basic discovery or calculations.

## 3. Page structure and order

### A. Header

Elements:
- Platform logo/name (working name until the product name is confirmed).
- Navigation links: Home, All Calculators, How It Works.
- Search entry point for calculator name, category, or task.
- No account/login action in the MVP header.

Behaviour:
- Logo returns to the homepage.
- All Calculators opens the catalogue browsing page.
- How It Works explains problem discovery and calculator guides.
- Header remains compact on small screens; navigation can collapse into an accessible menu.

### B. Hero and problem-description input

Suggested heading: **What would you like to calculate?**

Suggested supporting text: "Describe what you're trying to work out. We'll help you find the right calculator."

Elements:
- Multi-line text area with a natural-language prompt.
- Example prompt below or inside the empty state, such as: "I want to buy a house and estimate my monthly loan EMI."
- Optional category selector, defaulting to "All categories".
- Primary action: **Find the right calculator**.
- Helper text: "You can also browse calculators by category below."

Behaviour:
- Problem description is required to submit this path.
- Category selection is optional.
- Submitting a problem with no category searches the full active catalogue.
- Submitting a problem with a category passes that category as a ranking preference/context, not a strict filter by default.
- Disable the submit action while input is empty or a request is processing.
- Preserve the user's text if the request fails so they can retry.
- Show a clear loading state and an understandable error/retry state.
- Support Enter only when it does not interfere with multi-line text entry; Ctrl/Cmd+Enter may submit.

### C. Category browsing

Suggested heading: **Browse by category**

Supporting text: "Already know what you're looking for? Explore calculators by topic."

Display category cards in a responsive grid. Each card includes:
- Category icon or simple illustration.
- Category name.
- One-line description.
- Count of active calculators, when catalogue data is available.
- Clear interactive affordance.

Initial categories based on the catalogue and product vision:
- Finance
- Mathematics & Everyday
- Health & Fitness
- Education
- IT & DevOps
- Business
- Travel
- Engineering & Construction (show only when active catalogue entries exist)

Do not display empty categories or invented calculator counts. Category names and counts must come from catalogue data. The category list can grow without changing the homepage component structure.

Behaviour:
- Selecting a category opens its category listing page.
- Category listing includes a short introduction, available calculators, and a way to return to all categories.
- Selecting a calculator opens its detail/calculator page.
- Category browsing must work without invoking AI.

### D. Popular calculators

Suggested heading: **Popular calculators** or **Get started with a calculator**.

Show a small curated list of active calculators with:
- Calculator name.
- Short purpose.
- Category label.
- Link to open the calculator.

For the initial MVP, the list may be curated from the active catalogue; do not imply popularity based on usage analytics unless actual analytics support that claim. If no popularity data exists, use "Get started with a calculator" rather than "Popular".

### E. How it works

Three concise steps:
1. Describe a problem or browse a category.
2. Choose the recommended calculator or one you selected.
3. Enter or confirm values and review the result, formula, and assumptions.

Include a short note that recommendations help identify a suitable tool; the calculator itself performs the calculation using its defined formula.

### F. Footer

Include:
- Links to All Calculators and How It Works.
- About / project information when available.
- Privacy and terms links when those pages exist.
- A concise disclaimer that calculators provide estimates or informational results and users should review the assumptions relevant to their situation.

Do not show non-functional links or placeholder legal claims.

## 4. Problem discovery result states

After a user submits a problem, display results in a clear section or dedicated result view.

### Recommended

- Best-fit calculator first.
- Explain why it matches the problem.
- Show which required details are already available and which are missing.
- Show a primary action to continue to that calculator.
- Show a small number of relevant alternatives with a short explanation of how they differ.
- If the user selected a category but the best match is outside it, explain why and allow them to broaden results.

### Needs clarification

- Ask the single most useful next question.
- Preserve the original problem text and any confirmed values.
- Do not ask again for information already supplied.
- Make it possible to revise the problem or browse categories instead.

### No confident match

- Say that no suitable calculator was identified yet; do not fabricate a recommendation.
- Offer catalogue search and category browsing.
- Allow the user to rephrase the problem.
- If there are plausible but weak matches, label them as possible options rather than a confident recommendation.

### AI unavailable

- Continue with deterministic keyword, synonym, and metadata matching.
- Do not claim that AI interpretation was performed.
- If deterministic matching cannot identify a suitable calculator, fall back to search and categories.

## 5. Search behaviour

Search should support:
- Calculator name and aliases.
- Category names.
- Common task phrases and catalogue keywords.

Search results should show calculator name, category, short description, and route. Search must be grounded in active catalogue entries. A search with no results should offer category browsing and a revised query.

## 6. Responsive layout

### Desktop
- Constrained content width with a clear visual hierarchy.
- Hero/problem input prominent near the top.
- Optional category preference adjacent to or below the input.
- Category cards in a multi-column grid.
- Popular/get-started calculators below categories or beside explanatory content when space permits.

### Tablet
- Reduce category grid columns while keeping cards readable.
- Keep the problem input full-width within the content area.
- Avoid horizontal scrolling for navigation or cards.

### Mobile
- Single-column content.
- Problem input and primary action span available width.
- Category cards use one or two columns depending on available width.
- Navigation collapses accessibly.
- Avoid sticky UI that obscures the input, results, or keyboard focus.

## 7. Accessibility and content requirements

- Meet the project's WCAG 2.2 AA target.
- Use semantic headings in a logical hierarchy.
- Give all form controls persistent accessible labels; placeholders are examples, not labels.
- Ensure all actions work with keyboard and have visible focus.
- Announce loading, errors, and discovery results appropriately to assistive technology.
- Do not rely on colour or icons alone to communicate meaning.
- Respect reduced-motion preferences.
- Use plain language and explain technical terms.
- Keep category cards and calculator cards as real links or buttons with meaningful accessible names.

## 8. Data and component boundaries

Homepage data must come from the maintained catalogue:
- Active categories and descriptions.
- Active calculator counts.
- Calculator cards and routes.
- Curated starter calculators.

Suggested UI components:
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

Keep matching, interpretation, ranking, and calculation logic out of presentational components. The homepage submits a discovery request and renders the structured result.

## 9. MVP scope

Included:
- Responsive homepage.
- Problem-description input.
- Optional category preference.
- Category browsing from catalogue data.
- Search by calculator name/category/task.
- Curated starter calculator links.
- How-it-works content.
- Recommendation, clarification, no-match, and AI-unavailable states.
- Keyboard and screen-reader support.

Deferred:
- User accounts and saved history.
- Personalised recommendations.
- Usage-based popularity ranking until analytics exist.
- Reviews, ratings, comments, and social features.
- Complex filters and comparison dashboards.
- AI chat that is unrelated to selecting a calculator.

## 10. Homepage acceptance checklist

- [ ] A first-time visitor can understand the platform's purpose.
- [ ] A visitor can submit a problem without choosing a category.
- [ ] A visitor can choose a category without entering a problem.
- [ ] A visitor can provide both a problem and optional category context.
- [ ] Category preference influences ranking but does not silently hide a materially better match.
- [ ] Category cards and calculator counts are catalogue-driven.
- [ ] Empty categories are not shown.
- [ ] Search returns only active catalogue calculators.
- [ ] Discovery has recommended, clarification, no-match, loading, error, and AI-unavailable states.
- [ ] No recommendation or calculation is fabricated.
- [ ] Homepage works on mobile, tablet, and desktop.
- [ ] All controls are keyboard accessible and have accessible labels.
- [ ] Basic discovery and calculator access do not require sign-in.
