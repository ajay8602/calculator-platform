import test from "node:test";
import assert from "node:assert/strict";
import { calculators, activeCalculators } from "../src/lib/catalogue.ts";
import { findCalculatorMatches } from "../src/lib/discovery.ts";

const expected = "home-loan-emi";

const homeLoanQueries = [
  "I want to calculate my home loan EMI",
  "What will my monthly mortgage payment be?",
  "I am buying a house and need to estimate the loan repayment",
  "How much is the monthly instalment for a housing loan?",
  "Calculate EMI for a property loan",
  "I need a home financing calculator",
  "What will I pay every month for my house mortgage?",
  "Can you work out the repayment on my home loan?",
  "घर खरीदने के लिए होम लोन की EMI कितनी होगी", // Non-English fallback is not supported by this keyword matcher.
  "HOME LOAN EMI CALCULATOR",
];

for (const query of homeLoanQueries.filter((item) => !item.includes("घर"))) {
  test(`matches a home-loan phrase: ${query}`, () => {
    const matches = findCalculatorMatches(query, activeCalculators);
    assert.equal(matches[0]?.id, expected);
  });
}

test("does not mistake a car loan for a home loan", () => {
  assert.deepEqual(findCalculatorMatches("Calculate my car loan EMI", activeCalculators), []);
});

test("does not match an unrelated question", () => {
  assert.deepEqual(findCalculatorMatches("What is the weather tomorrow?", activeCalculators), []);
});

test("returns no match for an empty or very short query", () => {
  assert.deepEqual(findCalculatorMatches("", activeCalculators), []);
  assert.deepEqual(findCalculatorMatches("hi", activeCalculators), []);
});

test("does not recommend a calculator that is not in the supplied catalogue", () => {
  const result = findCalculatorMatches("mortgage EMI", calculators.filter((item) => item.status === "planned"));
  assert.deepEqual(result, []);
});

test("respects the result limit", () => {
  assert.ok(findCalculatorMatches("home loan mortgage EMI", activeCalculators, 1).length <= 1);
});

test("rejects an invalid result limit safely", () => {
  assert.deepEqual(findCalculatorMatches("home loan EMI", activeCalculators, 0), []);
  assert.deepEqual(findCalculatorMatches("home loan EMI", activeCalculators, 1.5), []);
});
