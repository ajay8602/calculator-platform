# Machine-Readable Calculator Catalogue Schema

## Purpose

This document defines the data contract for the calculator catalogue and the problem-based discovery workflow.

The catalogue is the source of truth for available calculators. The recommendation engine may interpret a user's wording and propose candidate values, but every recommendation must resolve to a calculator ID in the catalogue. Calculation logic remains separate, deterministic, and tested.

This is a TypeScript-oriented contract. It is a design specification, not an implementation of the application.

## 1. Design principles

1. Give every calculator a stable ID. Do not use display names as identifiers.
2. Keep catalogue metadata separate from calculation functions and UI components.
3. Define inputs once so the UI, validation, follow-up questions, and recommendation engine can share the same contract.
4. Represent missing values explicitly. Never silently invent required inputs.
5. Normalize units before calculation and retain the original user-provided value for confirmation or display when useful.
6. Treat AI-extracted values as candidates until validated; require confirmation for critical or ambiguous values.
7. Make recommendation ranking deterministic and testable, even when AI interpretation is enabled.
8. Keep the platform useful when the AI provider is unavailable.

## 2. Core TypeScript contracts

### Primitive types

```ts
type CalculatorId = string;
type CategoryId = string;
type InputId = string;

type InputValue = string | number | boolean | null;

type InputType =
  | "number"
  | "integer"
  | "text"
  | "boolean"
  | "select"
  | "date";

type Unit =
  | "INR"
  | "EUR"
  | "USD"
  | "percent"
  | "years"
  | "months"
  | "days"
  | "kg"
  | "g"
  | "cm"
  | "m"
  | "km"
  | "mile"
  | "km-per-litre"
  | "litres-per-100km"
  | "litre"
  | "currency-per-litre"
  | "ipv4-cidr";
```

The unit list is extensible. A calculator may define a domain-specific unit where a shared unit is not suitable.

### Calculator definition

```ts
interface CalculatorDefinition {
  id: CalculatorId;
  name: string;
  categoryId: CategoryId;
  route: string;
  shortDescription: string;
  description: string;

  discovery: DiscoveryMetadata;
  inputs: CalculatorInput[];
  outputs: CalculatorOutput[];

  relatedCalculatorIds: CalculatorId[];
  formula: FormulaInformation;
  guide: CalculatorGuide;

  status: "draft" | "active" | "deprecated";
  version: number;
}
```

### Discovery metadata

```ts
interface DiscoveryMetadata {
  intents: string[];
  problemTypes: string[];
  keywords: string[];
  synonyms: string[];
  exampleQueries: string[];
  audience?: string[];
  useCases?: string[];

  // Optional tags help distinguish similar calculators.
  tags?: string[];
  disambiguationHints?: string[];
}
```

Use natural phrases in `exampleQueries`. Include common alternative wording and spelling where useful. Do not rely on keywords alone; the intent and input definitions should also help distinguish calculators.

### Calculator input

```ts
interface CalculatorInput {
  id: InputId;
  label: string;
  description: string;
  type: InputType;

  required: boolean;
  unit?: Unit;
  acceptedUnits?: Unit[];

  validation?: {
    min?: number;
    max?: number;
    integer?: boolean;
    pattern?: string;
    allowedValues?: string[];
  };

  options?: Array<{
    label: string;
    value: string;
  }>;

  aliases?: string[];
  examples?: string[];

  // Controls the guided question flow.
  askWhenMissing?: boolean;
  confirmation: "always" | "when_extracted" | "when_ambiguous" | "never";

  // Optional condition for inputs that only apply in a particular mode.
  dependsOn?: {
    inputId: InputId;
    equals: string | number | boolean;
  };
}
```

Input rules:
- Use `required: true` only when the selected calculator operation cannot run without the value.
- Use `askWhenMissing: true` for required values that should be collected in the guided flow.
- `confirmation: "when_extracted"` means a value extracted from free text should be shown to the user for confirmation before calculation.
- Conditional inputs should only be required when their `dependsOn` condition is active.
- Validate values and normalize units before handing them to a calculation function.

### Output, formula and guide

```ts
interface CalculatorOutput {
  id: string;
  label: string;
  description: string;
  unit?: Unit;
  primary?: boolean;
}

interface FormulaInformation {
  summary: string;
  expression?: string;
  notes?: string[];
  zeroOrSpecialCases?: string[];
}

interface CalculatorGuide {
  whenToUse: string[];
  inputHelp: Array<{
    inputId: InputId;
    explanation: string;
  }>;
  steps: string[];
  workedExample?: {
    description: string;
    inputs: Record<InputId, InputValue>;
    expectedOutputs: Record<string, InputValue>;
  };
  assumptions: string[];
  limitations: string[];
  resultInterpretation?: string[];
  nextSteps?: string[];
}
```

## 3. Problem interpretation contract

The interpretation layer converts a user's message into a structured candidate. It does not choose arbitrary tools or calculate results.

