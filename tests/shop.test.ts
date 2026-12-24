import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { addLine, bagTotal, cleanBag, countItems, formatPrice, lineKey, setQuantity, type BagLine } from "../lib/bag";
import { CUSTOM, cleanMeasurements, isComplete, sizeFor, widthSetting, withStartingPoints } from "../lib/fit";
import { PRODUCTS } from "../lib/products";

const FULL = { chest: 41, waist: 34, shoulder: 18, sleeve: 25 };
const suit: BagLine = { slug: "marigold-suit", size: "L", quantity: 1 };

describe("sizing", () => {
  it("goes up a size when the waist needs it", () => {
    expect(sizeFor({ chest: 38, waist: 32 })).toBe("S");
    expect(sizeFor({ chest: 38.5, waist: 32 })).toBe("M");
    expect(sizeFor({ chest: 38, waist: 40 })).toBe("XL");
  });
  it("suggests made to measure beyond the largest size", () => {
    expect(sizeFor({ chest: 52, waist: 36 })).toBe(CUSTOM);
  });
  it("stretches the headline steadily across the tape", () => {
    expect(widthSetting(0)).toBe(62);
    expect(widthSetting(1)).toBeCloseTo(125);
    const steps = Array.from({ length: 19 }, (_, i) => widthSetting(i / 18));
    expect(steps.every((step, i) => i === 0 || step > steps[i - 1])).toBe(true);
  });
  it("ignores the waist until it is measured", () => {
    expect(sizeFor({ chest: 34 })).toBe("S");
    expect(withStartingPoints({ chest: 50 }).waist).toBe(43);
    expect(withStartingPoints({ chest: 50, waist: 36 }).waist).toBe(36);
  });
  it("drops damaged measurements", () => {
    expect(isComplete(FULL)).toBe(true);
    expect(isComplete({ chest: 40 })).toBe(false);
    expect(cleanMeasurements({ chest: 400, waist: 34, extra: 1 })).toEqual({ waist: 34 });
    expect(cleanMeasurements(null)).toEqual({});
  });
});

describe("bag", () => {
  it("merges the same item and keeps different sizes apart", () => {
    const bag = addLine(addLine(addLine([], suit), suit), { ...suit, size: "M" });
    expect(bag.map((line) => line.quantity)).toEqual([2, 1]);
    expect(countItems(bag)).toBe(3);
  });
  it("keeps made-to-measure items apart when the numbers differ", () => {
    const custom = { ...suit, size: CUSTOM, measurements: FULL };
    const bag = addLine([custom], { ...custom, measurements: { ...FULL, waist: 36 } });
    expect(bag).toHaveLength(2);
  });
  it("limits quantity and removes at zero", () => {
    expect(setQuantity([suit], lineKey(suit), 50)[0].quantity).toBe(9);
    expect(setQuantity([suit], lineKey(suit), 0)).toEqual([]);
  });
  it("totals in either currency", () => {
    expect(bagTotal([{ ...suit, quantity: 2 }], "NGN")).toBe(570000);
    expect(formatPrice(570000, "NGN")).toBe("₦570,000");
    expect(formatPrice(bagTotal([suit], "USD"), "USD")).toBe("$195");
  });
  it("throws away broken saved data", () => {
    expect(cleanBag("nope")).toEqual([]);
    expect(cleanBag([suit, { ...suit, slug: "gone" }, { ...suit, quantity: -1 }, { ...suit, size: CUSTOM }, null])).toEqual([suit]);
  });
});

describe("products", () => {
  it("have unique links and photos that exist", () => {
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(PRODUCTS.length);
    for (const photo of PRODUCTS.flatMap((p) => p.photos)) expect(existsSync(`public${photo.src}`)).toBe(true);
  });
});
