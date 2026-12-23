import test from "node:test";
import assert from "node:assert/strict";
import { calculatePercentageDiscount, percentageDiscountInputSchema } from "../src/lib/percentage-discount.ts";

test("calculates 15% off €200 as €30 saved and €170 final price", () => {
  const result = calculatePercentageDiscount({ originalPrice: 200, discountPercent: 15 });
  assert.equal(result.discountAmount, 30);
  assert.equal(result.finalPrice, 170);
});

test("supports a zero percent discount", () => {
  const result = calculatePercentageDiscount({ originalPrice: 200, discountPercent: 0 });
  assert.equal(result.discountAmount, 0);
  assert.equal(result.finalPrice, 200);
});

test("supports a 100 percent discount", () => {
  const result = calculatePercentageDiscount({ originalPrice: 200, discountPercent: 100 });
  assert.equal(result.discountAmount, 200);
  assert.equal(result.finalPrice, 0);
});

test("supports fractional prices and discount rates", () => {
  const result = calculatePercentageDiscount({ originalPrice: 99.99, discountPercent: 12.5 });
  assert.ok(Math.abs(result.discountAmount - 12.49875) < 1e-10);
  assert.ok(Math.abs(result.finalPrice - 87.49125) < 1e-10);
});

test("rejects zero, negative and over-limit prices", () => {
  for (const originalPrice of [0, -1, 1_000_000_000_001]) {
    assert.throws(() => calculatePercentageDiscount({ originalPrice, discountPercent: 10 }));
  }
});

test("rejects discount percentages outside 0 to 100", () => {
  for (const discountPercent of [-0.01, 100.01]) {
    assert.throws(() => calculatePercentageDiscount({ originalPrice: 200, discountPercent }));
  }
});

test("rejects NaN, infinity, missing and incorrectly typed values", () => {
  assert.throws(() => calculatePercentageDiscount({ originalPrice: Number.NaN, discountPercent: 10 }));
  assert.throws(() => calculatePercentageDiscount({ originalPrice: Number.POSITIVE_INFINITY, discountPercent: 10 }));
  assert.throws(() => calculatePercentageDiscount({ originalPrice: 200, discountPercent: "15" }));
  assert.throws(() => calculatePercentageDiscount({ originalPrice: 200 }));
});

test("schema accepts inclusive discount boundaries", () => {
  assert.equal(percentageDiscountInputSchema.safeParse({ originalPrice: 1, discountPercent: 0 }).success, true);
  assert.equal(percentageDiscountInputSchema.safeParse({ originalPrice: 1_000_000_000_000, discountPercent: 100 }).success, true);
});
