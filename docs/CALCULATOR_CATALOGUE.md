# Calculator Catalogue

This catalogue is the source of truth for calculator discovery and recommendation. Recommendations must resolve to one of these stable IDs. The first ten entries below are the proposed MVP shortlist; implementation order can be adjusted after validation.

## Catalogue entry contract

Every calculator entry should eventually be represented in machine-readable data with:
- `id`: stable, unique identifier used by recommendations and routes.
- `name`, `category`, `route`, and concise `description`.
- `intents`, `problemTypes`, `keywords`, `synonyms`, and example user phrases.
- `requiredInputs` and `optionalInputs`, each with type, unit, validation, and user-facing explanation.
- `relatedCalculatorIds` and alternative tools.
- `formulaSummary`, `assumptions`, and `limitations`.
- Guide and worked-example content.
- A deterministic calculation implementation and automated tests (once implemented).

AI may interpret a user's wording and propose candidate input values, but the recommendation layer must select IDs from this catalogue. Unknown values stay unknown until the user supplies or confirms them.

## Proposed MVP shortlist (10 calculators)

### 1. Home Loan EMI Calculator
- **ID:** `home-loan-emi`
- **Category:** Finance
- **Purpose:** Estimate the periodic instalment for a principal, interest rate, and repayment tenure.
- **Example user phrases:**
  - "What will my monthly home loan EMI be?"
  - "I want to buy a house and estimate my mortgage payment."
  - "Calculate the EMI for a ₹50 lakh home loan at 8.5% for 20 years."
  - "How much will I pay every month for a mortgage?"
  - "What is the monthly instalment on a housing loan?"
  - "I am buying a property. Estimate the loan repayment."
  - "If I borrow €250,000 to buy an apartment, what is my monthly payment?"
  - "How much interest will I pay over the full home loan?"
  - "Compare a 15-year and 25-year mortgage."
  - "What happens to my EMI if the interest rate increases?"
  - "Can I afford a house with a monthly payment of ₹35,000?" (related to Loan Affordability; ask for income and existing obligations)
  - "I know the house price and down payment. How much do I need to borrow?" (derive principal only after confirming fees or other financed costs)
  - "My loan amount is ₹40 lakh, but I don't know the interest rate." (ask for rate; do not invent one)
  - "I pay €1,200 per month. What loan amount does that support?" (related to Loan Affordability; requires rate and tenure)
  - "Calculate my car loan EMI." (must not be misclassified as a home loan)
- **Required inputs:** Loan principal (currency amount); annual interest rate (percentage); tenure (months or years).
- **Optional inputs:** Payment frequency (default monthly, explicitly shown); fees or insurance (not included in standard EMI unless separately modelled).
- **Outputs:** Periodic EMI, total repayment, total interest, and optionally an amortisation schedule.
- **Related IDs:** `loan-affordability`, `savings-goal`, `compound-interest`.
- **Formula summary:** Standard fixed-rate amortising-loan payment formula; handle zero-interest as a separate case.
- **Assumptions/limitations:** Fixed rate and regular payments for the estimate. Actual lender schedules may include fees, rate resets, taxes, insurance, and different rounding rules. Show currency and rate assumptions clearly.

### 2. Loan Affordability Calculator
- **ID:** `loan-affordability`
- **Category:** Finance
- **Purpose:** Estimate a borrowing or property budget from income, existing obligations, down payment, and a user-selected payment-to-income assumption.
- **Example user phrases:** "How much house can I afford?"; "What loan amount fits my monthly salary?"
- **Required inputs:** Net or gross income (user selects which); income period; existing monthly debt payments; target maximum monthly housing payment or affordability ratio.
- **Optional inputs:** Down payment; estimated interest rate; tenure; recurring housing costs.
- **Outputs:** Indicative affordable monthly payment and estimated loan/property budget when rate and tenure are supplied.
- **Related IDs:** `home-loan-emi`, `savings-goal`.
- **Formula summary:** Budget-based estimate using the user's chosen payment limit and, when available, the EMI formula to estimate principal.
- **Assumptions/limitations:** Not a lender approval or credit assessment. Never impose a universal affordability ratio; make the selected ratio and income basis explicit.

