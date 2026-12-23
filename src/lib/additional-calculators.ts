import { z } from "zod";

// Shared bounds keep every public calculator input finite and predictable.
const positiveMoney = z.number().finite().positive().max(1_000_000_000_000);
const nonNegativeMoney = z.number().finite().min(0).max(1_000_000_000_000);
const percentage = z.number().finite().min(0).max(100);

function assertFinite(values: number[], message = "The supplied values are outside the supported calculation range."): void {
  if (!values.every(Number.isFinite)) throw new RangeError(message);
}

// Loan affordability: maximum payment budget -> supported principal.
export const loanAffordabilitySchema = z.object({
  monthlyIncome: positiveMoney,
  monthlyExpenses: nonNegativeMoney,
  existingMonthlyDebt: nonNegativeMoney,
  debtToIncomePercent: z.number().finite().min(1).max(100).default(40),
  annualInterestRate: percentage,
  tenureYears: z.number().int().min(1).max(50),
});
export type LoanAffordabilityInput = z.input<typeof loanAffordabilitySchema>;
export function calculateLoanAffordability(input: LoanAffordabilityInput) {
  const v = loanAffordabilitySchema.parse(input);
  const debtRatioCap = v.monthlyIncome * v.debtToIncomePercent / 100 - v.existingMonthlyDebt;
  const cashFlowCap = v.monthlyIncome - v.monthlyExpenses - v.existingMonthlyDebt;
  const paymentCap = Math.max(0, Math.min(debtRatioCap, cashFlowCap));
  const rate = v.annualInterestRate / 1200;
  const n = v.tenureYears * 12;
  const maxLoan = rate === 0 ? paymentCap * n : paymentCap * (1 - Math.pow(1 + rate, -n)) / rate;
  assertFinite([paymentCap, maxLoan]);
  return { maxMonthlyPayment: paymentCap, estimatedMaxLoan: maxLoan, debtToIncomePercent: v.debtToIncomePercent, numberOfPayments: n };
}

// Savings goal: solve the required monthly deposit, with optional interest.
export const savingsGoalSchema = z.object({
  targetAmount: positiveMoney,
  currentSavings: nonNegativeMoney.default(0),
  months: z.number().int().min(1).max(1200),
  annualInterestRate: percentage.default(0),
});
export type SavingsGoalInput = z.input<typeof savingsGoalSchema>;
export function calculateSavingsGoal(input: SavingsGoalInput) {
  const v = savingsGoalSchema.parse(input);
  const r = v.annualInterestRate / 1200;
  const growth = Math.pow(1 + r, v.months);
  const futureCurrent = v.currentSavings * growth;
  const remaining = Math.max(0, v.targetAmount - futureCurrent);
  const annuityFactor = r === 0 ? v.months : (growth - 1) / r;
  const monthlySavingRequired = remaining === 0 ? 0 : remaining / annuityFactor;
  assertFinite([futureCurrent, remaining, monthlySavingRequired]);
  return { targetAmount: v.targetAmount, projectedCurrentSavings: futureCurrent, monthlySavingRequired, totalDepositsRequired: monthlySavingRequired * v.months };
}

