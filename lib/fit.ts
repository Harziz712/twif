export const MEASURES = [
  { id: "chest", label: "Chest", min: 34, max: 52, how: "Go around the widest part, under your arms. Breathe normally." },
  { id: "waist", label: "Waist", min: 28, max: 48, how: "Go around where your trousers sit, with one finger under the tape." },
  { id: "shoulder", label: "Shoulders", min: 15, max: 23, how: "Go straight across your back, from one shoulder bone to the other." },
  { id: "sleeve", label: "Sleeve", min: 22, max: 29, how: "Go from the shoulder bone to the wrist, with your arm slightly bent." },
] as const;

export type MeasureId = (typeof MEASURES)[number]["id"];
/** All in inches. */
export type Measurements = Record<MeasureId, number>;

const TYPICAL: Measurements = { chest: 41, waist: 34, shoulder: 18, sleeve: 25 };

/** Starting points for the sliders. A waist is guessed from the chest if known. */
export function withStartingPoints(known: Partial<Measurements> | null): Measurements {
  const chest = known?.chest ?? TYPICAL.chest;
  const waist = Math.min(48, Math.max(28, chest - 7));
  return { ...TYPICAL, waist, ...known };
}

export const SIZES = [
  { id: "S", chest: 38, waist: 32 },
  { id: "M", chest: 41, waist: 35 },
  { id: "L", chest: 44, waist: 38 },
  { id: "XL", chest: 47, waist: 41 },
  { id: "XXL", chest: 50, waist: 45 },
] as const;

export const CUSTOM = "Made to measure";

/**
 * The smallest size that fits, or made to measure. The waist only counts once
 * it has been measured, so a guess never changes the answer.
 */
export function sizeFor({ chest, waist = 0 }: { chest: number; waist?: number }): string {
  return SIZES.find((size) => chest <= size.chest && waist <= size.waist)?.id ?? CUSTOM;
}

/** Keeps only believable measurements from anything found in storage. */
export function cleanMeasurements(value: unknown): Partial<Measurements> {
  if (typeof value !== "object" || value === null) return {};
  const record = value as Record<string, unknown>;
  return Object.fromEntries(
    MEASURES.filter(({ id, min, max }) => {
      const n = record[id];
      return typeof n === "number" && n >= min && n <= max;
    }).map(({ id }) => [id, record[id]]),
  );
}

export const isComplete = (value: unknown): value is Measurements =>
  Object.keys(cleanMeasurements(value)).length === MEASURES.length;

// Width of the headline at 700 weight for each Archivo width setting, relative
// to its widest. Lets the headline's edge follow the tape exactly.
const WIDTHS: [setting: number, width: number][] = [
  [62, 0.532],
  [75, 0.613],
  [87, 0.688],
  [100, 0.77],
  [112, 0.881],
  [125, 1],
];

export const NARROWEST = WIDTHS[0][1];

/** Turns a position on the tape (0 to 1) into a font width setting. */
export function widthSetting(position: number): number {
  const target = NARROWEST + Math.min(1, Math.max(0, position)) * (1 - NARROWEST);
  for (let i = 1; i < WIDTHS.length; i += 1) {
    const [fromSetting, fromWidth] = WIDTHS[i - 1];
    const [toSetting, toWidth] = WIDTHS[i];
    if (target <= toWidth) {
      return fromSetting + ((target - fromWidth) / (toWidth - fromWidth)) * (toSetting - fromSetting);
    }
  }
  return 125;
}
