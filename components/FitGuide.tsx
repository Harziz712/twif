"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CUSTOM, MEASURES, sizeFor, withStartingPoints, type MeasureId } from "@/lib/fit";
import { updateFit, useSavedFit } from "@/lib/store";

// Where the tape goes on the photo, which is 75 wide by 100 tall here.
const LINES: Record<MeasureId, string> = {
  chest: "M26 43 Q37 46 48.5 43",
  waist: "M25.5 59 Q37 62 48.5 59",
  shoulder: "M21.8 34 Q37 28.5 51.8 34",
  sleeve: "M52 34 Q55.5 52 54 72",
};

export function FitGuide() {
  const saved = useSavedFit();
  const fit = withStartingPoints(saved);
  const [active, setActive] = useState<MeasureId>("chest");
  const size = sizeFor(fit);
  const current = MEASURES.find((measure) => measure.id === active)!;

  return (
    <div className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-2">
      <div className="relative aspect-3/4 max-h-[46rem] w-full max-w-[34.5rem] overflow-hidden">
        <Image
          src="/photos/sage-1.jpg"
          alt={`A man facing forward, with a line showing where to measure the ${current.label.toLowerCase()}`}
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
        <svg aria-hidden="true" viewBox="0 0 75 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
          {MEASURES.map(({ id }) => (
            <path
              key={id}
              d={LINES[id]}
              fill="none"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={id === active ? 0 : 1}
              strokeWidth={1.4}
              className={`stroke-marigold transition-[stroke-dashoffset,opacity] duration-500 ${id === active ? "" : "opacity-0"}`}
            />
          ))}
        </svg>
      </div>

      <div>
        <div className="space-y-3">
          {MEASURES.map(({ id, label, min, max, how }) => (
            <div
              key={id}
              onPointerDown={() => setActive(id)}
              onFocus={() => setActive(id)}
              className="border-b border-line pb-4"
            >
              <div className="flex items-baseline justify-between">
                <label htmlFor={id} className="text-xl font-bold">
                  {label}
                </label>
                <output htmlFor={id} className="text-xl font-bold tabular-nums">
                  {fit[id]} in
                </output>
              </div>
              <div className="relative mt-2 h-11 has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-oxblood">
                <div
                  aria-hidden="true"
                  className="tape absolute inset-x-0 inset-y-1"
                  style={{ "--ticks": max - min } as React.CSSProperties}
                />
                <span
                  aria-hidden="true"
                  style={{ left: `${((fit[id] - min) / (max - min)) * 100}%` }}
                  className="absolute inset-y-0 w-3 -translate-x-1/2 bg-oxblood"
                />
                <input
                  id={id}
                  type="range"
                  min={min}
                  max={max}
                  step={0.5}
                  value={fit[id]}
                  aria-valuetext={`${fit[id]} inches`}
                  onChange={(event) => updateFit(() => ({ ...fit, [id]: Number(event.target.value) }))}
                  className="tape-input absolute inset-y-0 -left-[1.375rem] h-11 w-[calc(100%+2.75rem)]"
                />
              </div>
              <p className="mt-2 max-w-[52ch] text-soft">{how}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-pistachio p-6">
          <p aria-live="polite" className="wide text-2xl font-bold sm:text-3xl">
            {size === CUSTOM ? "Go made to measure" : `You're a size ${size}`}
          </p>
          <p className="mt-2 max-w-[48ch]">
            {size === CUSTOM
              ? "Your numbers sit outside our standard sizes, so we'd cut each piece to them."
              : "Every piece will open in this size. You can still pick another."}{" "}
            Your measurements stay in this browser.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-6">
            <Link href="/shop" onClick={() => updateFit(() => fit)} className="button">
              Shop your size
            </Link>
            {Object.keys(saved).length > 0 && (
              <button type="button" onClick={() => updateFit(() => ({}))} className="link min-h-11">
                Clear my measurements
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
