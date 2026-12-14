import type { Metadata } from "next";
import Link from "next/link";
import { BestTempo } from "../../components/PieceView";
import { exercises } from "../../content/exercises";
import { weeks } from "../../content/weeks";

export const metadata: Metadata = { title: "Pieces" };

export default function PiecesPage() {
  const pieces = exercises.filter((e) => e.kind === "piece");
  const upcoming = weeks.filter((w) => !w.written);
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-3xl sm:text-4xl">Pieces</h1>
        <p className="mt-2 text-ink/80">Everything here is meant to be played from the first note to the last. Keep the old ones alive: play one through at the end of any session.</p>
      </header>
      <ul className="space-y-3">
        {pieces.map((p) => (
          <li key={p.id}>
            <Link href={`/pieces/${p.id}`} className="block rounded-2xl border border-line bg-card p-5 transition hover:border-ink">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-serif text-xl">{p.title}</h2>
                <BestTempo exId={p.id} />
              </div>
              <p className="mt-1 text-sm text-ink/80">{p.summary}</p>
              <p className="mt-2 text-xs text-muted">
                Week {p.week} · {p.bars.length} bars · target {p.targetTempo} bpm
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <section className="rounded-2xl border border-line bg-card p-5">
        <h2 className="font-serif text-xl">Still to come</h2>
        <ol className="mt-3 space-y-2 text-sm">
          {upcoming.map((w) => (
            <li key={w.n} className="flex gap-3">
              <span className="w-16 shrink-0 font-semibold text-muted">Week {w.n}</span>
              <span>{w.piece}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
