"use client";

import { answerQuestion, quizKey, useProgress } from "../lib/progress";
import type { Question } from "../lib/types";

export default function QuickCheck({ week, questions }: { week: number; questions: Question[] }) {
  const progress = useProgress();
  return (
    <ol className="space-y-5">
      {questions.map((q, qi) => {
        const chosen = progress.quiz[quizKey(week, qi)];
        const answered = chosen !== undefined;
        const right = chosen === q.answer;
        return (
          <li key={qi} data-testid="question">
            <p className="text-sm font-semibold">
              {qi + 1}. {q.q}
            </p>
            <div className="mt-2 flex flex-col gap-2">
              {q.options.map((opt, oi) => {
                const isChosen = chosen === oi;
                const style = !answered
                  ? "border-line bg-white hover:border-ink"
                  : oi === q.answer && right
                    ? "border-good bg-good/10"
                    : isChosen
                      ? "border-red-400 bg-red-50"
                      : "border-line bg-white opacity-70";
                return (
                  <button key={oi} type="button" onClick={() => answerQuestion(week, qi, oi)} aria-pressed={isChosen} className={`min-h-11 rounded-lg border px-3 py-2 text-left text-sm transition ${style}`}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {answered && (
              <p data-testid="feedback" className={`mt-2 text-sm ${right ? "text-good" : "text-red-700"}`}>
                {right ? `Correct. ${q.why}` : "Not quite. Have another go."}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
