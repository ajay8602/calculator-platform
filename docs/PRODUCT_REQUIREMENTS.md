# Product Requirements

## Core user journeys

### 1. Explore available calculators
A user browses categories and sees calculator cards. Each card explains what the calculator does, who may need it, and common situations where it is useful.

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

### 4. Complete a calculation
The user enters values, sees units and validation hints, and calculates a result. The interface provides a clear summary and a breakdown where useful. Confirmed values from problem discovery may prefill the form.

### 5. Understand and compare results
Show the formula, assumptions, units, rounding policy, and a plain-language explanation. Allow users to change assumptions and compare outcomes without silently changing the original inputs. Offer related calculations when useful.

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

## MVP acceptance criteria
- A visitor can discover a calculator without signing in.
- A visitor can browse categories and understand what each calculator is for.
- A visitor can describe a problem and receive relevant calculator suggestions with explanations.
- Recommendations are grounded in the catalogue and have a deterministic fallback.
- Missing or ambiguous critical information triggers a follow-up question.
- Extracted values are validated and confirmed before being used.
- Each MVP calculator includes a user guide and worked example.
- Inputs are validated with understandable error messages.
- Results include units and explain relevant assumptions.
- Calculation logic is separated from UI components and AI interpretation.
- Core formulas and recommendation rules have automated tests, including edge cases.
- Pages work on mobile and desktop.

## Combined homepage discovery experience

The homepage must offer two complementary ways to reach a calculator:

1. **Describe a problem:** The user enters a natural-language goal or question and receives catalogue-grounded calculator recommendations.
2. **Browse categories:** The user optionally selects a category and browses the calculators available in it.

These paths should be visible together on the homepage. Category browsing must remain useful without entering a problem description, and problem-based discovery must work without selecting a category.

If a user supplies both a problem description and a category, treat the category as additional context or a ranking preference. Do not silently hide otherwise relevant calculators solely because they belong to another category; explain when a strong match is outside the selected category and allow the user to broaden the search.

Both paths must use the same maintained calculator catalogue and lead to the same calculator pages, guides, validation, and deterministic calculation functions.
