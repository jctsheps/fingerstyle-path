import type { BeatGridData, ChordDiagramData, Diagram, StringMapData } from "../lib/types";

const INK = "#231f1a";
const ACCENT = "#b4532a";
const LINE = "#b9b0a3";

export function ChordDiagram({ d }: { d: ChordDiagramData }) {
  const fretted = d.frets.filter((f): f is number => typeof f === "number" && f > 0);
  const maxFret = fretted.length ? Math.max(...fretted) : 1;
  const base = maxFret <= 4 ? 1 : Math.min(...fretted);
  const rows = 4;
  const left = 22;
  const top = 34;
  const gapX = 22;
  const gapY = 26;
  const width = left * 2 + gapX * 5;
  const hasLabels = !!d.labels;
  const height = top + gapY * rows + (hasLabels ? 30 : 12);
  const x = (i: number) => left + i * gapX; // i = 0 is string 6

  return (
    <figure className="flex flex-col items-center">
      <figcaption className="mb-1 text-sm font-semibold">{d.name}</figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={`${d.name} chord diagram`}>
        {base === 1 ? (
          <rect x={left - 1} y={top - 4} width={gapX * 5 + 2} height={4} fill={INK} />
        ) : (
          <text x={x(5) + 12} y={top + gapY / 2 + 4} fontSize="11" fill={INK}>
            {base}fr
          </text>
        )}
        {Array.from({ length: rows + 1 }, (_, r) => (
          <line key={`f${r}`} x1={left} x2={x(5)} y1={top + r * gapY} y2={top + r * gapY} stroke={LINE} strokeWidth={1} />
        ))}
        {d.frets.map((_, i) => (
          <line key={`s${i}`} x1={x(i)} x2={x(i)} y1={top} y2={top + rows * gapY} stroke={INK} strokeWidth={1} />
        ))}
        {d.frets.map((f, i) => {
          const stringNo = 6 - i;
          const isRoot = d.roots?.includes(stringNo);
          if (f === "x")
            return (
              <text key={i} x={x(i)} y={top - 12} fontSize="12" textAnchor="middle" fill={LINE}>
                ×
              </text>
            );
          if (f === 0)
            return <circle key={i} cx={x(i)} cy={top - 15} r={5} fill={isRoot ? ACCENT : "none"} stroke={isRoot ? ACCENT : INK} strokeWidth={1.5} />;
          const row = f - base;
          return <circle key={i} cx={x(i)} cy={top + row * gapY + gapY / 2} r={8} fill={isRoot ? ACCENT : INK} />;
        })}
        {d.labels?.map((label, i) =>
          label ? (
            <text key={`l${i}`} x={x(i)} y={top + rows * gapY + 20} fontSize="11" textAnchor="middle" fontWeight={d.roots?.includes(6 - i) ? 700 : 400} fill={d.roots?.includes(6 - i) ? ACCENT : INK}>
              {label}
            </text>
          ) : null,
        )}
      </svg>
      {d.caption && <p className="mt-1 max-w-44 text-center text-xs text-muted">{d.caption}</p>}
    </figure>
  );
}

export function StringMap({ d }: { d: StringMapData }) {
  const left = 34;
  const gap = 46;
  const rowH = 44;
  const top = 18;
  const width = left + gap * d.frets + 30;
  const height = top + rowH * d.rows.length + 22;
  const markers = [3, 5, 7, 9, 12].filter((f) => f <= d.frets);
  const cx = (fret: number) => (fret === 0 ? left - 16 : left + gap * (fret - 0.5));

  return (
    <figure className="w-full">
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label="Notes along the string">
          {Array.from({ length: d.frets + 1 }, (_, f) => (
            <line key={f} x1={left + gap * f} x2={left + gap * f} y1={top - 6} y2={top + rowH * d.rows.length - 14} stroke={f === 0 ? INK : LINE} strokeWidth={f === 0 ? 4 : 1} />
          ))}
          {markers.map((f) => (
            <text key={f} x={cx(f)} y={height - 4} fontSize="10" textAnchor="middle" fill="#7a7166">
              {f}
            </text>
          ))}
          {d.rows.map((row, r) => {
            const y = top + r * rowH + 8;
            return (
              <g key={row.string}>
                <line x1={left} x2={left + gap * d.frets} y1={y} y2={y} stroke={INK} strokeWidth={2} />
                {row.notes.map((n) => (
                  <g key={n.fret}>
                    <circle cx={cx(n.fret)} cy={y} r={13} fill={n.strong ? ACCENT : "#fffdf9"} stroke={n.strong ? ACCENT : LINE} strokeWidth={1.5} />
                    <text x={cx(n.fret)} y={y + 4} fontSize="11" fontWeight={n.strong ? 700 : 400} textAnchor="middle" fill={n.strong ? "#fff" : "#7a7166"}>
                      {n.label}
                    </text>
                  </g>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
      {d.caption && <figcaption className="mt-1 text-xs text-muted">{d.caption}</figcaption>}
    </figure>
  );
}

export function BeatGrid({ d }: { d: BeatGridData }) {
  return (
    <figure className="w-full">
      <div className="grid max-w-md grid-cols-8 gap-1">
        {d.slots.map((s, i) => (
          <div key={i} className={`flex flex-col items-center rounded-md border py-2 ${s.stroke ? "border-ink/30 bg-white" : "border-dashed border-line bg-transparent"}`}>
            <span className={`text-lg leading-none ${s.stroke ? "text-accent" : "text-line"}`} aria-label={s.stroke === "D" ? "down" : s.stroke === "U" ? "up" : "miss"}>
              {s.stroke === "D" ? "↓" : s.stroke === "U" ? "↑" : "·"}
            </span>
            <span className={`mt-1 text-xs ${i % 2 === 0 ? "font-semibold text-ink" : "text-muted"}`}>{s.count}</span>
          </div>
        ))}
      </div>
      {d.caption && <figcaption className="mt-1 text-xs text-muted">{d.caption}</figcaption>}
    </figure>
  );
}

export function DiagramRow({ diagrams }: { diagrams: Diagram[] }) {
  const chords = diagrams.filter((d): d is ChordDiagramData => d.type === "chord");
  const others = diagrams.filter((d) => d.type !== "chord");
  return (
    <div className="space-y-5">
      {others.map((d, i) => (d.type === "strings" ? <StringMap key={i} d={d} /> : d.type === "beats" ? <BeatGrid key={i} d={d} /> : null))}
      {chords.length > 0 && (
        <div className="flex flex-wrap gap-x-6 gap-y-4">
          {chords.map((d, i) => (
            <ChordDiagram key={i} d={d} />
          ))}
        </div>
      )}
    </div>
  );
}
