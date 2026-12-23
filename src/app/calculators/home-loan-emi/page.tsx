import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calculator, ShieldCheck } from "lucide-react";
import HomeLoanEmiForm from "./calculator-form";

export const metadata: Metadata = {
  title: "Home Loan EMI Calculator | Calcwise",
  description: "Estimate your monthly home loan EMI, total interest and total repayment with a clear formula and assumptions.",
};

export default function HomeLoanEmiPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-black/[0.06] bg-white">
        <div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight" aria-label="Calcwise home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-white"><Calculator size={19} /></span>
            <span className="text-xl">calcwise<span className="text-forest">.</span></span>
          </Link>
          <Link href="/#calculators" className="text-sm font-medium text-muted hover:text-forest">All calculators</Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
        <Link href="/#calculators" className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"><ArrowLeft size={16} /> Back to calculators</Link>
        <div className="mt-7 max-w-3xl">
          <p className="eyebrow">Finance calculator</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Home Loan EMI Calculator</h1>
          <p className="mt-4 text-base leading-7 text-muted">Estimate your monthly instalment, total interest and overall repayment. Change the inputs to compare different loan scenarios.</p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <section className="rounded-3xl border border-[#e7ece8] bg-white p-5 shadow-soft sm:p-7">
            <h2 className="text-lg font-semibold">Enter your loan details</h2>
            <p className="mt-1 text-sm text-muted">All fields are required for this estimate.</p>
            <HomeLoanEmiForm />
          </section>

          <aside className="space-y-5">
            <section className="rounded-3xl border border-forest/10 bg-mint/50 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-forest"><ShieldCheck size={17} /> How this estimate works</div>
              <p className="mt-3 text-sm leading-6 text-muted">We use the standard fixed-rate, monthly reducing-balance EMI formula. Your inputs are calculated in your browser; they are not sent to a server or stored.</p>
            </section>
            <section className="rounded-3xl border border-[#e7ece8] bg-white p-6">
              <h2 className="text-lg font-semibold">Formula used</h2>
              <div className="mt-4 rounded-xl bg-canvas p-4 text-center font-mono text-sm leading-7">
                EMI = P × r × (1 + r)ⁿ<br />
                <span className="text-muted">——————————————</span><br />
                (1 + r)ⁿ − 1
              </div>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                <li><strong className="text-ink">P</strong> — loan principal (amount borrowed)</li>
                <li><strong className="text-ink">r</strong> — monthly interest rate (annual rate ÷ 12 ÷ 100)</li>
                <li><strong className="text-ink">n</strong> — total number of monthly payments</li>
                <li>At 0% interest, EMI is principal ÷ number of payments.</li>
              </ul>
            </section>
          </aside>
        </div>

        <section className="mt-7 rounded-3xl border border-[#e7ece8] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Before you rely on the estimate</h2>
          <div className="mt-4 grid gap-4 text-sm leading-6 text-muted sm:grid-cols-2">
            <p>Assumes a constant annual interest rate and equal monthly payments over the full tenure.</p>
            <p>Excludes processing fees, insurance, taxes, legal charges, and other lender-specific costs.</p>
            <p>Actual lender EMIs may differ due to rate changes, payment dates, rounding, and lender calculation rules.</p>
            <p>This tool is an estimate to help compare scenarios, not a loan offer or financial advice.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
