import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateLoanAffordability, loanAffordabilitySchema,
  calculateSavingsGoal, savingsGoalSchema,
  calculateCompoundInterest, compoundInterestSchema,
  calculateBmi, bmiSchema,
  calculateGradePercentage, gradePercentageSchema,
  calculateCidr, cidrSchema,
  calculateFuelTrip, fuelTripSchema,
  calculateProfitMargin, profitMarginSchema,
} from "../src/lib/additional-calculators.ts";

test("loan affordability: zero-rate and maximum boundaries", () => {
  const zero = calculateLoanAffordability({ monthlyIncome: 5000, monthlyExpenses: 0, existingMonthlyDebt: 0, debtToIncomePercent: 40, annualInterestRate: 0, tenureYears: 1 });
  assert.equal(zero.maxMonthlyPayment, 2000);
  assert.equal(zero.estimatedMaxLoan, 24000);
  const max = calculateLoanAffordability({ monthlyIncome: 1_000_000_000_000, monthlyExpenses: 0, existingMonthlyDebt: 0, debtToIncomePercent: 100, annualInterestRate: 100, tenureYears: 50 });
  assert.ok(Number.isFinite(max.estimatedMaxLoan));
  assert.equal(max.numberOfPayments, 600);
});
test("loan affordability: existing debt reduces capacity and invalid bounds reject", () => {
  const lowDebt = calculateLoanAffordability({ monthlyIncome: 5000, monthlyExpenses: 0, existingMonthlyDebt: 500, debtToIncomePercent: 40, annualInterestRate: 5, tenureYears: 20 });
  const highDebt = calculateLoanAffordability({ monthlyIncome: 5000, monthlyExpenses: 0, existingMonthlyDebt: 1500, debtToIncomePercent: 40, annualInterestRate: 5, tenureYears: 20 });
  assert.ok(lowDebt.estimatedMaxLoan > highDebt.estimatedMaxLoan);
  const highExpenses = calculateLoanAffordability({ monthlyIncome: 5000, monthlyExpenses: 3000, existingMonthlyDebt: 0, debtToIncomePercent: 40, annualInterestRate: 5, tenureYears: 20 });
  assert.ok(highExpenses.estimatedMaxLoan > highDebt.estimatedMaxLoan);
  assert.throws(() => calculateLoanAffordability({ monthlyIncome: -1, existingMonthlyDebt: 0, annualInterestRate: 5, tenureYears: 20 }));
  assert.throws(() => calculateLoanAffordability({ monthlyIncome: 5000, existingMonthlyDebt: 6000, annualInterestRate: 5, tenureYears: 20, debtToIncomePercent: 40 }));
});
test("savings goal: zero interest, existing target met and maximum horizon", () => {
  const zero = calculateSavingsGoal({ targetAmount: 1200, currentSavings: 0, months: 12, annualInterestRate: 0 });
  assert.equal(zero.monthlySavingRequired, 100);
  const met = calculateSavingsGoal({ targetAmount: 1000, currentSavings: 1500, months: 12, annualInterestRate: 0 });
  assert.equal(met.monthlySavingRequired, 0);
  const max = calculateSavingsGoal({ targetAmount: 1_000_000_000_000, currentSavings: 0, months: 1200, annualInterestRate: 100 });
  assert.ok(Number.isFinite(max.monthlySavingRequired));
});
test("savings goal: rejects invalid target, months and rate", () => {
  assert.throws(() => calculateSavingsGoal({ targetAmount: 0, months: 12 }));
  assert.throws(() => calculateSavingsGoal({ targetAmount: 1000, months: 0 }));
  assert.throws(() => calculateSavingsGoal({ targetAmount: 1000, months: 12, annualInterestRate: 101 }));
});
test("compound interest: zero rate, max rate/horizon/frequency and invariant", () => {
  const zero = calculateCompoundInterest({ principal: 1000, annualInterestRate: 0, years: 10, compoundsPerYear: 12, monthlyContribution: 100 });
  assert.equal(zero.futureValue, 13000);
  const max = calculateCompoundInterest({ principal: 1_000_000_000_000, annualInterestRate: 100, years: 100, compoundsPerYear: 365, monthlyContribution: 1_000_000_000_000 });
  assert.ok(Number.isFinite(max.futureValue));
  const ordinary = calculateCompoundInterest({ principal: 1000, annualInterestRate: 5, years: 10, compoundsPerYear: 12 });
  assert.ok(ordinary.futureValue > ordinary.investedAmount);
  assert.ok(Math.abs(ordinary.interestEarned - (ordinary.futureValue - ordinary.investedAmount)) < 1e-8);
});
test("compound interest: invalid compounding frequency and input limits reject", () => {
  assert.throws(() => calculateCompoundInterest({ principal: -1, annualInterestRate: 5, years: 10, compoundsPerYear: 12 }));
  assert.throws(() => calculateCompoundInterest({ principal: 100, annualInterestRate: 5, years: 10, compoundsPerYear: 0 }));
  assert.throws(() => calculateCompoundInterest({ principal: 100, annualInterestRate: 101, years: 10, compoundsPerYear: 12 }));
});
test("BMI: common, boundary and maximum supported values", () => {
  const normal = calculateBmi({ weightKg: 77, heightCm: 175 });
  assert.ok(Math.abs(normal.bmi - 25.142857142857) < 1e-9);
  assert.equal(calculateBmi({ weightKg: 50, heightCm: 200 }).category, "Underweight");
  assert.equal(calculateBmi({ weightKg: 96, heightCm: 200 }).category, "Normal weight");
  assert.ok(Number.isFinite(calculateBmi({ weightKg: 500, heightCm: 30 }).bmi));
});
test("BMI: invalid height and weight reject", () => {
  assert.throws(() => calculateBmi({ weightKg: 0, heightCm: 170 }));
  assert.throws(() => calculateBmi({ weightKg: 70, heightCm: 0 }));
  assert.throws(() => calculateBmi({ weightKg: 501, heightCm: 170 }));
});
test("grade percentage: zero, full marks and maximum marks", () => {
  assert.equal(calculateGradePercentage({ obtainedMarks: 0, totalMarks: 100 }).percentage, 0);
  assert.equal(calculateGradePercentage({ obtainedMarks: 100, totalMarks: 100 }).percentage, 100);
  assert.equal(calculateGradePercentage({ obtainedMarks: 1_000_000_000, totalMarks: 1_000_000_000 }).percentage, 100);
  assert.equal(calculateGradePercentage({ obtainedMarks: 450, totalMarks: 500 }).percentage, 90);
});
test("grade percentage: rejects negative, zero denominator and marks over total", () => {
  assert.throws(() => calculateGradePercentage({ obtainedMarks: -1, totalMarks: 100 }));
  assert.throws(() => calculateGradePercentage({ obtainedMarks: 1, totalMarks: 0 }));
  assert.throws(() => calculateGradePercentage({ obtainedMarks: 101, totalMarks: 100 }));
});
test("CIDR: /24, /31, /32 and /0 edge cases", () => {
  const net24 = calculateCidr({ cidr: "192.168.1.10/24" });
  assert.equal(net24.networkAddress, "192.168.1.0");
  assert.equal(net24.broadcastAddress, "192.168.1.255");
  assert.equal(net24.usableHosts, 254);
  assert.equal(calculateCidr({ cidr: "10.0.0.0/31" }).usableHosts, 2);
  assert.equal(calculateCidr({ cidr: "10.0.0.1/32" }).totalAddresses, 1);
  assert.equal(calculateCidr({ cidr: "0.0.0.0/0" }).totalAddresses, 4294967296);
});
test("CIDR: rejects malformed IPs, octets and prefixes", () => {
  for (const cidr of ["999.1.1.1/24", "192.168.1/24", "192.168.1.1/33", "192.168.1.1/-1", "abc/24", "192.168.001.1/24"]) {
    assert.throws(() => calculateCidr({ cidr }));
  }
});
test("fuel trip: one-way, round-trip and passenger split", () => {
  const oneWay = calculateFuelTrip({ distanceKm: 500, efficiencyKmPerLitre: 10, fuelPricePerLitre: 2 });
  assert.equal(oneWay.fuelNeededLitres, 50);
  assert.equal(oneWay.totalFuelCost, 100);
  const round = calculateFuelTrip({ distanceKm: 500, efficiencyKmPerLitre: 10, fuelPricePerLitre: 2, roundTrip: true, passengers: 4 });
  assert.equal(round.totalDistanceKm, 1000);
  assert.equal(round.costPerPassenger, 50);
});
test("fuel trip: max boundaries and invalid inputs", () => {
  const max = calculateFuelTrip({ distanceKm: 1_000_000_000_000, efficiencyKmPerLitre: 1000, fuelPricePerLitre: 1_000_000_000_000, passengers: 100 });
  assert.ok(Number.isFinite(max.totalFuelCost));
  assert.throws(() => calculateFuelTrip({ distanceKm: 0, efficiencyKmPerLitre: 10, fuelPricePerLitre: 2 }));
  assert.throws(() => calculateFuelTrip({ distanceKm: 100, efficiencyKmPerLitre: 0, fuelPricePerLitre: 2 }));
  assert.throws(() => calculateFuelTrip({ distanceKm: 100, efficiencyKmPerLitre: 10, fuelPricePerLitre: -1 }));
});
test("profit margin: margin, markup, loss and target price", () => {
  const profit = calculateProfitMargin({ costPrice: 500, sellingPrice: 750 });
  assert.equal(profit.profit, 250);
  assert.ok(Math.abs(profit.marginPercent - (100 / 3)) < 1e-12);
  assert.equal(profit.markupPercent, 50);
  assert.equal(calculateProfitMargin({ costPrice: 100, sellingPrice: 80 }).isLoss, true);
  const target = calculateProfitMargin({ costPrice: 100, targetMarginPercent: 25 });
  assert.equal(target.sellingPrice, 100 / 0.75);
});
test("profit margin: rejects invalid prices and impossible 100% target margin", () => {
  assert.throws(() => calculateProfitMargin({ costPrice: 0, sellingPrice: 10 }));
  assert.throws(() => calculateProfitMargin({ costPrice: 100, targetMarginPercent: 100 }));
  assert.throws(() => calculateProfitMargin({ costPrice: 100, sellingPrice: 120, targetMarginPercent: 20 }));
});
test("schemas expose explicit max/min constraints for the supported domain", () => {
  assert.equal(loanAffordabilitySchema.safeParse({ monthlyIncome: 1, monthlyExpenses: 0, existingMonthlyDebt: 0, annualInterestRate: 0, tenureYears: 1 }).success, true);
  assert.equal(savingsGoalSchema.safeParse({ targetAmount: 1, months: 1 }).success, true);
  assert.equal(compoundInterestSchema.safeParse({ principal: 0, annualInterestRate: 0, years: 0.1, compoundsPerYear: 1 }).success, true);
  assert.equal(bmiSchema.safeParse({ weightKg: 1, heightCm: 30 }).success, true);
  assert.equal(gradePercentageSchema.safeParse({ obtainedMarks: 0, totalMarks: 1 }).success, true);
  assert.equal(cidrSchema.safeParse({ cidr: "0.0.0.0/0" }).success, true);
  assert.equal(fuelTripSchema.safeParse({ distanceKm: 1, efficiencyKmPerLitre: 1, fuelPricePerLitre: 1 }).success, true);
  assert.equal(profitMarginSchema.safeParse({ costPrice: 1, sellingPrice: 1 }).success, true);
});
