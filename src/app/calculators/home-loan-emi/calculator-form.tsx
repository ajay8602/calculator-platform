"use client";

import { useMemo, useState } from "react";
import { calculateHomeLoanEmi, homeLoanEmiInputSchema } from "@/lib/home-loan-emi";

const currencies = [
  { code: "INR", label: "INR (₹)" },
  { code: "EUR", label: "EUR (€)" },
  { code: "USD", label: "USD ($)" },
];

function formatMoney(value: number, currency: string) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export default function HomeLoanEmiForm() {
  const [loanAmount, setLoanAmount] = useState("5000000");
  const [annualInterestRate, setAnnualInterestRate] = useState("8.5");
  const [tenureYears, setTenureYears] = useState("20");
  const [currency, setCurrency] = useState("INR");
  const [submitted, setSubmitted] = useState(false);

  const parsed = useMemo((): { result: ReturnType<typeof calculateHomeLoanEmi> | null; errors: Record<string, string[] | undefined> } => {
    const amount = loanAmount.trim() === "" ? NaN : Number(loanAmount);
    const rate = annualInterestRate.trim() === "" ? NaN : Number(annualInterestRate);
    const years = tenureYears.trim() === "" ? NaN : Number(tenureYears);
    const validation = homeLoanEmiInputSchema.safeParse({
      loanAmount: amount,
      annualInterestRate: rate,
      tenureYears: years,
    });

    if (!validation.success) return { result: null, errors: validation.error.flatten().fieldErrors as Record<string, string[] | undefined> };
    try {
      return { result: calculateHomeLoanEmi(validation.data), errors: {} };
    } catch {
      return { result: null, errors: { loanAmount: ["These values are too large to calculate safely."] } };
    }
  }, [loanAmount, annualInterestRate, tenureYears]);

  const result = submitted ? parsed.result : null;
  const amountError = submitted ? parsed.errors.loanAmount?.[0] : undefined;
  const rateError = submitted ? parsed.errors.annualInterestRate?.[0] : undefined;
  const tenureError = submitted ? parsed.errors.tenureYears?.[0] : undefined;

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
          <label htmlFor="loanAmount" className="block text-sm font-semibold">Loan amount</label>
          <p className="mt-1 text-xs text-muted">Enter the amount you plan to borrow, after any down payment.</p>
          <div className="mt-2 flex gap-2">
            <select aria-label="Currency" value={currency} onChange={(event) => setCurrency(event.target.value)} className="w-[116px] rounded-xl border border-[#dfe7e1] bg-white px-3 text-sm outline-none focus:border-forest">
              {currencies.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
            </select>
            <input id="loanAmount" name="loanAmount" type="number" inputMode="decimal" min="1" max="1000000000000" step="any" required value={loanAmount} onChange={(event) => setLoanAmount(event.target.value)} aria-invalid={Boolean(amountError)} aria-describedby={amountError ? "loanAmount-error" : "loanAmount-help"} className={fieldClass(Boolean(amountError))} />
          </div>
          {amountError ? <p id="loanAmount-error" className="mt-1 text-xs text-red-700" role="alert">{amountError}</p> : <p id="loanAmount-help" className="mt-1 text-xs text-muted">Maximum supported amount: 1 trillion in the selected currency.</p>}
        </div>

        <div>
          <label htmlFor="annualInterestRate" className="block text-sm font-semibold">Annual interest rate (%)</label>
          <input id="annualInterestRate" name="annualInterestRate" type="number" inputMode="decimal" min="0" max="100" step="0.01" required value={annualInterestRate} onChange={(event) => setAnnualInterestRate(event.target.value)} aria-invalid={Boolean(rateError)} aria-describedby={rateError ? "rate-error" : undefined} className={fieldClass(Boolean(rateError))} />
          {rateError && <p id="rate-error" className="mt-1 text-xs text-red-700" role="alert">{rateError}</p>}
        </div>

        <div>
          <label htmlFor="tenureYears" className="block text-sm font-semibold">Loan tenure (years)</label>
          <input id="tenureYears" name="tenureYears" type="number" inputMode="numeric" min="1" max="50" step="1" required value={tenureYears} onChange={(event) => setTenureYears(event.target.value)} aria-invalid={Boolean(tenureError)} aria-describedby={tenureError ? "tenure-error" : undefined} className={fieldClass(Boolean(tenureError))} />
          {tenureError && <p id="tenure-error" className="mt-1 text-xs text-red-700" role="alert">{tenureError}</p>}
        </div>

        <button type="submit" className="w-full rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#10583f]">Calculate EMI</button>
      </form>

      {result ? (
        <section className="mt-7 rounded-2xl border border-forest/15 bg-[#f3faf5] p-5" aria-live="polite" aria-label="EMI calculation result">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">Estimated monthly EMI</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{formatMoney(result.monthlyEmi, currency)}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white p-3"><p className="text-xs text-muted">Total interest</p><p className="mt-1 text-base font-semibold">{formatMoney(result.totalInterest, currency)}</p></div>
            <div className="rounded-xl bg-white p-3"><p className="text-xs text-muted">Total repayment</p><p className="mt-1 text-base font-semibold">{formatMoney(result.totalPayment, currency)}</p></div>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted">Based on {result.numberOfPayments} monthly payments. Figures are rounded for display; calculations use full precision.</p>
        </section>
      ) : submitted ? (
        <p className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">Please correct the highlighted fields to calculate your EMI.</p>
      ) : (
        <p className="mt-4 text-xs text-muted">A sample loan is pre-filled. Edit the values and select Calculate EMI to see your estimate.</p>
      )}
    </>
  );
}
