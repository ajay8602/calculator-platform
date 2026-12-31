"use client";

import { useMemo, useState } from "react";
import {
  calculateLoanAffordability, calculateSavingsGoal, calculateCompoundInterest,
  calculateBmi, calculateGradePercentage, calculateCidr, calculateFuelTrip,
  calculateProfitMargin,
} from "@/lib/additional-calculators";

type Field = { name: string; label: string; type?: "number" | "text" | "checkbox"; hint?: string; optional?: boolean };
type Config = { title: string; description: string; fields: Field[]; defaults: Record<string, string | boolean>; notes: string[] };

const configs: Record<string, Config> = {
  "loan-affordability": {
    title: "Loan Affordability Calculator",
    description: "Estimate a borrowing amount using income, expenses, existing debt and an illustrative debt-to-income limit.",
    fields: [
      { name: "monthlyIncome", label: "Monthly income" },
      { name: "monthlyExpenses", label: "Monthly living expenses" },
      { name: "existingMonthlyDebt", label: "Existing monthly debt payments" },
      { name: "debtToIncomePercent", label: "Debt-to-income limit (%)", hint: "A planning assumption; lenders use their own criteria." },
      { name: "annualInterestRate", label: "Annual interest rate (%)" },
      { name: "tenureYears", label: "Loan tenure (years)" },
    ],
    defaults: { monthlyIncome: "5000", monthlyExpenses: "1800", existingMonthlyDebt: "300", debtToIncomePercent: "40", annualInterestRate: "6", tenureYears: "20" },
    notes: ["Uses the lower of the debt-ratio payment cap and estimated cash-flow capacity.", "This is an illustration, not a lender eligibility decision. Taxes, fees and lender rules are not included."],
  },
  "savings-goal": {
    title: "Savings Goal Calculator",
    description: "Estimate the monthly amount to save to reach a target by a chosen date.",
    fields: [
      { name: "targetAmount", label: "Savings target" },
      { name: "currentSavings", label: "Current savings" },
      { name: "months", label: "Time to save (months)" },
      { name: "annualInterestRate", label: "Annual interest rate (%)", hint: "Use 0 if you do not want to include interest." },
    ],
    defaults: { targetAmount: "10000", currentSavings: "1000", months: "24", annualInterestRate: "0" },
    notes: ["Assumes deposits are made at the end of each month and the rate remains constant.", "Actual returns may vary; fees and taxes are not included."],
  },
  "compound-interest": {
    title: "Compound Interest Calculator",
    description: "Estimate how an initial amount and regular monthly contributions may grow over time.",
    fields: [
      { name: "principal", label: "Initial amount" },
      { name: "annualInterestRate", label: "Annual interest rate (%)" },
      { name: "years", label: "Investment period (years)" },
      { name: "compoundsPerYear", label: "Compounding frequency (times per year)", hint: "For example: 1 annual, 4 quarterly, 12 monthly." },
      { name: "monthlyContribution", label: "Monthly contribution" },
    ],
    defaults: { principal: "5000", annualInterestRate: "6", years: "10", compoundsPerYear: "12", monthlyContribution: "100" },
    notes: ["Monthly contributions are treated as end-of-month deposits.", "This is a mathematical projection, not a forecast or investment recommendation. Returns, fees and taxes may differ."],
  },
  bmi: {
    title: "BMI Calculator",
    description: "Calculate body mass index from weight and height using metric units.",
    fields: [{ name: "weightKg", label: "Weight (kg)" }, { name: "heightCm", label: "Height (cm)" }],
    defaults: { weightKg: "70", heightCm: "175" },
    notes: ["BMI is a screening measurement for adults, not a diagnosis.", "It does not account for factors such as age, pregnancy, body composition or individual health context."],
  },
  "grade-percentage": {
    title: "Grade & Marks Percentage Calculator",
    description: "Convert obtained marks into a percentage of the total possible marks.",
    fields: [{ name: "obtainedMarks", label: "Marks obtained" }, { name: "totalMarks", label: "Total possible marks" }],
    defaults: { obtainedMarks: "420", totalMarks: "500" },
    notes: ["Obtained marks must not exceed the total possible marks.", "Grade boundaries vary by school, institution and examination board."],
  },
  "cidr-subnet": {
    title: "CIDR & Subnet Calculator",
    description: "Calculate the IPv4 network, broadcast address, subnet mask and host capacity from CIDR notation.",
    fields: [{ name: "cidr", label: "IPv4 CIDR", type: "text", hint: "Example: 192.168.1.10/24" }],
    defaults: { cidr: "192.168.1.10/24" },
    notes: ["Supports IPv4 CIDR notation only.", "For /31 and /32, host counts follow point-to-point and single-address conventions; special network uses may vary."],
  },
  "fuel-trip-cost": {
    title: "Fuel & Trip Cost Calculator",
    description: "Estimate fuel needed and trip cost using distance, vehicle efficiency and fuel price.",
    fields: [
      { name: "distanceKm", label: "One-way distance (km)" },
      { name: "efficiencyKmPerLitre", label: "Vehicle efficiency (km per litre)" },
      { name: "fuelPricePerLitre", label: "Fuel price per litre" },
      { name: "roundTrip", label: "Include return journey", type: "checkbox" },
      { name: "passengers", label: "Number of passengers" },
    ],
    defaults: { distanceKm: "250", efficiencyKmPerLitre: "15", fuelPricePerLitre: "1.8", roundTrip: true, passengers: "2" },
    notes: ["Assumes the entered efficiency and fuel price remain constant.", "Excludes tolls, parking, maintenance and other travel costs."],
  },
  "profit-margin": {
    title: "Profit Margin Calculator",
    description: "Calculate profit and margin from cost and selling price, or calculate a selling price for a target margin.",
    fields: [
      { name: "costPrice", label: "Cost price" },
      { name: "sellingPrice", label: "Selling price (leave blank to use target margin)", optional: true },
      { name: "targetMarginPercent", label: "Target margin (%) (leave blank to use selling price)", optional: true },
    ],
    defaults: { costPrice: "60", sellingPrice: "100", targetMarginPercent: "" },
    notes: ["Provide either a selling price or a target margin, not both.", "Margin is profit divided by selling price; markup is profit divided by cost price."],
  },
};