### 3. Savings Goal Calculator
- **ID:** `savings-goal`
- **Category:** Finance
- **Purpose:** Calculate how much to save regularly to reach a target amount by a chosen date.
- **Example user phrases:** "I need to save ₹10 lakh in three years."; "How much should I put aside every month?"
- **Required inputs:** Target amount; current savings allocated to the goal; target duration.
- **Optional inputs:** Expected annual return; contribution frequency; contribution timing.
- **Outputs:** Required periodic contribution, projected balance, and estimated growth/interest when a return is entered.
- **Related IDs:** `compound-interest`, `home-loan-emi`.
- **Formula summary:** Future-value-of-annuity calculation when a return is supplied; simple target gap divided by periods when return is zero.
- **Assumptions/limitations:** Returns are assumptions, not guarantees. Exclude taxes, fees, and inflation unless explicitly modelled.

### 4. Compound Interest Calculator
- **ID:** `compound-interest`
- **Category:** Finance
- **Purpose:** Project how an initial principal grows under a stated rate and compounding frequency.
- **Example user phrases:** "How much will ₹1 lakh become after ten years?"; "Show compound interest on my savings."
- **Required inputs:** Initial principal; annual interest rate; duration.
- **Optional inputs:** Compounding frequency; recurring contributions; contribution timing.
- **Outputs:** Future value, interest earned, and a growth breakdown.
- **Related IDs:** `savings-goal`, `home-loan-emi`.
- **Formula summary:** Compound growth formula, extended for periodic contributions when supported.
- **Assumptions/limitations:** Constant rate and stated compounding convention. No guarantee of investment returns; taxes, fees, and inflation excluded unless added.

### 5. Percentage and Discount Calculator
- **ID:** `percentage-discount`
- **Category:** Everyday / Mathematics
- **Purpose:** Solve common percentage, percentage-change, and discount-price questions.
- **Example user phrases:** "What is 20% off ₹2,500?"; "What percentage increase is this?"
- **Required inputs:** Operation type and the values required for that operation.
- **Optional inputs:** Tax or additional discount for a clearly separated multi-step price calculation.
- **Outputs:** Percentage amount, discounted price, percentage increase/decrease, or unknown percentage depending on selected operation.
- **Related IDs:** `profit-margin`.
- **Formula summary:** Operation-specific percentage arithmetic with explicit base value.
- **Assumptions/limitations:** Clearly distinguish percentage points from percentage change and show which value is the base.

### 6. BMI Calculator
- **ID:** `bmi`
- **Category:** Health & Fitness
- **Purpose:** Calculate body mass index from height and weight.
- **Example user phrases:** "Calculate my BMI."; "What is my BMI from my height and weight?"
- **Required inputs:** Weight with unit; height with unit.
- **Optional inputs:** Age and other context only if a future version supports appropriately qualified interpretation.
- **Outputs:** BMI value and a cautious explanation of the measure.
- **Related IDs:** None required for MVP.
- **Formula summary:** Weight in kilograms divided by height in metres squared.
- **Assumptions/limitations:** BMI is a screening measure, not a diagnosis or direct measure of body fat. Interpretation varies by age and population; avoid medical conclusions.

### 7. Grade / Marks Percentage Calculator
- **ID:** `grade-percentage`
- **Category:** Education
- **Purpose:** Calculate marks percentage and, when grading rules are supplied, map a score to a grade.
- **Example user phrases:** "I scored 425 out of 500; what is my percentage?"; "What marks do I need to reach 80%?"
- **Required inputs:** Obtained marks and maximum marks, or target percentage and maximum marks for target-score mode.
- **Optional inputs:** Grading scale supplied by the user or institution.
- **Outputs:** Percentage, remaining marks to target, and grade only when a grading scale is provided.
- **Related IDs:** `percentage-discount`.
- **Formula summary:** Obtained marks divided by maximum marks multiplied by 100.
- **Assumptions/limitations:** Do not assume a universal grading scale; institutional grade boundaries differ.

