import test from "node:test";
import assert from "node:assert/strict";
import { calculateHomeLoanEmi, homeLoanEmiInputSchema } from "../src/lib/home-loan-emi.ts";

const standardInput = {
  loanAmount: 5_000_000,
  annualInterestRate: 8.5,
  tenureYears: 20,
};

test("calculates a standard home loan EMI", () => {
  const result = calculateHomeLoanEmi(standardInput);
  assert.ok(Math.abs(result.monthlyEmi - 43_391.16) < 1);
  assert.equal(result.numberOfPayments, 240);
  assert.ok(result.totalPayment > standardInput.loanAmount);
  assert.ok(result.totalInterest > 0);
});

test("handles a zero-interest loan without division by zero", () => {
  const result = calculateHomeLoanEmi({
    loanAmount: 120_000,
    annualInterestRate: 0,
    tenureYears: 10,
  });
  assert.equal(result.monthlyEmi, 1_000);
  assert.equal(result.totalPayment, 120_000);
  assert.equal(result.totalInterest, 0);
});

test("handles a very small positive interest rate", () => {
  const result = calculateHomeLoanEmi({
    loanAmount: 120_000,
    annualInterestRate: 0.000001,
    tenureYears: 10,
  });
  assert.ok(Number.isFinite(result.monthlyEmi));
  assert.ok(result.monthlyEmi > 1_000);
  assert.ok(result.totalInterest > 0);
});

test("supports a decimal loan amount", () => {
  const result = calculateHomeLoanEmi({
    loanAmount: 100_000.5,
    annualInterestRate: 5.25,
    tenureYears: 5,
  });
  assert.ok(Number.isFinite(result.monthlyEmi));
  assert.ok(result.totalPayment > 100_000.5);
});

test("handles the minimum supported values", () => {
  const result = calculateHomeLoanEmi({
    loanAmount: 1,
    annualInterestRate: 0,
    tenureYears: 1,
  });
  assert.equal(result.numberOfPayments, 12);
  assert.ok(Math.abs(result.monthlyEmi - 1 / 12) < 1e-12);
});

test("handles maximum supported interest rate and tenure", () => {
  const result = calculateHomeLoanEmi({
    loanAmount: 100_000,
    annualInterestRate: 100,
    tenureYears: 50,
  });
  assert.ok(Number.isFinite(result.monthlyEmi));
  assert.equal(result.numberOfPayments, 600);
  assert.ok(result.totalPayment > result.totalInterest);
});

test("rejects zero, negative and over-limit loan amounts", () => {
  for (const loanAmount of [0, -1, 1_000_000_000_001]) {
    assert.throws(() => calculateHomeLoanEmi({ ...standardInput, loanAmount }));
  }
});

test("rejects negative and above-maximum interest rates", () => {
  for (const annualInterestRate of [-0.01, 100.01]) {
    assert.throws(() => calculateHomeLoanEmi({ ...standardInput, annualInterestRate }));
  }
});

test("rejects zero, fractional and above-maximum tenures", () => {
  for (const tenureYears of [0, 1.5, 50.1, 51]) {
    assert.throws(() => calculateHomeLoanEmi({ ...standardInput, tenureYears }));
  }
});

test("rejects NaN and infinite numeric values", () => {
  assert.throws(() => calculateHomeLoanEmi({ ...standardInput, loanAmount: Number.NaN }));
  assert.throws(() => calculateHomeLoanEmi({ ...standardInput, annualInterestRate: Number.POSITIVE_INFINITY }));
  assert.throws(() => calculateHomeLoanEmi({ ...standardInput, tenureYears: Number.NEGATIVE_INFINITY }));
});

test("rejects missing and incorrectly typed required inputs", () => {
  assert.throws(() => calculateHomeLoanEmi({ loanAmount: 100_000, annualInterestRate: 8 }));
  assert.throws(() => calculateHomeLoanEmi({ ...standardInput, loanAmount: "5000000" }));
  assert.throws(() => calculateHomeLoanEmi({ ...standardInput, tenureYears: "20" }));
});

test("keeps total repayment and interest mathematically consistent", () => {
  const result = calculateHomeLoanEmi(standardInput);
  assert.ok(Math.abs(result.totalPayment - result.monthlyEmi * result.numberOfPayments) < 1e-7);
  assert.ok(Math.abs(result.totalInterest - (result.totalPayment - standardInput.loanAmount)) < 1e-7);
});

test("higher interest rate increases EMI for the same principal and tenure", () => {
  const lowerRate = calculateHomeLoanEmi({ ...standardInput, annualInterestRate: 6 });
  const higherRate = calculateHomeLoanEmi({ ...standardInput, annualInterestRate: 10 });
  assert.ok(higherRate.monthlyEmi > lowerRate.monthlyEmi);
});

test("longer tenure lowers monthly EMI but increases total interest", () => {
  const shorter = calculateHomeLoanEmi({ ...standardInput, tenureYears: 10 });
  const longer = calculateHomeLoanEmi({ ...standardInput, tenureYears: 25 });
  assert.ok(longer.monthlyEmi < shorter.monthlyEmi);
  assert.ok(longer.totalInterest > shorter.totalInterest);
});

test("higher principal increases EMI proportionally", () => {
  const base = calculateHomeLoanEmi(standardInput);
  const doubled = calculateHomeLoanEmi({ ...standardInput, loanAmount: standardInput.loanAmount * 2 });
  assert.ok(Math.abs(doubled.monthlyEmi / base.monthlyEmi - 2) < 1e-12);
});

test("schema accepts valid inclusive boundaries", () => {
  assert.equal(homeLoanEmiInputSchema.safeParse({
    loanAmount: 1,
    annualInterestRate: 0,
    tenureYears: 1,
  }).success, true);
  assert.equal(homeLoanEmiInputSchema.safeParse({
    loanAmount: 1_000_000_000_000,
    annualInterestRate: 100,
    tenureYears: 50,
  }).success, true);
});
