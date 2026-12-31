import type { Calculator } from "./catalogue";

const INTENT_TERMS: Record<string, string[]> = {
  "home-loan-emi": ["home loan", "house loan", "housing loan", "mortgage", "home financing", "home emi", "property mortgage"],
  "loan-affordability": ["loan affordability", "how much loan can i afford", "how much can i borrow", "afford a house", "maximum loan", "loan eligibility", "affordable mortgage"],
  "savings-goal": ["savings goal", "save every month", "monthly savings", "reach my savings target", "save up", "emergency fund", "savings target"],
  "compound-interest": ["compound interest", "compounding", "future value", "investment growth", "interest compounded", "compound growth"],
  "percentage-discount": ["discount", "percentage off", "percent off", "markdown", "price reduction", "sale price", "final price after discount"],
  bmi: ["bmi", "body mass index", "healthy weight for my height", "weight category"],
  "grade-percentage": ["marks percentage", "exam percentage", "grade percentage", "score percentage", "percentage of marks", "marks out of"],
  "cidr-subnet": ["cidr", "subnet", "subnet mask", "network address", "broadcast address", "usable ip", "ip range", "hosts in a subnet"],
  "fuel-trip-cost": ["fuel cost", "trip cost", "petrol cost", "fuel consumption", "fuel needed", "road trip expenses", "cost of driving", "mileage"],
  "profit-margin": ["profit margin", "profit percentage", "markup", "gross profit", "selling price", "cost price", "target margin"],
};

const NEGATIVE_CONTEXT: Record<string, string[]> = {
  "home-loan-emi": ["car loan", "vehicle loan", "auto loan", "bike loan", "student loan", "personal loan"],
  "loan-affordability": ["car loan", "vehicle loan", "auto loan", "bike loan", "student loan", "personal loan"],
  "percentage-discount": ["marks percentage", "exam percentage", "grade percentage", "percentage of marks"],
  "grade-percentage": ["discount", "sale", "price off", "profit margin"],
};

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

export type PercentageDiscountQuery = {
  price?: number;
  discountPercent?: number;
  currency?: "EUR" | "INR" | "USD" | "GBP";
};

/** Extract only explicit values from a discount query; never invent missing values. */
export function extractPercentageDiscountQuery(query: string): PercentageDiscountQuery {
  const result: PercentageDiscountQuery = {};
  const percentMatch = query.match(/(\d+(?:\.\d+)?)\s*(?:%|percent\b|per\s+cent\b)/i);
  if (percentMatch) result.discountPercent = Number(percentMatch[1]);

  const currencyMatch = query.match(/([€₹$£])\s*([\d,]+(?:\.\d+)?)/);
  if (currencyMatch) {
    result.currency = ({ "€": "EUR", "₹": "INR", "$": "USD", "£": "GBP" } as const)[currencyMatch[1] as "€" | "₹" | "$" | "£"];
    result.price = Number(currencyMatch[2].replace(/,/g, ""));
  } else {
    const withoutPercent = query.replace(/\d+(?:\.\d+)?\s*(?:%|percent\b|per\s+cent\b)/ig, " ");
    const amountMatch = withoutPercent.match(/(?:^|\s)(\d[\d,]*(?:\.\d+)?)(?=\s|$)/);
    if (amountMatch) result.price = Number(amountMatch[1].replace(/,/g, ""));
  }

  return result;
}

/**
 * Deterministic catalogue matching. It only returns calculators supplied by
 * the caller (normally activeCalculators), so planned tools cannot be suggested.
 */
export function findCalculatorMatches(query: string, calculators: Calculator[], limit = 2): Calculator[] {
  const normalizedQuery = normalize(query);
  if (normalizedQuery.length < 3 || !Number.isInteger(limit) || limit < 1) return [];

  // Explicit numeric "X% off" phrasing is an unambiguous discount request.
  if (/\d+(?:\.\d+)?\s*%\s*off\b/i.test(query)) {
    const discount = calculators.find((item) => item.id === "percentage-discount");
    if (discount) return [discount].slice(0, limit);
  }

  return calculators
    .map((item) => {
      const terms = INTENT_TERMS[item.id] ?? [];
      const negatives = NEGATIVE_CONTEXT[item.id] ?? [];
      if (negatives.some((term) => normalizedQuery.includes(normalize(term)))) return { item, score: 0 };

      const affordabilityIntent = /\b(afford|affordability|eligib|qualify|borrow)\b/.test(normalizedQuery) &&
        /\b(mortgage|home|house|loan)\b/.test(normalizedQuery);
      const explicitDiscountIntent = /\d+(?:\.\d+)?%\s*off\b/i.test(query) ||
        /\boff\s*\d+(?:\.\d+)?%/i.test(query);
      const explicitIntent = terms.some((term) => normalizedQuery.includes(normalize(term)));
      const searchable = [item.name, ...item.tags, ...terms].map(normalize).filter(Boolean);
      const phraseMatches = searchable.filter((term) => normalizedQuery.includes(term));
      let score = phraseMatches.reduce((total, term) => total + (term.includes(" ") ? 5 : 2), 0);
      if (explicitIntent) score += 12;
      if (item.id === "percentage-discount" && explicitDiscountIntent) score += 16;
      if (item.id === "loan-affordability" && affordabilityIntent) score += 20;
      if (item.id === "home-loan-emi" && affordabilityIntent) score = 0;

      // A bare "percentage" is ambiguous; only recommend a calculator when context is clear.
      if ((item.id === "percentage-discount" || item.id === "grade-percentage") &&
          normalizedQuery === "percentage") score = 0;
      if (item.id === "home-loan-emi" && /\b(car|vehicle|auto|bike|student|personal)\b/.test(normalizedQuery) &&
          !normalizedQuery.includes("home loan") && !normalizedQuery.includes("mortgage")) score = 0;

      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .slice(0, limit)
    .map(({ item }) => item);
}

/** Build a safe internal calculator URL with only explicitly recognised query values. */
export function getCalculatorHref(calculator: Calculator, query: string): string {
  const base = `/calculators/${encodeURIComponent(calculator.id)}`;
  if (calculator.id !== "percentage-discount") return base;

  const values = extractPercentageDiscountQuery(query);
  const params = new URLSearchParams();
  if (values.price !== undefined && Number.isFinite(values.price)) params.set("price", String(values.price));
  if (values.discountPercent !== undefined && Number.isFinite(values.discountPercent)) params.set("discount", String(values.discountPercent));
  if (values.currency) params.set("currency", values.currency);
  const suffix = params.toString();
  return suffix ? `${base}?${suffix}` : base;
}
