import test from "node:test";
import assert from "node:assert/strict";
import { calculators } from "../src/lib/catalogue.ts";
import { findCalculatorMatches } from "../src/lib/discovery.ts";

const cases = [
  ["How much home loan EMI will I pay?", "home-loan-emi"],
  ["How much mortgage can I afford on my salary?", "loan-affordability"],
  ["How much should I save every month to reach €20,000?", "savings-goal"],
  ["Calculate compound interest on my investment", "compound-interest"],
  ["Calculate 15% off €200", "percentage-discount"],
  ["Calculate my body mass index", "bmi"],
  ["I scored 450 out of 500, calculate my marks percentage", "grade-percentage"],
  ["Find usable IP addresses in 192.168.1.0/24", "cidr-subnet"],
  ["Estimate fuel cost for a 500 km road trip", "fuel-trip-cost"],
  ["Calculate profit margin from cost price and selling price", "profit-margin"],
];

for (const [query, expected] of cases) {
  test(`matches full MVP catalogue query to ${expected}: ${query}`, () => {
    assert.equal(findCalculatorMatches(query, calculators)[0]?.id, expected);
  });
}

test("does not match unrelated or underspecified queries", () => {
  assert.deepEqual(findCalculatorMatches("What is the weather tomorrow?", calculators), []);
  assert.deepEqual(findCalculatorMatches("Tell me a joke", calculators), []);
  assert.deepEqual(findCalculatorMatches("percentage", calculators), []);
});

test("does not confuse car loan with home loan EMI", () => {
  const matches = findCalculatorMatches("Calculate my car loan EMI", calculators);
  assert.notEqual(matches[0]?.id, "home-loan-emi");
});
