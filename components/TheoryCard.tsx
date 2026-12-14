"use client";

import { useState } from "react";
import { getExercise } from "../content/exercises";
import { buildTex } from "../lib/tex";
import type { Theory } from "../lib/types";
import { DiagramRow } from "./Diagrams";
import QuickCheck from "./QuickCheck";
import TabPlayer from "./TabPlayer";

export default function TheoryCard({ card, showExample = true }: { card: Theory; showExample?: boolean }) {
  const [listen, setListen] = useState(false);
  const ex = card.example ? getExercise(card.example.ex) : null;
  return (
    <article data-testid="theory-card" className="rounded-2xl border border-line bg-card p-5 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">Week {card.week} idea</p>
      <h2 className="mt-1 font-serif text-2xl">{card.title}</h2>
      <p className="mt-3 text-base font-medium">{card.lead}</p>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/90">
        {card.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-6">
        <DiagramRow diagrams={card.diagrams} />
      </div>

      <div className="mt-6 rounded-xl bg-paper p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">Try it on the guitar</p>
        <p className="mt-1 text-sm">{card.onTheGuitar}</p>
      </div>

      {showExample && ex && card.example && (
        <div className="mt-5">
          {listen ? (
            <>
              <p className="mb-2 text-sm text-muted">{card.example.caption}</p>
              <TabPlayer tex={buildTex(ex)} baseTempo={ex.baseTempo} bpm={ex.baseTempo} targetTempo={ex.targetTempo} />
            </>
          ) : (
            <button type="button" onClick={() => setListen(true)} className="rounded-full border border-ink px-4 py-2 text-sm font-medium hover:bg-paper">
              Hear an example
            </button>
          )}
        </div>
      )}

      <div className="mt-7 border-t border-line pt-5">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Quick check</h3>
        <div className="mt-3">
          <QuickCheck week={card.week} questions={card.questions} />
        </div>
      </div>
    </article>
  );
}
