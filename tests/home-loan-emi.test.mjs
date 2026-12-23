import test from "node:test";
import assert from "node:assert/strict";
import { calculateHomeLoanEmi } from "../src/lib/home-loan-emi.ts";

test("calculates a standard home loan EMI", () => {
  const result = calculateHomeLoanEmi({
    loanAmount: 5_000_000,
    annualInterestRate: 8.5,
    tenureYears: 20,
  });
  assert.ok(Math.abs(result.monthlyEmi - 43_391.16) < 1);
  assert.equal(result.numberOfPayments, 240);
  assert.ok(result.totalPayment > 5_000_000);
  assert.ok(result.totalInterest > 0);
});

test("handles a zero-interest loan", () => {
  const result = calculateHomeLoanEmi({
    loanAmount: 120_000,
    annualInterestRate: 0,
    tenureYears: 10,
  });
  assert.equal(result.monthlyEmi, 1_000);
  assert.equal(result.totalPayment, 120_000);
  assert.equal(result.totalInterest, 0);
});

test("rejects negative loan amounts", () => {
  assert.throws(() => calculateHomeLoanEmi({
    loanAmount: -100,
    annualInterestRate: 8,
    tenureYears: 10,
  }));
});

test("rejects rates above the supported range", () => {
  assert.throws(() => calculateHomeLoanEmi({
    loanAmount: 100_000,
    annualInterestRate: 101,
    tenureYears: 10,
  }));
});

test("rejects fractional or out-of-range tenure", () => {
  assert.throws(() => calculateHomeLoanEmi({
    loanAmount: 100_000,
    annualInterestRate: 8,
    tenureYears: 10.5,
  }));
  assert.throws(() => calculateHomeLoanEmi({
    loanAmount: 100_000,
    annualInterestRate: 8,
    tenureYears: 51,
  }));
});

test("rejects non-finite inputs", () => {
  assert.throws(() => calculateHomeLoanEmi({
    loanAmount: Number.POSITIVE_INFINITY,
    annualInterestRate: 8,
    tenureYears: 10,
  }));
});
