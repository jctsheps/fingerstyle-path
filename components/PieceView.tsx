"use client";

import { bestTempo, useProgress } from "../lib/progress";
import { buildTex } from "../lib/tex";
import type { Exercise } from "../lib/types";
import TabPlayer from "./TabPlayer";

export default function PieceView({ ex }: { ex: Exercise }) {
  const progress = useProgress();
  const best = bestTempo(progress, ex.id);
  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm text-muted">Week {ex.week} piece</p>
        <h1 className="mt-1 font-serif text-3xl">{ex.title}</h1>
        <p className="mt-2 text-ink/80">{ex.summary}</p>
        <p className="mt-2 text-sm text-muted">
          Target tempo {ex.targetTempo} bpm{best ? ` · your best full play-through so far: ${best} bpm` : ""}
        </p>
      </header>
      <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed">
        {ex.how.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>
      <TabPlayer tex={buildTex(ex)} baseTempo={ex.baseTempo} bpm={best ?? ex.baseTempo} targetTempo={ex.targetTempo} />
    </div>
  );
}

export function BestTempo({ exId }: { exId: string }) {
  const best = bestTempo(useProgress(), exId);
  return best ? <span className="text-xs font-semibold text-good">Best {best} bpm</span> : null;
}
