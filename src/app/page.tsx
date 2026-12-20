"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BriefcaseBusiness, Calculator, Check, ChevronDown,
  GraduationCap, HeartPulse, Menu, Plane, Search, ShieldCheck, Sparkles,
  Terminal, Wallet, X,
} from "lucide-react";
import { activeCalculators, calculators, categories } from "@/lib/catalogue";

const iconMap = {
  wallet: Wallet,
  calculator: Calculator,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  terminal: Terminal,
  "briefcase-business": BriefcaseBusiness,
  plane: Plane,
};

export default function HomePage() {
  const [problem, setProblem] = useState("");
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showResults, setShowResults] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const visibleCalculators = useMemo(() => {
    const term = query.trim().toLowerCase();
    return calculators.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.categoryId === selectedCategory;
      const matchesSearch = !term || [item.name, item.description, ...item.tags].join(" ").toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [query, selectedCategory]);

  const suggestions = useMemo(() => {
    const words = problem.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    return activeCalculators
      .map((item) => ({ item, score: item.tags.reduce((sum, tag) => sum + (words.some((word) => tag.includes(word) || word.includes(tag)) ? 2 : 0), 0) + (words.some((word) => item.name.toLowerCase().includes(word)) ? 3 : 0) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((entry) => entry.item);
  }, [problem]);

  function handleDiscover(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (problem.trim().length >= 5) setShowResults(true);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-canvas text-ink">
      <header className="relative z-20 border-b border-black/[0.06] bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-2.5" aria-label="Calcwise home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-white"><Calculator size={22} /></span>
            <span className="text-xl font-bold tracking-tight">calcwise<span className="text-forest">.</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex" aria-label="Main navigation">
            <a className="transition hover:text-forest" href="#categories">Categories</a>
            <a className="transition hover:text-forest" href="#calculators">Calculators</a>
            <a className="transition hover:text-forest" href="#how-it-works">How it works</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <span className="rounded-full bg-mint px-3 py-1.5 text-xs font-semibold text-forest">Free to explore</span>
            <a href="#calculators" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-forest">Explore tools <ArrowUpRight className="ml-1 inline" size={15} /></a>
          </div>
          <button className="rounded-lg p-2 md:hidden" onClick={() => setMobileMenu(!mobileMenu)} aria-label={mobileMenu ? "Close menu" : "Open menu"} aria-expanded={mobileMenu}>
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
        {mobileMenu && <nav className="grid gap-3 border-t px-5 py-4 text-sm md:hidden"><a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a><a href="#calculators" onClick={() => setMobileMenu(false)}>Calculators</a><a href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a></nav>}
      </header>

      <section className="hero-grid relative px-5 pb-20 pt-16 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="pointer-events-none absolute -right-40 -top-32 h-[520px] w-[520px] rounded-full bg-[#dcefe4] opacity-70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/80 px-3.5 py-2 text-xs font-semibold text-forest shadow-sm">
              <Sparkles size={14} /> A smarter way to calculate
            </div>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[68px]">
              Big questions.<br /><span className="text-forest">Clear answers.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Tell us what you’re trying to figure out. We’ll help you find the right calculator, understand the numbers, and make your next move.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
              <span className="inline-flex items-center gap-2"><Check size={16} className="text-forest" /> No account needed</span>
              <span className="inline-flex items-center gap-2"><Check size={16} className="text-forest" /> Free calculators</span>
              <span className="inline-flex items-center gap-2"><Check size={16} className="text-forest" /> Clear explanations</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-7 top-12 hidden h-20 w-20 rounded-3xl border border-forest/10 bg-white/60 lg:block" />
            <div className="relative rounded-[28px] border border-white bg-white p-5 shadow-soft sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <div><p className="text-sm font-semibold">Let’s solve something</p><p className="mt-1 text-xs text-muted">Start with your question, not a calculator name.</p></div>
                <span className="rounded-xl bg-mint p-3 text-forest"><Sparkles size={20} /></span>
              </div>
              <form onSubmit={handleDiscover}>
                <label htmlFor="problem" className="mb-2 block text-sm font-semibold">What would you like to work out?</label>
                <textarea id="problem" value={problem} onChange={(event) => { setProblem(event.target.value); setShowResults(false); }} maxLength={1000} rows={4} placeholder="For example: I want to buy a house for ₹60 lakh. How much will my monthly EMI be?" className="w-full resize-none rounded-2xl border border-[#dfe7e1] bg-[#fbfcfa] p-4 text-sm leading-6 outline-none transition placeholder:text-[#9aa59e] focus:border-forest focus:ring-4 focus:ring-forest/10" />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <label className="flex items-center gap-2 text-xs text-muted">Optional category <ChevronDown size={14} /><select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)} className="max-w-[155px] rounded-lg border-0 bg-mint px-2 py-1.5 font-medium text-forest outline-none"><option value="all">All categories</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
                  <span className="text-xs text-muted">{problem.length}/1000</span>
                </div>
                <button type="submit" disabled={problem.trim().length < 5} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-forest/15 transition hover:bg-[#10583f] disabled:cursor-not-allowed disabled:opacity-45">Find the right calculator <ArrowRight size={17} /></button>
              </form>
              {showResults && <div className="mt-5 rounded-2xl border border-forest/15 bg-mint/60 p-4" aria-live="polite">
                <p className="text-sm font-semibold text-forest">Your starting point</p>
                {suggestions.length > 0 ? <>{suggestions.map((item) => <div key={item.id} className="mt-3 rounded-xl bg-white p-3"><p className="text-sm font-semibold">{item.name}</p><p className="mt-1 text-xs leading-5 text-muted">{item.description}</p><span className="mt-2 inline-block text-[11px] font-semibold text-forest">Available in the catalogue</span></div>)}<p className="mt-3 text-xs leading-5 text-muted">This first preview uses catalogue keyword matching. AI-assisted understanding and follow-up questions will be added in a later milestone.</p></> : <p className="mt-2 text-xs leading-5 text-muted">We don’t have a confident match in the currently active calculators yet. Try searching the catalogue below or browse a category.</p>}
              </div>}
              <p className="mt-4 text-center text-[11px] text-muted">Try it as a guest · No sign-up or credit card required</p>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Explore your way</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Find your category.</h2><p className="mt-2 text-muted">From everyday decisions to specialist calculations.</p></div><a href="#calculators" className="text-sm font-semibold text-forest hover:underline">View all calculators <ArrowRight className="ml-1 inline" size={15} /></a></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap] || Calculator;
            const count = calculators.filter((item) => item.categoryId === category.id).length;
            return <button key={category.id} onClick={() => { setSelectedCategory(category.id); setQuery(""); document.getElementById("calculators")?.scrollIntoView({ behavior: "smooth" }); }} className="group rounded-2xl border border-[#e7ece8] bg-white p-5 text-left transition hover:-translate-y-1 hover:border-forest/25 hover:shadow-soft">
              <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-forest transition group-hover:bg-forest group-hover:text-white"><Icon size={20} /></span>
              <span className="block font-semibold">{category.name}</span><span className="mt-1 block min-h-10 text-sm leading-5 text-muted">{category.description}</span>
              <span className="mt-4 flex items-center justify-between text-xs font-medium text-muted"><span>{count} {count === 1 ? "calculator" : "calculators"}</span><ArrowUpRight size={16} className="text-forest transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
            </button>;
          })}
        </div>
      </section>

      <section id="calculators" className="border-y border-[#e9eee9] bg-white px-5 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">The toolkit</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A tool for every question.</h2><p className="mt-2 text-muted">Browse the catalogue. More calculators are being added.</p></div><div className="relative w-full sm:max-w-xs"><Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search calculators..." aria-label="Search calculators" className="w-full rounded-xl border border-[#dfe7e1] py-3 pl-10 pr-4 text-sm outline-none focus:border-forest focus:ring-4 focus:ring-forest/10" /></div></div>
          <div className="mt-7 flex flex-wrap gap-2"><button onClick={() => setSelectedCategory("all")} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${selectedCategory === "all" ? "bg-ink text-white" : "bg-canvas text-muted hover:bg-mint"}`}>All</button>{categories.map((category) => <button key={category.id} onClick={() => setSelectedCategory(category.id)} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${selectedCategory === category.id ? "bg-ink text-white" : "bg-canvas text-muted hover:bg-mint"}`}>{category.name}</button>)}</div>
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleCalculators.map((item) => {
              const category = categories.find((entry) => entry.id === item.categoryId);
              return <article key={item.id} className="rounded-2xl border border-[#e7ece8] p-5 transition hover:border-forest/25 hover:shadow-soft">
                <div className="flex items-start justify-between gap-3"><span className="rounded-lg bg-mint px-2.5 py-1.5 text-[11px] font-semibold text-forest">{category?.name}</span>{item.status === "active" ? <span className="rounded-full bg-[#e8f5eb] px-2.5 py-1 text-[10px] font-semibold text-[#287346]">Available</span> : <span className="rounded-full bg-[#f2f3f1] px-2.5 py-1 text-[10px] font-semibold text-muted">Coming soon</span>}</div>
                <h3 className="mt-5 text-lg font-semibold">{item.name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-muted">{item.description}</p>
                <button disabled={item.status !== "active"} onClick={() => document.getElementById("problem")?.focus()} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline disabled:cursor-not-allowed disabled:text-muted disabled:no-underline">{item.status === "active" ? "Try as guest" : "In the roadmap"} <ArrowRight size={15} /></button>
              </article>;
            })}
            {visibleCalculators.length === 0 && <div className="col-span-full rounded-2xl bg-canvas p-10 text-center"><p className="font-semibold">No calculators found</p><p className="mt-2 text-sm text-muted">Try another search or choose a different category.</p><button onClick={() => { setQuery(""); setSelectedCategory("all"); }} className="mt-4 text-sm font-semibold text-forest">Clear filters</button></div>}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[.8fr_1.2fr] lg:px-8 lg:py-24">
        <div><p className="eyebrow">Simple by design</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Less guessing.<br />More understanding.</h2><p className="mt-4 max-w-md leading-7 text-muted">You don’t need to know the technical name of a calculator. Start with the decision or question you have.</p><div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm font-medium text-forest"><ShieldCheck size={18} /> Your basic calculations stay yours</div></div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[["01","Describe it","Tell us what you want to calculate, in your own words."],["02","Choose a tool","Explore the best-fit calculator and useful alternatives."],["03","Understand it","Enter your values and review the result and assumptions."]].map(([number,title,description]) => <div key={number} className="rounded-2xl border border-[#e7ece8] bg-white p-5"><span className="text-sm font-bold text-forest">{number}</span><h3 className="mt-8 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{description}</p></div>)}
        </div>
      </section>

      <footer className="bg-[#14251e] px-5 py-10 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center"><div><a href="#" className="text-xl font-bold tracking-tight">calcwise<span className="text-[#8bd1a9]">.</span></a><p className="mt-2 text-sm text-white/60">Clear answers start with the right question.</p></div><div className="flex flex-wrap gap-6 text-sm text-white/70"><a href="#categories" className="hover:text-white">Categories</a><a href="#calculators" className="hover:text-white">Calculators</a><a href="#how-it-works" className="hover:text-white">How it works</a></div></div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-xs leading-5 text-white/45">Calculators provide informational estimates. Review the formulas, assumptions, and limitations before relying on a result. © {new Date().getFullYear()} Calcwise.</div>
      </footer>
    </main>
  );
}
