# Product Requirements

## Product access model: guest-first freemium

The platform must deliver meaningful value before asking a visitor to register. A visitor should be able to understand the product, discover calculators, use supported calculators, and complete useful calculations as a guest.

### Guest experience (no account required)
- Browse categories and the full public calculator catalogue.
- Search for calculators by name, category, and common task.
- Describe a problem and receive calculator recommendations.
- Use supported calculators and complete calculations.
- Read calculator guides, formulas, examples, assumptions, and limitations.
- Receive a limited, clearly communicated allowance for resource-intensive AI-assisted discovery.
- Keep the current browser session's work available while using the guest experience, without promising cross-device persistence.

Do not put a registration wall in front of basic calculator use or ordinary results. Guest limits must be designed to protect service availability and cost, not to make the free experience unusable.

### Ask for an account at a meaningful moment
Request registration only when the visitor chooses an account-dependent feature, such as:
- Save a calculation or favourite across sessions/devices.
- View persistent calculation history.
- Compare and manage saved scenarios.
- Sync a workspace across devices.
- Access higher AI usage limits or other clearly described premium capabilities.

Explain the benefit at the point of need. Do not interrupt an unrelated calculation with a forced sign-up prompt. Where possible, preserve the current calculation and transfer it into the new account after successful sign-in, with the user's explicit consent.

### Registered and future premium experience
A registered user may access persistent history, favourites, saved scenarios, preferences, and cross-device sync. Higher AI quotas or paid plans are future product decisions and must not be implied until pricing, limits, and terms are defined.

### Guest-to-account conversion requirements
- Preserve the current task and inputs when presenting an account prompt.
- Explain exactly which feature requires an account and what registration unlocks.
- Allow the user to dismiss the prompt and continue using guest features.
- Never discard guest work silently.
- Do not require an account for basic calculations, public guides, or catalogue browsing.
- Do not use deceptive countdowns, false scarcity, or misleading "free" claims.
- State AI usage limits and what happens when they are reached; provide non-AI catalogue search/rule-based fallback where possible.
- Do not treat an IP address alone as a reliable user identity. Abuse controls must account for shared networks and privacy.

## Core user journeys

### 1. Explore available calculators
A user browses categories and sees calculator cards. Each card explains what the calculator does, who may need it, and common situations where it is useful. This works without signing in.

### 2. Find a calculator by describing a problem
A user enters a natural-language description of a goal or problem, without needing to know calculator terminology. The platform identifies the likely task and recommends suitable calculators using a hybrid approach:
- Deterministic catalogue metadata, keyword, synonym, and rule-based matching.
- AI-assisted interpretation of natural-language intent and candidate input extraction.
- Deterministic validation, ranking, and catalogue lookup before recommendations are shown.

The recommendation experience should:
- Identify the user's intended outcome, not merely match isolated keywords.
- Recommend only calculators that exist in the maintained catalogue.
- Recommend a best-fit calculator and relevant alternatives where appropriate.
- Explain why each recommendation fits the described problem.
- Show what information the user will need before opening the calculator.
- Ask concise follow-up questions if the problem is ambiguous or essential details are missing.
- Confirm important values and units extracted from the user's description.
- Never invent missing inputs or silently assume critical values.
- Continue to provide basic catalogue search and rule-based recommendations if AI is unavailable.
- Avoid pretending that a recommendation is a verified result.

This discovery flow is available to guests, subject to transparent abuse and AI usage limits.

### 3. Learn how to use a calculator
Every calculator should have a consistent guide containing:
- What the calculator does.
- When and why someone would use it.
- Who may find it useful.
- Explanation of every input and its unit.
- A realistic worked example with sample values.
- Step-by-step instructions.
- Formula and explanation of how the result is produced.
- Assumptions, limitations, and relevant warnings.
- How to interpret the result and useful next steps.

Guides are public and do not require an account.

### 4. Complete a calculation
The user enters values, sees units and validation hints, and calculates a result. The interface provides a clear summary and a breakdown where useful. Confirmed values from problem discovery may prefill the form. Basic calculation and result viewing are available as a guest.

