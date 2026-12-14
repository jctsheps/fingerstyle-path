"use client";

import { useEffect, useRef, useState } from "react";

type AlphaTabModule = typeof import("@coderline/alphatab");
type Api = InstanceType<AlphaTabModule["AlphaTabApi"]>;

declare global {
  interface Window {
    alphaTab?: AlphaTabModule;
  }
}

const BASE = "/alphatab";
let loader: Promise<AlphaTabModule> | null = null;

/** Loads the alphaTab browser bundle once, from the static files in public/alphatab. */
function loadAlphaTab(): Promise<AlphaTabModule> {
  if (window.alphaTab) return Promise.resolve(window.alphaTab);
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${BASE}/alphaTab.min.js`;
      script.async = true;
      script.onload = () => (window.alphaTab ? resolve(window.alphaTab) : reject(new Error("alphaTab did not load")));
      script.onerror = () => {
        loader = null;
        reject(new Error("Could not load the tab player"));
      };
      document.head.appendChild(script);
    });
  }
  return loader;
}

type Props = {
  tex: string;
  /** Tempo the tab is written at. */
  baseTempo: number;
  /** Tempo to start the slider at. */
  bpm: number;
  targetTempo?: number;
  /** 1-based inclusive bar range to play. */
  bars?: [number, number];
  onTempoChange?: (bpm: number) => void;
};

export default function TabPlayer({ tex, baseTempo, bpm, targetTempo, bars, onTempoChange }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const apiRef = useRef<Api | null>(null);
  const [tempo, setTempo] = useState(bpm);
  const [ready, setReady] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(true);
  const [click, setClick] = useState(true);
  const [countIn, setCountIn] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tempoRef = useRef(tempo);
  const barFrom = bars?.[0];
  const barTo = bars?.[1];

  useEffect(() => {
    let cancelled = false;
    let api: Api | null = null;

    loadAlphaTab()
      .then((at) => {
        if (cancelled || !host.current) return;
        // Workers are started from a blob, so they need absolute URLs.
        const abs = (path: string) => new URL(`${BASE}/${path}`, window.location.origin).href;
        api = new at.AlphaTabApi(host.current, {
          core: { scriptFile: abs("alphaTab.min.js"), fontDirectory: abs("font/"), engine: "svg", enableLazyLoading: false },
          display: { layoutMode: "page", staveProfile: "tab", scale: 1, padding: [4, 8] },
          notation: { rhythmMode: "showwithbars" },
          player: {
            playerMode: "enabledsynthesizer",
            soundFont: abs("sonivox.sf3"),
            enableCursor: true,
            enableUserInteraction: true,
            scrollMode: "offscreen",
          },
        });
        apiRef.current = api;
        // The tempo is shown by the slider, so hide the written tempo and other clutter above the tab.
        for (const el of [at.NotationElement.EffectTempo, at.NotationElement.GuitarTuning, at.NotationElement.TrackNames, at.NotationElement.EffectDynamics]) {
          api.settings.notation.elements.set(el, false);
        }
        api.updateSettings();

        api.error.on((e) => setError(e?.message ?? "The tab could not be displayed"));
        api.renderFinished.on(() => setRendered(true));
        api.scoreLoaded.on((score) => {
          if (!api) return;
          if (barFrom && barTo) {
            const first = score.masterBars[barFrom - 1];
            const last = score.masterBars[barTo - 1];
            if (first && last) api.playbackRange = { startTick: first.start, endTick: last.start + last.calculateDuration() };
          }
        });
        api.playerReady.on(() => {
          if (!api) return;
          api.playbackSpeed = tempoRef.current / baseTempo;
          api.isLooping = true;
          api.metronomeVolume = 1;
          api.countInVolume = 1;
          setReady(true);
        });
        api.playerStateChanged.on((e) => setPlaying(e.state === 1));
        api.tex(tex);
      })
      .catch((e: Error) => !cancelled && setError(e.message));

    return () => {
      cancelled = true;
      apiRef.current = null;
      api?.destroy();
    };
  }, [tex, baseTempo, barFrom, barTo]);

  function changeTempo(next: number) {
    const clamped = Math.max(min, Math.min(max, Math.round(next)));
    tempoRef.current = clamped;
    setTempo(clamped);
    onTempoChange?.(clamped);
    if (apiRef.current) apiRef.current.playbackSpeed = clamped / baseTempo;
  }

  const min = 40;
  const max = Math.max((targetTempo ?? baseTempo) + 24, bpm + 12);

  function toggleLoop() {
    setLoop(!loop);
    if (apiRef.current) apiRef.current.isLooping = !loop;
  }
  function toggleClick() {
    setClick(!click);
    if (apiRef.current) apiRef.current.metronomeVolume = click ? 0 : 1;
  }
  function toggleCountIn() {
    setCountIn(!countIn);
    if (apiRef.current) apiRef.current.countInVolume = countIn ? 0 : 1;
  }

  return (
    <div className="rounded-xl border border-line bg-white">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line px-3 py-3 sm:px-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-testid="play"
            disabled={!ready}
            onClick={() => apiRef.current?.playPause()}
            className="inline-flex h-11 min-w-24 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-dark disabled:cursor-wait disabled:opacity-50"
          >
            {!ready ? "Loading…" : playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            disabled={!ready}
            onClick={() => apiRef.current?.stop()}
            className="inline-flex h-11 items-center justify-center rounded-full border border-line px-4 text-sm font-medium text-ink transition hover:bg-paper disabled:opacity-50"
          >
            Restart
          </button>
        </div>

        <div className="flex min-w-56 flex-1 items-center gap-2">
          <button type="button" aria-label="Slower" onClick={() => changeTempo(tempo - 4)} className="h-9 w-9 shrink-0 rounded-full border border-line text-lg leading-none hover:bg-paper">
            −
          </button>
          <input
            type="range"
            aria-label="Tempo"
            min={min}
            max={max}
            step={1}
            value={tempo}
            onChange={(e) => changeTempo(Number(e.target.value))}
            className="h-2 w-full accent-(--color-accent)"
          />
          <button type="button" aria-label="Faster" onClick={() => changeTempo(tempo + 4)} className="h-9 w-9 shrink-0 rounded-full border border-line text-lg leading-none hover:bg-paper">
            +
          </button>
          <span data-testid="tempo" className="w-20 shrink-0 text-right text-sm font-semibold tabular-nums">
            {tempo} bpm
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium">
          <Toggle label="Loop" on={loop} onClick={toggleLoop} />
          <Toggle label="Click" on={click} onClick={toggleClick} />
          <Toggle label="Count-in" on={countIn} onClick={toggleCountIn} />
        </div>
      </div>

      {bars && (
        <p className="border-b border-line bg-paper px-4 py-2 text-xs text-muted">
          Playback is set to bars {bars[0]} to {bars[1]}.
        </p>
      )}

      {error ? (
        <p className="px-4 py-6 text-sm text-red-700">{error}</p>
      ) : (
        <div className="relative overflow-x-auto px-1 py-2">
          {!rendered && <p className="px-3 py-6 text-sm text-muted">Drawing the tab…</p>}
          <div ref={host} data-testid="tab" className="at-host" />
        </div>
      )}
    </div>
  );
}

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`h-9 rounded-full border px-3 transition ${on ? "border-ink bg-ink text-white" : "border-line bg-white text-muted hover:bg-paper"}`}
    >
      {label}
    </button>
  );
}
