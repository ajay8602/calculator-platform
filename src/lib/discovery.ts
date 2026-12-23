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

/**
 * Small deterministic first-pass matcher for the active calculator catalogue.
 * It intentionally avoids interpreting a generic car/student/personal loan as
 * a home loan. This is a transparent fallback, not an AI intent classifier.
 */
export function findCalculatorMatches(query: string, calculators: Calculator[], limit = 2): Calculator[] {
  const normalizedQuery = normalize(query);
  if (normalizedQuery.length < 3 || !Number.isInteger(limit) || limit < 1) return [];

  const hasNonHomeLoanContext = NON_HOME_LOAN_CONTEXT.some((term) => normalizedQuery.includes(term));
  const hasHomeLoanContext = HOME_LOAN_TERMS.some((term) => normalizedQuery.includes(term));
  if (hasNonHomeLoanContext && !normalizedQuery.includes("home loan") && !normalizedQuery.includes("mortgage")) {
    return [];
  }
  if (!hasHomeLoanContext) return [];

  return calculators
    .map((item) => {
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
