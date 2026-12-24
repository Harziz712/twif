import { CUSTOM, SIZES, isComplete, type Measurements } from "./fit";
import { findProduct } from "./products";

export type Currency = "NGN" | "USD";

export interface BagLine {
  slug: string;
  size: string;
  quantity: number;
  /** Kept with the item, so changing your measurements later won't alter it. */
  measurements?: Measurements;
}

export const MAX_QUANTITY = 9;

const signature = (m?: Measurements) => (m ? [m.chest, m.waist, m.shoulder, m.sleeve].join("-") : "");
export const lineKey = (line: BagLine) => `${line.slug}|${line.size}|${signature(line.measurements)}`;

export function addLine(bag: BagLine[], line: BagLine): BagLine[] {
  const key = lineKey(line);
  if (!bag.some((item) => lineKey(item) === key)) return [...bag, line];
  return bag.map((item) =>
    lineKey(item) === key
      ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + line.quantity) }
      : item,
  );
}

export function setQuantity(bag: BagLine[], key: string, quantity: number): BagLine[] {
  if (quantity < 1) return bag.filter((item) => lineKey(item) !== key);
  return bag.map((item) =>
    lineKey(item) === key ? { ...item, quantity: Math.min(MAX_QUANTITY, quantity) } : item,
  );
}

export const countItems = (bag: BagLine[]) => bag.reduce((sum, line) => sum + line.quantity, 0);

export const bagTotal = (bag: BagLine[], currency: Currency) =>
  bag.reduce((sum, line) => sum + (findProduct(line.slug)?.price[currency] ?? 0) * line.quantity, 0);

export function formatPrice(amount: number, currency: Currency): string {
  return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Drops anything from storage that no longer makes sense. */
export function cleanBag(value: unknown): BagLine[] {
  if (!Array.isArray(value)) return [];
  return value.filter((line): line is BagLine => {
    if (typeof line !== "object" || line === null) return false;
    const { slug, size, quantity, measurements } = line as Record<string, unknown>;
    const goodSize =
      size === CUSTOM ? isComplete(measurements) : SIZES.some((option) => option.id === size);
    return (
      typeof slug === "string" &&
      findProduct(slug) !== undefined &&
      goodSize &&
      Number.isInteger(quantity) &&
      (quantity as number) >= 1 &&
      (quantity as number) <= MAX_QUANTITY
    );
  });
}