```ts
interface ProblemInterpretation {
  originalText: string;
  intent: string | null;
  problemTypes: string[];

  candidateCalculatorIds: CalculatorId[];

  extractedInputs: Array<{
    calculatorId: CalculatorId;
    inputId: InputId;
    rawValue: string;
    normalizedValue: InputValue;
    unit?: Unit;
    confidence?: number;
    sourceText: string;
  }>;

  ambiguities: Array<{
    description: string;
    relatedInputIds?: InputId[];
  }>;

  needsClarification: boolean;
}
```

The interpretation output must be checked against the catalogue:
- Reject calculator IDs that do not exist.
- Reject input IDs that do not belong to the referenced calculator.
- Validate types, ranges, and units.
- Keep unparseable or uncertain values unresolved.
- Do not treat a model confidence score as proof that a value is correct.

## 4. Recommendation contract

```ts
interface CalculatorRecommendation {
  calculatorId: CalculatorId;
  rank: number;
  score?: number;
  reason: string;
  matchedSignals: string[];
  missingRequiredInputIds: InputId[];
  alternativeTo?: CalculatorId;
}

interface DiscoveryResult {
  status: "recommended" | "needs_clarification" | "no_match";
  recommendations: CalculatorRecommendation[];
  interpretation: ProblemInterpretation;
  followUpQuestions: FollowUpQuestion[];
}
```

The score is an internal ranking aid, not a probability that the recommendation is correct. The user-facing reason should explain the practical fit, for example: "This calculator estimates the monthly payment from your loan amount, annual interest rate, and repayment period."

Only IDs in the active catalogue may appear in recommendations.

## 5. Follow-up question contract

```ts
interface FollowUpQuestion {
  id: string;
  calculatorId: CalculatorId;
  inputId: InputId;
  question: string;
  explanation?: string;
  inputType: InputType;
  unit?: Unit;
  required: boolean;
  options?: Array<{
    label: string;
    value: string;
  }>;
}
```

Question-generation rules:
1. Ask only for information needed by the selected calculator or to resolve a meaningful ambiguity.
2. Prefer one clear question at a time in the first version.
3. Explain unfamiliar terms briefly (for example, "loan principal means the amount you borrow").
4. If the user already supplied a valid value, do not ask for it again.
5. If two calculator modes are plausible, clarify the operation before collecting mode-specific values.
6. Do not assume currency, interest rate, tenure, tax rate, or other material values without making the assumption explicit and obtaining confirmation where needed.

## 6. Example catalogue entry: Home Loan EMI

This example illustrates how the contract represents one calculator. It is not yet wired to a calculation function.

```ts
const homeLoanEmi: CalculatorDefinition = {
  id: "home-loan-emi",
  name: "Home Loan EMI Calculator",
  categoryId: "finance",
  route: "/calculators/home-loan-emi",
  shortDescription: "Estimate a fixed-rate monthly home loan payment.",
  description:
    "Calculate the periodic instalment, total repayment, and total interest for a fixed-rate amortising loan.",

  discovery: {
    intents: ["calculate_loan_payment", "estimate_home_loan_emi"],
    problemTypes: ["buying_a_house", "home_financing", "mortgage_payment"],
    keywords: ["home loan", "loan emi", "monthly instalment", "mortgage"],
    synonyms: ["housing loan", "house loan", "monthly loan payment"],
    exampleQueries: [
      "I want to buy a house and calculate my monthly loan EMI.",
      "What will my EMI be for a loan of 50 lakh?",
      "How much will I pay every month for my home loan?"
    ],
    audience: ["home buyers", "borrowers"],
    tags: ["loan", "monthly-payment", "finance"],
    disambiguationHints: [
      "Use loan principal, not the full property price, when a down payment is provided.",
      "If the user asks how much they can borrow, consider loan-affordability instead."
    ]
  },

  inputs: [
    {
      id: "loanAmount",
      label: "Loan amount",
      description: "The amount borrowed from the lender, after subtracting any down payment.",
      type: "number",
      required: true,
      unit: "INR",
      validation: { min: 1 },
      aliases: ["principal", "amount borrowed", "loan principal"],
      examples: ["5000000", "₹50 lakh"],
      askWhenMissing: true,
      confirmation: "when_extracted"
    },
    {
      id: "annualInterestRate",
      label: "Annual interest rate",
      description: "The yearly interest rate charged by the lender.",
      type: "number",
      required: true,
      unit: "percent",
      validation: { min: 0, max: 100 },
      aliases: ["interest rate", "loan rate", "yearly rate"],
      askWhenMissing: true,
      confirmation: "when_extracted"
    },
    {
      id: "tenureMonths",
      label: "Loan tenure",
      description: "The repayment period. The interface may accept years and normalize them to months.",
      type: "integer",
      required: true,
      unit: "months",
      validation: { min: 1 },
      aliases: ["duration", "repayment period", "loan term"],
      askWhenMissing: true,
      confirmation: "when_extracted"
    }
  ],

  outputs: [
    {
      id: "monthlyEmi",
      label: "Monthly EMI",
      description: "Estimated fixed monthly instalment.",
      unit: "INR",
      primary: true
    },
    {
      id: "totalPayment",
      label: "Total repayment",
      description: "Total of all scheduled instalments.",
      unit: "INR"
    },
    {
      id: "totalInterest",
      label: "Total interest",
      description: "Estimated interest paid over the loan tenure.",
      unit: "INR"
    }
  ],

  relatedCalculatorIds: [
    "loan-affordability",
    "savings-goal",
    "compound-interest"
  ],

  formula: {
    summary: "Standard fixed-rate amortising-loan payment formula.",
    expression: "EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)",
    notes: [
      "P is the loan principal, r is the monthly interest rate, and n is the number of monthly payments.",
      "Convert the annual percentage rate to a monthly rate before applying the formula."
    ],
    zeroOrSpecialCases: [
      "When the interest rate is zero, EMI is principal divided by the number of payments."
    ]
  },

  guide: {
    whenToUse: [
      "When you know the amount you plan to borrow and want to estimate the monthly repayment."
    ],
    inputHelp: [
      { inputId: "loanAmount", explanation: "Enter the amount you will borrow, not necessarily the property's full purchase price." },
      { inputId: "annualInterestRate", explanation: "Enter the annual rate offered or quoted by the lender." },
      { inputId: "tenureMonths", explanation: "Enter the total repayment duration in months, or use the years selector in the interface." }
    ],
    steps: [
      "Enter the loan amount.",
      "Enter the annual interest rate.",
      "Enter the repayment tenure.",
      "Review the EMI, total repayment, and total interest."
    ],
    assumptions: [
      "The interest rate remains fixed for the estimate.",
      "Payments are made monthly and regularly."
    ],
    limitations: [
      "Fees, insurance, taxes, and lender-specific charges are excluded unless separately added.",
      "Actual lender schedules may differ because of rate changes, rounding, and payment rules."
    ],
    resultInterpretation: [
      "The EMI is an estimate of the regular monthly loan payment.",
      "Total interest shows the estimated borrowing cost over the full tenure."
    ],
    nextSteps: [
      "Compare different tenures or interest rates.",
      "Use the loan-affordability calculator if you need to estimate a suitable borrowing amount."
    ]
  },

  status: "draft",
  version: 1
};
```

