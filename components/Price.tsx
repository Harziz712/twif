"use client";

import { formatPrice } from "@/lib/bag";
import type { Product } from "@/lib/products";
import { useCurrency } from "@/lib/store";

export function Price({ price }: { price: Product["price"] }) {
  const currency = useCurrency();
  return <span className="tabular-nums">{formatPrice(price[currency], currency)}</span>;
}
