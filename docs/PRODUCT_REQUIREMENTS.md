# Product Requirements

## Core user journeys

### Find a calculator
A user browses categories, searches by a task or phrase, or answers a short guided flow. The platform recommends a suitable calculator and explains why it fits.

### Complete a calculation
The user enters values, sees units and validation hints, and calculates a result. The interface provides a clear summary and a breakdown where useful.

### Understand the result
Show the formula, assumptions, units, rounding policy, and a plain-language explanation. Where appropriate, show related calculations.

### Compare scenarios
Allow users to change assumptions and compare outcomes without silently changing the original inputs.

## Functional requirements
- Search calculators by name, category, and common task.
- Category pages with descriptions and calculator listings.
- Guided calculator finder with concise questions.
- Consistent input, validation, result, reset, and example patterns.
- Simple and advanced modes where complexity warrants them.
- Formula and methodology explanations.
- Unit conversions where applicable.
- Responsive layout and keyboard-accessible controls.
- Copy/share results; export only where useful.
- Related calculator suggestions.
- Tests for calculation logic and validation.

## Non-functional requirements
- Correctness and reproducibility.
- Fast page loads and good Core Web Vitals.
- Accessibility target: WCAG 2.2 AA.
- SEO-friendly pages for individual calculators.
- Privacy-conscious handling of user inputs.
- Maintainable modular architecture.
- Clear disclaimers for health, finance, legal, and other high-impact topics.

## MVP acceptance criteria
- A visitor can discover a calculator without signing in.
- Inputs are validated with understandable error messages.
- Results include units and explain relevant assumptions.
- Calculation logic is separated from UI components.
- Core formulas have automated tests, including edge cases.
- Pages work on mobile and desktop.