### 5. Understand and compare results
Show the formula, assumptions, units, rounding policy, and a plain-language explanation. Allow users to change assumptions and compare outcomes without silently changing the original inputs. Offer related calculations when useful. Temporary in-session comparisons can be guest-accessible; persistent saved scenarios may require an account.

### 6. Save work and create an account
When a guest explicitly selects a persistent feature such as Save calculation, explain why an account is needed. After successful authentication, offer to save the current calculation with the user's consent. Do not lose or silently upload the guest's data.

## Functional requirements
- Search calculators by name, category, and common task.
- Category pages with descriptions and calculator listings.
- Natural-language problem description / guided calculator finder.
- Hybrid recommendations combining deterministic catalogue matching and AI-assisted intent interpretation.
- Ranked calculator recommendations with reasons and relevant alternatives.
- Follow-up questions when required to identify the right calculation.
- Confirmation and schema validation of extracted inputs and units.
- Deterministic fallback when AI is unavailable.
- Consistent input, validation, result, reset, and example patterns.
- Simple and advanced modes where complexity warrants them.
- User guide and worked example for every calculator.
- Formula and methodology explanations.
- Unit conversions where applicable.
- Responsive layout and keyboard-accessible controls.
- Copy/share results; export only where useful.
- Related calculator suggestions and next-step guidance.
- Guest-first access to core discovery and calculations.
- Contextual account prompts for persistent and account-dependent features.
- Preserve guest work during sign-up/sign-in transitions.
- Tests for calculation logic, validation, catalogue matching, ranking, and fallback behavior.

## Recommendation quality and safety
- Separate calculator discovery from the actual calculation engine.
- AI may interpret intent and extract candidate inputs, but cannot create calculator catalogue entries or supply calculation results.
- All recommendations must resolve to maintained catalogue entries.
- All extracted inputs must be validated and critical values confirmed.
- Never invent missing user inputs or silently assume critical values.
- Make assumptions visible and ask for confirmation where needed.
- If multiple calculators could fit, explain the difference and let the user choose.
- For finance, health, legal, and other high-impact areas, show appropriate limitations and avoid presenting estimates as professional advice.

## Non-functional requirements
- Correctness and reproducibility.
- Fast page loads and good Core Web Vitals.
- Accessibility target: WCAG 2.2 AA.
- SEO-friendly pages for individual calculators and categories.
- Privacy-conscious handling of user inputs.
- Maintainable modular architecture.
- Clear disclaimers for health, finance, legal, and other high-impact topics.
- Secure guest usage and abuse controls without unnecessary identity collection.

## MVP acceptance criteria
- A first-time visitor can browse categories, search, describe a problem, and use supported calculators without registering.
- A guest can complete a useful calculation and view its result.
- A visitor can describe a problem and receive relevant calculator suggestions with explanations.
- Recommendations are grounded in the catalogue and have a deterministic fallback.
- Missing or ambiguous critical information triggers a follow-up question.
- Extracted values are validated and confirmed before being used.
- Each MVP calculator includes a user guide and worked example.
- Inputs are validated with understandable error messages.
- Results include units and explain relevant assumptions.
- Calculation logic is separated from UI components and AI interpretation.
- Account prompts appear only when a guest requests an account-dependent feature.
- Guest work is preserved through an account transition when the user consents.
- Core formulas and recommendation rules have automated tests, including edge cases.
- Pages work on mobile and desktop.

## Combined homepage discovery experience

The homepage must offer two complementary ways to reach a calculator:

1. **Describe a problem:** The user enters a natural-language goal or question and receives catalogue-grounded calculator recommendations.
2. **Browse categories:** The user optionally selects a category and browses the calculators available in it.

These paths should be visible together on the homepage. Category browsing must remain useful without entering a problem description, and problem-based discovery must work without selecting a category.

If a user supplies both a problem description and a category, treat the category as additional context or a ranking preference. Do not silently hide otherwise relevant calculators solely because they belong to another category; explain when a strong match is outside the selected category and allow the user to broaden the search.

Both paths must use the same maintained calculator catalogue and lead to the same calculator pages, guides, validation, and deterministic calculation functions.
