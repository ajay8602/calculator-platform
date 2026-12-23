import { z } from "zod";

export const percentageDiscountInputSchema = z.object({
  originalPrice: z.number().finite().positive("Enter a price greater than zero.").max(1_000_000_000_000, "Price is above the supported limit."),
  discountPercent: z.number().finite().min(0, "Discount cannot be negative.").max(100, "Discount cannot exceed 100%."),
});

export type PercentageDiscountInput = z.infer<typeof percentageDiscountInputSchema>;

export type PercentageDiscountResult = {
  originalPrice: number;
  discountPercent: number;
  discountAmount: number;
  finalPrice: number;
};

export function calculatePercentageDiscount(input: PercentageDiscountInput): PercentageDiscountResult {
  const values = percentageDiscountInputSchema.parse(input);
  const discountAmount = values.originalPrice * (values.discountPercent / 100);
  const finalPrice = values.originalPrice - discountAmount;

  if (![discountAmount, finalPrice].every(Number.isFinite)) {
    throw new RangeError("These values are too large to calculate safely.");
  }

  return {
    originalPrice: values.originalPrice,
    discountPercent: values.discountPercent,
    discountAmount,
    finalPrice,
  };
}