// Compound interest with optional regular end-of-month contributions.
export const compoundInterestSchema = z.object({
  principal: nonNegativeMoney,
  annualInterestRate: percentage,
  years: z.number().finite().positive().max(100),
  compoundsPerYear: z.number().int().min(1).max(365),
  monthlyContribution: nonNegativeMoney.default(0),
});
export type CompoundInterestInput = z.input<typeof compoundInterestSchema>;
export function calculateCompoundInterest(input: CompoundInterestInput) {
  const v = compoundInterestSchema.parse(input);
  const periods = v.years * v.compoundsPerYear;
  const rate = v.annualInterestRate / 100 / v.compoundsPerYear;
  const futurePrincipal = v.principal * Math.pow(1 + rate, periods);
  // Monthly contributions are deposited at month-end and grow at an equivalent monthly rate.
  const monthlyRate = Math.pow(1 + rate, v.compoundsPerYear / 12) - 1;
  const months = v.years * 12;
  const contributionGrowth = monthlyRate === 0 ? months : (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
  const futureContributions = v.monthlyContribution * contributionGrowth;
  const futureValue = futurePrincipal + futureContributions;
  const invested = v.principal + v.monthlyContribution * months;
  assertFinite([futurePrincipal, futureContributions, futureValue, invested]);
  return { futureValue, investedAmount: invested, interestEarned: futureValue - invested, futurePrincipal, futureContributions };
}

// BMI uses canonical metric inputs; UI may convert imperial units before calling.
export const bmiSchema = z.object({
  weightKg: z.number().finite().min(1).max(500),
  heightCm: z.number().finite().min(30).max(300),
});
export type BmiInput = z.infer<typeof bmiSchema>;
export function calculateBmi(input: BmiInput) {
  const v = bmiSchema.parse(input);
  const heightM = v.heightCm / 100;
  const bmi = v.weightKg / (heightM * heightM);
  assertFinite([bmi]);
  const category = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obesity";
  return { bmi, category };
}

// Marks percentage: total must be positive; obtained marks cannot exceed total.
export const gradePercentageSchema = z.object({
  obtainedMarks: z.number().finite().min(0).max(1_000_000_000),
  totalMarks: z.number().finite().positive().max(1_000_000_000),
});
export type GradePercentageInput = z.infer<typeof gradePercentageSchema>;
export function calculateGradePercentage(input: GradePercentageInput) {
  const v = gradePercentageSchema.parse(input);
  if (v.obtainedMarks > v.totalMarks) throw new RangeError("Obtained marks cannot exceed total marks.");
  return { percentage: v.obtainedMarks / v.totalMarks * 100, obtainedMarks: v.obtainedMarks, totalMarks: v.totalMarks };
}

// IPv4 CIDR: strict parsing, network/broadcast, usable hosts.
export const cidrSchema = z.object({ cidr: z.string().min(9).max(18) });
export type CidrInput = z.infer<typeof cidrSchema>;
function ipv4ToNumber(address: string): number {
  const octets = address.split(".");
  if (octets.length !== 4 || octets.some((part) => !/^\d{1,3}$/.test(part) || Number(part) > 255 || (part.length > 1 && part.startsWith("0")))) {
    throw new RangeError("Enter a valid IPv4 address.");
  }
  return octets.reduce((acc, part) => ((acc * 256) + Number(part)) >>> 0, 0) >>> 0;
}
function numberToIpv4(value: number): string {
  return [24, 16, 8, 0].map((shift) => (value >>> shift) & 255).join(".");
}
export function calculateCidr(input: CidrInput) {
  const { cidr } = cidrSchema.parse(input);
  const parts = cidr.split("/");
  if (parts.length !== 2 || !/^\d{1,2}$/.test(parts[1])) throw new RangeError("Use IPv4 CIDR notation, for example 192.168.1.0/24.");
  const ip = ipv4ToNumber(parts[0]);
  const prefix = Number(parts[1]);
  if (prefix < 0 || prefix > 32) throw new RangeError("CIDR prefix must be between /0 and /32.");
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const totalAddresses = 2 ** (32 - prefix);
  const usableHosts = prefix >= 31 ? totalAddresses : Math.max(0, totalAddresses - 2);
  return {
    networkAddress: numberToIpv4(network),
    broadcastAddress: numberToIpv4(broadcast),
    subnetMask: numberToIpv4(mask),
    firstAddress: numberToIpv4(prefix >= 31 ? network : network + 1),
    lastAddress: numberToIpv4(prefix >= 31 ? broadcast : broadcast - 1),
    prefixLength: prefix,
    totalAddresses,
    usableHosts,
  };
}

// Fuel: distance in km, efficiency in km/litre, price per litre.
export const fuelTripSchema = z.object({
  distanceKm: positiveMoney,
  efficiencyKmPerLitre: z.number().finite().positive().max(1000),
  fuelPricePerLitre: positiveMoney,
  roundTrip: z.boolean().default(false),
  passengers: z.number().int().min(1).max(100).default(1),
});
export type FuelTripInput = z.input<typeof fuelTripSchema>;
export function calculateFuelTrip(input: FuelTripInput) {
  const v = fuelTripSchema.parse(input);
  const distance = v.distanceKm * (v.roundTrip ? 2 : 1);
  const fuelNeededLitres = distance / v.efficiencyKmPerLitre;
  const totalFuelCost = fuelNeededLitres * v.fuelPricePerLitre;
  assertFinite([distance, fuelNeededLitres, totalFuelCost]);
  return { totalDistanceKm: distance, fuelNeededLitres, totalFuelCost, costPerPassenger: totalFuelCost / v.passengers };
}

// Profit margin: cost + selling price -> profit and margin; optional target margin -> selling price.
export const profitMarginSchema = z.object({
  costPrice: positiveMoney,
  sellingPrice: positiveMoney.optional(),
  targetMarginPercent: percentage.optional(),
}).refine((v) => (v.sellingPrice !== undefined) !== (v.targetMarginPercent !== undefined), {
  message: "Provide either sellingPrice or targetMarginPercent, but not both.",
});
export type ProfitMarginInput = z.infer<typeof profitMarginSchema>;
export function calculateProfitMargin(input: ProfitMarginInput) {
  const v = profitMarginSchema.parse(input);
  const sellingPrice = v.targetMarginPercent === undefined
    ? v.sellingPrice!
    : v.costPrice / (1 - v.targetMarginPercent / 100);
  if (!Number.isFinite(sellingPrice)) throw new RangeError("A 100% target margin cannot produce a finite selling price.");
  const profit = sellingPrice - v.costPrice;
  const marginPercent = sellingPrice === 0 ? 0 : profit / sellingPrice * 100;
  const markupPercent = profit / v.costPrice * 100;
  assertFinite([profit, marginPercent, markupPercent]);
  return { costPrice: v.costPrice, sellingPrice, profit, marginPercent, markupPercent, isLoss: profit < 0 };
}
