"use client";

import Image from "next/image";
import Link from "next/link";
import { MAX_QUANTITY, bagTotal, formatPrice, lineKey, setQuantity } from "@/lib/bag";
import { MEASURES } from "@/lib/fit";
import { findProduct } from "@/lib/products";
import { updateBag, useBag, useCurrency, useReady } from "@/lib/store";

export function BagView() {
  const bag = useBag();
  const currency = useCurrency();
  const ready = useReady();

  if (!ready) return <div className="min-h-96" />;

  if (bag.length === 0) {
    return (
      <div className="mt-6">
        <p className="text-lg">There&apos;s nothing in your bag yet.</p>
        <Link href="/shop" className="button mt-6">
          See the clothes
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_22rem]">
      <ul className="divide-y divide-line border-y border-line">
        {bag.map((line) => {
          const product = findProduct(line.slug)!;
          const key = lineKey(line);
          const change = (quantity: number) => updateBag((now) => setQuantity(now, key, quantity));
          return (
            <li key={key} className="flex gap-5 py-5">
              <Link href={`/product/${product.slug}`} className="relative h-36 w-27 shrink-0">
                <Image src={product.photos[0].src} alt={product.photos[0].alt} fill sizes="8rem" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap justify-between gap-x-4">
                  <h2 className="text-lg">{product.name}</h2>
                  <p className="tabular-nums">{formatPrice(product.price[currency] * line.quantity, currency)}</p>
                </div>
                <p className="text-soft">{line.measurements ? line.size : `Size ${line.size}`}</p>
                {line.measurements && (
                  <p className="text-sm text-soft">
                    {MEASURES.map(({ id, label }) => `${label} ${line.measurements![id]}`).join(", ")} (inches)
                  </p>
                )}
                <div className="mt-auto flex items-center gap-4 pt-3">
                  <div className="flex items-center border border-line">
                    <button
                      type="button"
                      aria-label={line.quantity === 1 ? `Remove ${product.name}` : `One less ${product.name}`}
                      onClick={() => change(line.quantity - 1)}
                      className="size-11 text-xl"
                    >
                      −
                    </button>
                    <span className="w-6 text-center tabular-nums">{line.quantity}</span>
                    <button
                      type="button"
                      aria-label={`One more ${product.name}`}
                      disabled={line.quantity >= MAX_QUANTITY}
                      onClick={() => change(line.quantity + 1)}
                      className="size-11 text-xl disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                  <button type="button" onClick={() => change(0)} className="link min-h-11">
                    Remove
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="h-fit lg:sticky lg:top-28">
        <p className="flex justify-between text-2xl font-bold">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(bagTotal(bag, currency), currency)}</span>
        </p>
        <Link href="/checkout" className="button mt-6 w-full">
          Try the demo checkout
        </Link>
        <p className="mt-3 text-soft">You won&apos;t be charged, and nothing will be sent.</p>
      </div>
    </div>
  );
}
