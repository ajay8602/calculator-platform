import test from "node:test";
import assert from "node:assert/strict";
import { activeCalculators } from "../src/lib/catalogue.ts";
import { findCalculatorMatches, extractPercentageDiscountQuery, getCalculatorHref } from "../src/lib/discovery.ts";

const discountQueries = [
  "Calculate 15% off €200",
  "What is 20 percent off $150?",
  "I get 10% discount on ₹2,000",
  "Apply a 25 per cent discount to £80",
  "How much do I save with a 30% sale discount?",
  "The price is €99 and there is a 15% markdown",
  "Calculate the final price after 12.5% off €240",
];

for (const query of discountQueries) {
  test(`recommends Percentage & Discount for: ${query}`, () => {
    const matches = findCalculatorMatches(query, activeCalculators);
    assert.equal(matches[0]?.id, "percentage-discount");
  });
}

test("does not recommend a discount calculator for unrelated queries", () => {
  assert.deepEqual(findCalculatorMatches("What is the weather tomorrow?", activeCalculators), []);
  assert.deepEqual(findCalculatorMatches("Calculate my home loan EMI", activeCalculators).map((item) => item.id), ["home-loan-emi"]);
});

test("extracts price, percentage and EUR from the reported query", () => {
  assert.deepEqual(extractPercentageDiscountQuery("Calculate 15% off €200"), {
    price: 200,
    discountPercent: 15,
    currency: "EUR",
  });
});

test("extracts an amount with thousands separators", () => {
  assert.deepEqual(extractPercentageDiscountQuery("20% off €1,250.50"), {
    price: 1250.5,
    discountPercent: 20,
    currency: "EUR",
  });
});

test("does not invent values missing from a discount query", () => {
  assert.deepEqual(extractPercentageDiscountQuery("I need a discount calculator"), {});
});

test("builds a calculator link with explicitly extracted values", () => {
  const calculator = activeCalculators.find((item) => item.id === "percentage-discount");
  assert.ok(calculator);
  assert.equal(
    getCalculatorHref(calculator, "Calculate 15% off €200"),
    "/calculators/percentage-discount?price=200&discount=15&currency=EUR",
  );
});
