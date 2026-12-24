"use client";

import Link from "next/link";
import { useState } from "react";
import { bagTotal, formatPrice, lineKey, type BagLine } from "@/lib/bag";
import { findProduct } from "@/lib/products";
import { updateBag, useBag, useCurrency, useReady } from "@/lib/store";

const FIELDS = [
  { id: "name", label: "Full name", sample: "Tobi Sample" },
  { id: "address", label: "Address", sample: "12 Example Street" },
  { id: "city", label: "City", sample: "Lagos" },
] as const;

type Details = Record<(typeof FIELDS)[number]["id"], string>;
const EMPTY: Details = { name: "", address: "", city: "" };
const SAMPLE = Object.fromEntries(FIELDS.map(({ id, sample }) => [id, sample])) as Details;

/** Nothing typed here is saved or sent. It only lives in this component. */
export function Checkout() {
  const bag = useBag();
  const ready = useReady();
  const [details, setDetails] = useState(EMPTY);
  const [order, setOrder] = useState<{ bag: BagLine[]; details: Details } | null>(null);

  if (!ready) return <div className="min-h-96" />;

  if (order) {
    return (
      <div role="status">
        <h1 className="wide text-4xl sm:text-6xl">That&apos;s the whole journey</h1>
        <p className="mt-5 max-w-[52ch] text-lg">
          In a real shop, {order.details.name}&apos;s order would now go to a tailor in time for delivery to{" "}
          {order.details.city}. This is a demo, so nothing was ordered, charged or sent.
        </p>
        <Summary bag={order.bag} />
        <Link href="/shop" className="button mt-8">
          Keep looking
        </Link>
      </div>
    );
  }

  if (bag.length === 0) {
    return (
      <>
        <h1 className="wide text-4xl sm:text-6xl">Demo checkout</h1>
        <p className="mt-5 text-lg">Add something to your bag first.</p>
        <Link href="/shop" className="button mt-6">
          See the clothes
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className="wide text-4xl sm:text-6xl">Demo checkout</h1>
      <p className="mt-5 max-w-[56ch] text-lg">
        No card needed. What you type stays on this page, so feel free to use the sample details.
      </p>
      <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <form
          autoComplete="off"
          onSubmit={(event) => {
            event.preventDefault();
            setOrder({ bag, details });
            updateBag(() => []);
            window.scrollTo(0, 0);
          }}
        >
          {FIELDS.map(({ id, label }) => (
            <div key={id} className="mb-5">
              <label htmlFor={id} className="font-semibold">
                {label}
              </label>
              <input
                id={id}
                required
                maxLength={100}
                value={details[id]}
                onChange={(event) => setDetails((now) => ({ ...now, [id]: event.target.value }))}
                className="mt-2 block min-h-12 w-full border border-soft px-3 text-lg"
              />
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-6">
            <button type="submit" className="button">
              Place demo order
            </button>
            <button type="button" onClick={() => setDetails(SAMPLE)} className="link min-h-11">
              Use sample details
            </button>
          </div>
        </form>
        <Summary bag={bag} />
      </div>
    </>
  );
}

function Summary({ bag: lines }: { bag: BagLine[] }) {
  const currency = useCurrency();
  return (
    <div className="mt-8 lg:mt-0">
      <ul className="divide-y divide-line border-y border-line">
        {lines.map((line) => {
          const product = findProduct(line.slug)!;
          return (
            <li key={lineKey(line)} className="flex justify-between gap-4 py-3">
              <span>
                {line.quantity} × {product.name}, {line.measurements ? "made to measure" : `size ${line.size}`}
              </span>
              <span className="tabular-nums">{formatPrice(product.price[currency] * line.quantity, currency)}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 flex justify-between text-xl font-bold">
        <span>Total</span>
        <span className="tabular-nums">{formatPrice(bagTotal(lines, currency), currency)}</span>
      </p>
    </div>
  );
}