### 8. CIDR / Subnet Calculator
- **ID:** `cidr-subnet`
- **Category:** IT & DevOps
- **Purpose:** Calculate network address, subnet mask, address range, and host capacity from an IPv4 CIDR block.
- **Example user phrases:** "How many hosts fit in 10.0.0.0/24?"; "Find the usable IP range for this subnet."
- **Required inputs:** IPv4 address and prefix length (CIDR notation).
- **Optional inputs:** Subnetting requirement such as desired subnet count or hosts per subnet (for a future subnet-planning mode).
- **Outputs:** Network address, broadcast address, subnet mask, address count, and usable range with clearly stated network conventions.
- **Related IDs:** None required for MVP.
- **Formula summary:** Bitwise IPv4 network calculations based on the prefix length.
- **Assumptions/limitations:** MVP is IPv4. Explain special cases such as /31 and /32 rather than applying a simplistic usable-host rule.

### 9. Fuel Cost / Trip Calculator
- **ID:** `fuel-trip-cost`
- **Category:** Travel
- **Purpose:** Estimate fuel required and fuel cost for a journey.
- **Example user phrases:** "How much fuel money do I need for a 500 km trip?"; "Estimate my car trip cost."
- **Required inputs:** Distance; vehicle fuel efficiency; fuel price per unit.
- **Optional inputs:** Return trip; additional route distance; number of travellers for per-person split.
- **Outputs:** Estimated fuel quantity, total fuel cost, and optional per-person cost.
- **Related IDs:** None required for MVP.
- **Formula summary:** Distance divided by fuel efficiency, multiplied by fuel price, with unit normalization.
- **Assumptions/limitations:** Estimate only; actual consumption varies with vehicle, traffic, terrain, and driving conditions. Make units explicit (e.g. km and L/100 km versus km/L).

### 10. Profit Margin and Markup Calculator
- **ID:** `profit-margin`
- **Category:** Business
- **Purpose:** Calculate profit, gross margin, markup, and selling price from cost and revenue values.
- **Example user phrases:** "I buy a product for ₹500 and sell it for ₹750; what is my profit margin?"; "What price should I charge for a 30% margin?"
- **Required inputs:** Operation mode and the values needed for that mode (cost, selling price/revenue, or target margin).
- **Optional inputs:** Additional costs, clearly identified as included or excluded.
- **Outputs:** Profit amount, margin percentage, markup percentage, or required selling price.
- **Related IDs:** `percentage-discount`.
- **Formula summary:** Margin = profit divided by selling price; markup = profit divided by cost. Keep the two definitions distinct.
- **Assumptions/limitations:** State which costs are included. Do not label gross margin as net profit when overheads, tax, and other expenses are excluded.

## Suggested implementation order

1. Home Loan EMI — a concrete guided-discovery example with clear required inputs.
2. Percentage and Discount — small scope and useful for validating the shared calculator framework.
3. Compound Interest — builds on finance input and result patterns.
4. Grade / Marks Percentage — simple educational use case.
5. CIDR / Subnet — validates a technical calculator domain.
6. Fuel Cost / Trip — validates unit handling.
7. Profit Margin and Markup — validates operation modes and business terminology.
8. Savings Goal — introduces periodic contributions and projection assumptions.
9. Loan Affordability — builds on EMI and user-selected affordability assumptions.
10. BMI — include only with careful health limitations and review.

## Prioritisation principles

Evaluate additional candidates using user demand, frequency of use, implementation effort, risk from incorrect results, and availability of a verifiable formula. The shortlist is a proposed MVP scope, not a claim that all ten must ship together.


## Percentage & Discount — discovery examples

Expected calculator ID: `percentage-discount`.

- "Calculate 15% off €200"
- "What is 20 percent off $150?"
- "I get 10% discount on ₹2,000"
- "Apply a 25 per cent discount to £80"
- "How much do I save with a 30% sale discount?"
- "Calculate the final price after 12.5% off €240"

For explicit price and discount values, discovery may prefill those values in the calculator. Missing values must remain blank or use clearly identified editable examples; the system must not invent user-provided financial inputs.
