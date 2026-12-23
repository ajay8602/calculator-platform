import { z } from "zod";

export const homeLoanEmiInputSchema = z.object({
  loanAmount: z.number().finite().min(1, "Loan amount must be greater than zero.").max(1_000_000_000_000, "Loan amount is above the supported limit."),
  annualInterestRate: z.number().finite().min(0, "Interest rate cannot be negative.").max(100, "Interest rate cannot exceed 100%."),
  tenureYears: z.number().finite().int().min(1, "Choose at least 1 year.").max(50, "Tenure cannot exceed 50 years."),
});

export type HomeLoanEmiInput = z.infer<typeof homeLoanEmiInputSchema>;

export type HomeLoanEmiResult = {
  monthlyEmi: number;
  totalPayment: number;
  totalInterest: number;
  numberOfPayments: number;
  monthlyInterestRate: number;
};

export function calculateHomeLoanEmi(input: HomeLoanEmiInput): HomeLoanEmiResult {
  const values = homeLoanEmiInputSchema.parse(input);
  const numberOfPayments = values.tenureYears * 12;
  const monthlyInterestRate = values.annualInterestRate / 1200;

  const monthlyEmi = monthlyInterestRate === 0
    ? values.loanAmount / numberOfPayments
    : (values.loanAmount * monthlyInterestRate) /
      -Math.expm1(-numberOfPayments * Math.log1p(monthlyInterestRate));

  const totalPayment = monthlyEmi * numberOfPayments;
  const totalInterest = totalPayment - values.loanAmount;

  if (![monthlyEmi, totalPayment, totalInterest].every(Number.isFinite)) {
    throw new RangeError("These values are too large to calculate safely.");
  }

  return {
    monthlyEmi,
    totalPayment,
    totalInterest: Math.max(0, totalInterest),
    numberOfPayments,
    monthlyInterestRate,
  };
}