function runCalculation(id: string, values: Record<string, string | boolean>) {
  const number = (key: string) => Number(values[key]);
  switch (id) {
    case "loan-affordability": return calculateLoanAffordability({ monthlyIncome: number("monthlyIncome"), monthlyExpenses: number("monthlyExpenses"), existingMonthlyDebt: number("existingMonthlyDebt"), debtToIncomePercent: number("debtToIncomePercent"), annualInterestRate: number("annualInterestRate"), tenureYears: number("tenureYears") });
    case "savings-goal": return calculateSavingsGoal({ targetAmount: number("targetAmount"), currentSavings: number("currentSavings"), months: number("months"), annualInterestRate: number("annualInterestRate") });
    case "compound-interest": return calculateCompoundInterest({ principal: number("principal"), annualInterestRate: number("annualInterestRate"), years: number("years"), compoundsPerYear: number("compoundsPerYear"), monthlyContribution: number("monthlyContribution") });
    case "bmi": return calculateBmi({ weightKg: number("weightKg"), heightCm: number("heightCm") });
    case "grade-percentage": return calculateGradePercentage({ obtainedMarks: number("obtainedMarks"), totalMarks: number("totalMarks") });
    case "cidr-subnet": return calculateCidr({ cidr: String(values.cidr ?? "") });
    case "fuel-trip-cost": return calculateFuelTrip({ distanceKm: number("distanceKm"), efficiencyKmPerLitre: number("efficiencyKmPerLitre"), fuelPricePerLitre: number("fuelPricePerLitre"), roundTrip: Boolean(values.roundTrip), passengers: number("passengers") });
    case "profit-margin": {
      const selling = String(values.sellingPrice ?? "").trim();
      const target = String(values.targetMarginPercent ?? "").trim();
      return calculateProfitMargin({ costPrice: number("costPrice"), ...(selling ? { sellingPrice: Number(selling) } : {}), ...(target ? { targetMarginPercent: Number(target) } : {}) });
    }
    default: throw new Error("This calculator is not available.");
  }
}

function labelFor(key: string) {
  return key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
}
function formatValue(value: unknown) {
  if (typeof value === "number") return new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(value);
  return String(value);
}

