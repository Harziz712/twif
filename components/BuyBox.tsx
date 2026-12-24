"use client";

import Link from "next/link";
import { useState } from "react";
import { addLine } from "@/lib/bag";
import { CUSTOM, MEASURES, SIZES, isComplete, sizeFor } from "@/lib/fit";
import type { Product } from "@/lib/products";
import { updateBag, useSavedFit } from "@/lib/store";

export function BuyBox({ product }: { product: Product }) {
  const saved = useSavedFit();
  // Made to measure needs all four numbers, not just the chest.
  const fit = isComplete(saved) ? saved : null;
  const recommended = saved.chest ? sizeFor({ ...saved, chest: saved.chest }) : null;
  const [choice, setChoice] = useState<string | null>(null);
  const [message, setMessage] = useState<"added" | "choose" | null>(null);
  const size = choice ?? recommended;
  const options = [...SIZES.map((option) => option.id), CUSTOM];

  const add = () => {
    if (!size || (size === CUSTOM && !fit)) {
      setMessage("choose");
      return;
    }
    updateBag((bag) =>
      addLine(bag, {
        slug: product.slug,
        size,
        quantity: 1,
        ...(size === CUSTOM && fit ? { measurements: fit } : {}),
      }),
    );
    setMessage("added");
  };

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="font-semibold">Size</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {options.map((option) => (
            <label
              key={option}
              className="flex min-h-12 min-w-14 items-center justify-center border border-line px-4 font-medium hover:border-oxblood has-checked:border-oxblood has-checked:bg-oxblood has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-marigold"
            >
              <input
                type="radio"
                name="size"
                value={option}
                checked={size === option}
                onChange={() => {
                  setChoice(option);
                  setMessage(null);
                }}
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <p className="mt-4 min-h-14 max-w-[46ch] text-soft">
        {size === CUSTOM && fit ? (
          <>
            Cut to your numbers:{" "}
            {MEASURES.map(({ id, label }) => `${label.toLowerCase()} ${fit[id]} in`).join(", ")}.{" "}
          </>
        ) : recommended ? (
          <>
            {recommended === CUSTOM ? "Made to measure is best for" : `Size ${recommended} matches`}{" "}
            {fit ? "the measurements you saved" : `your ${saved.chest} in chest`}.{" "}
          </>
        ) : (
          <>Not sure which one? </>
        )}
        <Link href="/fit" className="link text-oxblood">
          {fit ? "Change your measurements" : recommended ? "Add the rest" : "Find your size"}
        </Link>
      </p>

      <button type="button" onClick={add} className="button mt-4 w-full sm:w-auto sm:min-w-64">
        Add to bag
      </button>
      <p role="status" className="mt-4 min-h-7">
        {message === "added" && (
          <>
            Added to your bag in {size === CUSTOM ? "your measurements" : `size ${size}`}.{" "}
            <Link href="/bag" className="link">
              View bag
            </Link>
          </>
        )}
        {message === "choose" &&
          (size === CUSTOM ? "Add all four measurements first, so we know what to cut." : "Choose a size first.")}
      </p>
    </div>
  );
}
