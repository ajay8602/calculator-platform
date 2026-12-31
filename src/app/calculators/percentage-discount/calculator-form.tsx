"use client";

import { useEffect, useMemo, useState } from "react";
import { calculatePercentageDiscount, percentageDiscountInputSchema } from "@/lib/percentage-discount";

const currencies = [
  { code: "EUR", label: "EUR (€)" },
  { code: "INR", label: "INR (₹)" },
  { code: "USD", label: "USD ($)" },
  { code: "GBP", label: "GBP (£)" },
];

function formatMoney(value: number, currency: string) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function PercentageDiscountForm() {
  const [originalPrice, setOriginalPrice] = useState("200");
  const [discountPercent, setDiscountPercent] = useState("15");
  const [currency, setCurrency] = useState("EUR");
  const [submitted, setSubmitted] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const price = params.get("price");
    const discount = params.get("discount");
    const currencyParam = params.get("currency");
    if (price !== null) setOriginalPrice(price);
    if (discount !== null) setDiscountPercent(discount);
    if (currencyParam && currencies.some((item) => item.code === currencyParam)) setCurrency(currencyParam);
    if (price !== null || discount !== null) setSubmitted(true);
  }, []);

  const parsed = useMemo<{
    result: ReturnType<typeof calculatePercentageDiscount> | null;
    errors: Record<string, string[] | undefined>;
  }>(() => {
    const price = originalPrice.trim() === "" ? NaN : Number(originalPrice);
    const discount = discountPercent.trim() === "" ? NaN : Number(discountPercent);
    const validation = percentageDiscountInputSchema.safeParse({
      originalPrice: price,
      discountPercent: discount,
    });
    if (!validation.success) {
      return { result: null, errors: validation.error.flatten().fieldErrors as Record<string, string[] | undefined> };
    }
    try {
      return { result: calculatePercentageDiscount(validation.data), errors: {} };
    } catch {
      return { result: null, errors: { originalPrice: ["These values are too large to calculate safely."] } };
    }
  }, [originalPrice, discountPercent]);

  const result = submitted ? parsed.result : null;
  const priceError = submitted ? parsed.errors.originalPrice?.[0] : undefined;
  const discountError = submitted ? parsed.errors.discountPercent?.[0] : undefined;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function fieldClass(hasError: boolean) {
    return `mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10 ${hasError ? "border-red-500" : "border-[#dfe7e1]"}`;
  }

  return (
    <>
      <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="originalPrice" className="block text-sm font-semibold">Original price</label>
          <div className="mt-2 flex gap-2">
            <select aria-label="Currency" value={currency} onChange={(event) => setCurrency(event.target.value)} className="w-[116px] rounded-xl border border-[#dfe7e1] bg-white px-3 text-sm outline-none focus:border-forest">
              {currencies.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
            </select>
            <input id="originalPrice" name="originalPrice" type="number" inputMode="decimal" min="0.01" max="1000000000000" step="any" required value={originalPrice} onChange={(event) => setOriginalPrice(event.target.value)} aria-invalid={Boolean(priceError)} aria-describedby={priceError ? "price-error" : undefined} className={fieldClass(Boolean(priceError))} />
          </div>
          {priceError && <p id="price-error" className="mt-1 text-xs text-red-700" role="alert">{priceError}</p>}
        </div>

        <div>
          <label htmlFor="discountPercent" className="block text-sm font-semibold">Discount (%)</label>
          <input id="discountPercent" name="discountPercent" type="number" inputMode="decimal" min="0" max="100" step="any" required value={discountPercent} onChange={(event) => setDiscountPercent(event.target.value)} aria-invalid={Boolean(discountError)} aria-describedby={discountError ? "discount-error" : undefined} className={fieldClass(Boolean(discountError))} />
          {discountError && <p id="discount-error" className="mt-1 text-xs text-red-700" role="alert">{discountError}</p>}
        </div>

        <button type="submit" className="w-full rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#10583f]">Calculate discount</button>
      </form>

      {result ? (
        <section className="mt-7 rounded-2xl border border-forest/15 bg-[#f3faf5] p-5" aria-live="polite" aria-label="Discount calculation result">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">Price after discount</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{formatMoney(result.finalPrice, currency)}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white p-3"><p className="text-xs text-muted">Original price</p><p className="mt-1 text-base font-semibold">{formatMoney(result.originalPrice, currency)}</p></div>
            <div className="rounded-xl bg-white p-3"><p className="text-xs text-muted">You save ({result.discountPercent}%)</p><p className="mt-1 text-base font-semibold text-forest">{formatMoney(result.discountAmount, currency)}</p></div>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted">The discount is calculated on the original price before any taxes or additional charges.</p>
        </section>
      ) : submitted ? (
        <p className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">Please correct the highlighted fields to calculate the discount.</p>
      ) : (
        <p className="mt-4 text-xs text-muted">Enter an original price and discount percentage to see the final price.</p>
      )}
    </>
  );
}