export default function CalculatorWorkbench({ calculatorId }: { calculatorId: string }) {
  const config = configs[calculatorId];
  const [values, setValues] = useState<Record<string, string | boolean>>(config?.defaults ?? {});
  const [submitted, setSubmitted] = useState(false);

  const calculation = useMemo(() => {
    if (!submitted || !config) return { result: null as Record<string, unknown> | null, error: "" };
    try {
      const result = runCalculation(calculatorId, values) as Record<string, unknown>;
      return { result, error: "" };
    } catch (error) {
      if (error && typeof error === "object" && "issues" in error && Array.isArray((error as { issues: unknown[] }).issues)) {
        const first = (error as { issues: Array<{ message?: string }> }).issues[0];
        return { result: null, error: first?.message ?? "Please check your inputs." };
      }
      return { result: null, error: error instanceof Error ? error.message : "Please check your inputs." };
    }
  }, [calculatorId, config, submitted, values]);

  if (!config) return <section className="rounded-2xl border border-[#e7ece8] bg-white p-7"><h1 className="text-2xl font-semibold">Calculator not found</h1><p className="mt-2 text-sm text-muted">This calculator is not available yet. Return to the catalogue to choose another tool.</p></section>;

  function update(name: string, value: string | boolean) {
    setValues((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
      <section className="rounded-3xl border border-[#e7ece8] bg-white p-5 shadow-soft sm:p-7">
        <h2 className="text-lg font-semibold">Enter your details</h2>
        <p className="mt-1 text-sm text-muted">All calculations run locally in your browser. No account is needed.</p>
        <form className="mt-6 space-y-5" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} noValidate>
          {config.fields.map((field) => <div key={field.name}>
            <label htmlFor={field.name} className="block text-sm font-semibold">{field.label}</label>
            {field.type === "checkbox" ? <label className="mt-2 flex items-center gap-3 rounded-xl border border-[#dfe7e1] px-4 py-3 text-sm"><input id={field.name} type="checkbox" checked={Boolean(values[field.name])} onChange={(event) => update(field.name, event.target.checked)} />{field.label}</label> : <input id={field.name} name={field.name} type={field.type ?? "number"} inputMode={field.type === "text" ? undefined : "decimal"} step={field.type === "text" ? undefined : "any"} value={String(values[field.name] ?? "")} onChange={(event) => update(field.name, event.target.value)} placeholder={field.optional ? "Optional" : undefined} className="mt-2 w-full rounded-xl border border-[#dfe7e1] bg-white px-4 py-3 text-sm outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10" />}
            {field.hint && <p className="mt-1 text-xs text-muted">{field.hint}</p>}
          </div>)}
          <button type="submit" className="w-full rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#10583f]">Calculate result</button>
        </form>
        {submitted && calculation.error && <p className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">{calculation.error}</p>}
        {calculation.result && <section className="mt-7 rounded-2xl border border-forest/15 bg-[#f3faf5] p-5" aria-live="polite" aria-label="Calculation result">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">Your result</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">{Object.entries(calculation.result).map(([key, value]) => <div key={key} className="rounded-xl bg-white p-3"><p className="text-xs text-muted">{labelFor(key)}</p><p className="mt-1 break-words text-base font-semibold">{formatValue(value)}</p></div>)}</div>
        </section>}
      </section>
      <aside className="space-y-5">
        <section className="rounded-3xl border border-forest/10 bg-mint/50 p-6"><h2 className="text-sm font-semibold text-forest">How to use this calculator</h2><p className="mt-3 text-sm leading-6 text-muted">{config.description}</p><ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted"><li>Enter values using the units shown beside each field.</li><li>Select Calculate result to validate your inputs.</li><li>Review each output and the assumptions below.</li></ol></section>
        <section className="rounded-3xl border border-[#e7ece8] bg-white p-6"><h2 className="text-lg font-semibold">Assumptions & limitations</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">{config.notes.map((note) => <li key={note}>{note}</li>)}</ul></section>
        <p className="rounded-xl border border-[#e7ece8] bg-white p-4 text-xs leading-5 text-muted">Input values are validated before calculation and are not saved or sent to a server. Results are estimates and should be checked against the relevant professional or authoritative source where appropriate.</p>
      </aside>
    </div>
  );
}