## 7. Example discovery journey

User message:

> I want to purchase a house and calculate my monthly loan EMI. The house costs ₹60 lakh and I can pay ₹10 lakh upfront.

Expected interpretation:
- Candidate calculator: `home-loan-emi`
- Property price: ₹60,00,000 (contextual value; not the loan amount input)
- Down payment: ₹10,00,000 (contextual value)
- Derived candidate loan amount: ₹50,00,000
- Missing required inputs: annual interest rate and tenure
- The derived loan amount should be shown to the user for confirmation before calculation.

Possible follow-up:

> Based on the property price and down payment, the estimated loan amount is ₹50 lakh. Is that the amount you plan to borrow? What annual interest rate has the lender offered?

The system should then collect the tenure if it has not already been supplied. It must not invent an interest rate or tenure.

## 8. Matching and ranking signals

Keep matching in a separate module. The first implementation can use configurable deterministic signals such as:
- Intent match
- Problem-type match
- Keyword and synonym match
- Example-query similarity
- Compatibility of extracted values with calculator inputs
- Explicit user goal and disambiguation hints

Do not lock scoring weights or confidence thresholds in this schema. Establish them with a labelled set of representative user queries and tests. Ranking must return a reason that can be inspected and tested.

## 9. Separation of responsibilities

Suggested future source layout:

```text
src/
  features/
    calculator-discovery/
      interpretation/
      matching/
      ranking/
      questions/
      handoff/
    calculators/
      catalogue/
        definitions/
        types/
      finance/
        home-loan-emi/
          schema.ts
          calculate.ts
          calculate.test.ts
          guide.ts
```

- `catalogue` owns calculator metadata and stable IDs.
- `interpretation` converts natural language into candidate intent and values.
- `matching` finds eligible catalogue entries.
- `ranking` orders candidates and produces explanations.
- `questions` identifies missing or ambiguous inputs.
- `handoff` validates and transfers values to the calculator page.
- Each calculator's `calculate` function owns the actual formula and must have unit and edge-case tests.

## 10. Acceptance criteria for the first implementation

- [ ] Catalogue entries can be represented and type-checked using the contract.
- [ ] Every recommendation resolves to an active catalogue ID.
- [ ] Unknown input values remain missing; they are never silently defaulted.
- [ ] Extracted values are validated against input type, unit, and range.
- [ ] Conditional inputs are only requested when relevant.
- [ ] The discovery result explains why each calculator was recommended.
- [ ] Missing critical inputs generate focused follow-up questions.
- [ ] The same catalogue and deterministic matching path work when AI is unavailable.
- [ ] Calculation functions remain independent of AI and UI code.
- [ ] Tests cover clear matches, ambiguous requests, missing values, invalid values, and no-match cases.

## 11. Scope decision

For the first implementation, use this schema for the MVP catalogue and implement the Home Loan EMI journey end to end. Avoid building a generic workflow engine or complex scoring framework before the first guided journey is tested.
