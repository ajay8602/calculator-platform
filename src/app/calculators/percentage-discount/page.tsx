import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calculator, ShieldCheck } from "lucide-react";
import PercentageDiscountForm from "./calculator-form";

export const metadata: Metadata = {
  title: "Percentage & Discount Calculator | Calcwise",
  description: "Calculate percentage discounts, savings and final prices in EUR, INR, USD or GBP.",
};

export default function PercentageDiscountPage() {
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
          <p className="eyebrow">Math & everyday calculator</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Percentage & Discount Calculator</h1>
          <p className="mt-4 text-base leading-7 text-muted">Find out how much you save and what you will pay after a percentage discount.</p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <section className="rounded-3xl border border-[#e7ece8] bg-white p-5 shadow-soft sm:p-7">
            <h2 className="text-lg font-semibold">Enter the price and discount</h2>
            <p className="mt-1 text-sm text-muted">Change the sample values or use the values from your question.</p>
            <PercentageDiscountForm />
          </section>

          <aside className="space-y-5">
            <section className="rounded-3xl border border-forest/10 bg-mint/50 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-forest"><ShieldCheck size={17} /> Private, instant calculation</div>
              <p className="mt-3 text-sm leading-6 text-muted">The calculation runs in your browser. The values you enter are not sent to a server or stored.</p>
            </section>
            <section className="rounded-3xl border border-[#e7ece8] bg-white p-6">
              <h2 className="text-lg font-semibold">Formula used</h2>
              <div className="mt-4 rounded-xl bg-canvas p-4 text-center font-mono text-sm leading-7">
                Savings = Price × Discount ÷ 100<br />
                Final price = Price − Savings
              </div>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                <li><strong className="text-ink">Price</strong> — original price before discount</li>
                <li><strong className="text-ink">Discount</strong> — percentage reduction offered</li>
                <li><strong className="text-ink">Savings</strong> — amount deducted from the original price</li>
              </ul>
            </section>
          </aside>
        </div>

        <section className="mt-7 rounded-3xl border border-[#e7ece8] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Example: 15% off €200</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-canvas p-4"><p className="text-xs text-muted">Original price</p><p className="mt-1 text-xl font-semibold">€200.00</p></div>
            <div className="rounded-xl bg-canvas p-4"><p className="text-xs text-muted">You save</p><p className="mt-1 text-xl font-semibold text-forest">€30.00</p></div>
            <div className="rounded-xl bg-mint p-4"><p className="text-xs text-muted">Final price</p><p className="mt-1 text-xl font-semibold">€170.00</p></div>
          </div>
        </section>

        <p className="mt-6 text-xs leading-5 text-muted">This calculator applies a single percentage discount. It does not automatically include VAT, shipping, coupons, or other additional charges.</p>
      </div>
    </main>
  );
}
