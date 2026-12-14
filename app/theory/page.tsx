import type { Metadata } from "next";
import TheoryCard from "../../components/TheoryCard";
import { theory } from "../../content/theory";
import { weeks } from "../../content/weeks";

export const metadata: Metadata = { title: "Theory" };

export default function TheoryPage() {
  const upcoming = weeks.filter((w) => !theory.some((t) => t.week === w.n));
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-3xl sm:text-4xl">Theory, in order</h1>
        <p className="mt-2 text-ink/80">One idea per week, each explaining something your hands are doing that week. Come back here whenever you want to look one up.</p>
      </header>
      {theory.map((card) => (
        <TheoryCard key={card.week} card={card} />
      ))}
      <section className="rounded-2xl border border-line bg-card p-5">
        <h2 className="font-serif text-xl">Still to come</h2>
        <ol className="mt-3 space-y-2 text-sm">
          {upcoming.map((w) => (
            <li key={w.n} className="flex gap-3">
              <span className="w-16 shrink-0 font-semibold text-muted">Week {w.n}</span>
              <span>{w.theory}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
