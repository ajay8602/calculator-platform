import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calculator } from "lucide-react";
import CalculatorWorkbench from "./calculator-workbench";

type RouteParams = Promise<{ calculatorId: string }>;

const titles: Record<string, string> = {
  "loan-affordability": "Loan Affordability",
  "savings-goal": "Savings Goal",
  "compound-interest": "Compound Interest",
  bmi: "BMI",
  "grade-percentage": "Grade & Marks Percentage",
  "cidr-subnet": "CIDR & Subnet",
  "fuel-trip-cost": "Fuel & Trip Cost",
  "profit-margin": "Profit Margin",
};

export function generateStaticParams() {
  return Object.keys(titles).map((calculatorId) => ({ calculatorId }));
}

export async function generateMetadata({ params }: { params: RouteParams }): Promise<Metadata> {
  const { calculatorId } = await params;
  const title = titles[calculatorId] ?? "Calculator";
  return { title: `${title} Calculator | Calcwise`, description: `Use the ${title} calculator with validated inputs, clear results and practical assumptions.` };
}

export default async function AdditionalCalculatorPage({ params }: { params: RouteParams }) {
  const { calculatorId } = await params;
  const title = titles[calculatorId] ?? "Calculator";
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-black/[0.06] bg-white"><div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight" aria-label="Calcwise home"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-white"><Calculator size={19} /></span><span className="text-xl">calcwise<span className="text-forest">.</span></span></Link>
        <Link href="/#calculators" className="text-sm font-medium text-muted hover:text-forest">All calculators</Link>
      </div></header>
      <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
        <Link href="/#calculators" className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"><ArrowLeft size={16} /> Back to calculators</Link>
        <div className="mt-7 max-w-3xl"><p className="eyebrow">Calculator</p><h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{title} Calculator</h1><p className="mt-4 text-base leading-7 text-muted">Use the calculator below as a guest. Your inputs stay in this browser session and are not stored by the platform.</p></div>
        <div className="mt-9"><CalculatorWorkbench calculatorId={calculatorId} /></div>
      </div>
    </main>
  );
}
