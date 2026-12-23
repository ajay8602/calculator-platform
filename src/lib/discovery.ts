import type { Calculator } from "./catalogue";

const HOME_LOAN_TERMS = [
  "home loan", "house loan", "housing loan", "mortgage", "home mortgage",
  "house mortgage", "property loan", "property mortgage", "real estate loan",
  "home financing", "emi", "loan emi", "mortgage payment", "loan repayment",
  "monthly instalment", "monthly installment", "monthly payment", "repayment",
];

const NON_HOME_LOAN_CONTEXT = [
  "car", "vehicle", "auto", "bike", "motorcycle", "student", "education",
  "personal loan", "business loan",
];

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

  const hasNonHomeLoanContext = NON_HOME_LOAN_CONTEXT.some((term) => normalizedQuery.includes(term));
  const hasHomeLoanContext = HOME_LOAN_TERMS.some((term) => normalizedQuery.includes(term));
  const isExplicitHomeLoan = normalizedQuery.includes("home loan") || normalizedQuery.includes("mortgage");
  const isDiscountIntent =
    /\bdiscount\b|\bmarkdown\b|\bprice reduction\b|\bfinal price\b|\b\d+(?:\.\d+)?\s*%\s*off\b/i.test(query) ||
    /\b\d+(?:\.\d+)?\s*(?:percent|per\s+cent)\s+off\b/i.test(query) ||
    (normalizedQuery.includes("off") && /[€₹$£]/.test(query));

  return calculators
    .map((item) => {
      if (item.id === "home-loan-emi") {
        if (hasNonHomeLoanContext && !isExplicitHomeLoan) return { item, score: 0 };
        return { item, score: hasHomeLoanContext ? 20 : 0 };
      }
      if (item.id === "percentage-discount") {
        return { item, score: isDiscountIntent ? 20 : 0 };
      }

      const searchable = [item.name, ...item.tags].map(normalize);
      const score = searchable.reduce((total, term) => {
        if (!term) return total;
        return total + (normalizedQuery.includes(term) ? (term.includes(" ") ? 4 : 2) : 0);
      }, 0);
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
