"use client";

import Link from "next/link";
import { CUSTOM, MEASURES, NARROWEST, sizeFor, widthSetting, withStartingPoints } from "@/lib/fit";
import { updateFit, useSavedFit } from "@/lib/store";

const { min, max } = MEASURES[0];
const marks = Array.from({ length: (max - min) / 2 + 1 }, (_, i) => min + i * 2);

/** The headline is the size guide: the tape sets how wide the letters are. */
export function FitHeadline() {
  const saved = useSavedFit();
  const { chest } = withStartingPoints(saved);
  const position = (chest - min) / (max - min);
  const size = sizeFor({ ...saved, chest });
  // Where the headline ends, as a share of the full width.
  const edge = (NARROWEST + position * (1 - NARROWEST)) * 100;

  return (
    <section className="mx-auto max-w-[90rem] px-5 pt-8 sm:px-8 sm:pt-12">
      <div className="@container">
        {/* 5.08 and 8.37 are the widths, in em, of the longest line at full stretch. */}
        <h1
          style={{ fontStretch: `${widthSetting(position)}%` }}
          className="text-[calc(100cqw/5.08)] leading-[0.95] whitespace-nowrap sm:text-[calc(100cqw/8.37)]"
        >
          <span className="block sm:inline">The way</span> <span className="block sm:inline">it fits</span>
        </h1>

        <div className="relative mt-5 h-14 has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-oxblood sm:mt-7">
          <div className="absolute inset-0 bg-marigold" />
          <div
            aria-hidden="true"
            className="tape absolute inset-y-0 right-0"
            style={{ left: `${NARROWEST * 100}%`, "--ticks": max - min } as React.CSSProperties}
          >
            {marks.map((mark, i) => (
              <span
                key={mark}
                hidden={Math.abs(mark - chest) < 2}
                style={{ left: `${((mark - min) / (max - min)) * 100}%` }}
                className={`absolute bottom-1 text-sm font-semibold ${mark === max ? "" : i % 2 ? "max-md:hidden" : i > 0 ? "max-sm:hidden" : ""} ${mark === max ? "-translate-x-[125%]" : "pl-1"}`}
              >
                {mark}
              </span>
            ))}
          </div>
          <p className="absolute inset-y-0 left-3 flex w-[45%] items-center text-sm leading-tight font-semibold sm:left-4 sm:text-lg">
            Drag to your chest size
          </p>
          <span
            aria-hidden="true"
            style={{ left: `${edge}%` }}
            className="absolute -inset-y-2 flex w-9 -translate-x-1/2 items-center justify-center bg-oxblood font-bold text-white sm:w-11 sm:text-lg"
          >
            {chest}
          </span>
          <input
            type="range"
            min={min}
            max={max}
            value={chest}
            aria-label="Chest size in inches"
            aria-valuetext={`${chest} inches, size ${size}`}
            onChange={(event) => updateFit((fit) => ({ ...fit, chest: Number(event.target.value) }))}
            // The thumb is 2.75rem wide, so the input sticks out by half of it.
            className="tape-input absolute inset-y-0 h-14 w-[calc(46.8%+2.75rem)]"
            style={{ left: `calc(${NARROWEST * 100}% - 1.375rem)` }}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <p className="min-w-72 text-xl" aria-live="polite">
          {!saved.chest ? (
            <>Set the tape and we&apos;ll pick your size as you shop.</>
          ) : size === CUSTOM ? (
            <>We&apos;d make yours to measure.</>
          ) : (
            <>
              You&apos;re about a <strong>size {size}</strong>. We&apos;ll pick it as you shop.
            </>
          )}
        </p>
        <Link href="/shop" className="button">
          See the clothes
        </Link>
        <Link href="/fit" className="link">
          Add waist and shoulders
        </Link>
      </div>
    </section>
  );
}
