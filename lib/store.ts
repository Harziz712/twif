"use client";

import { useSyncExternalStore } from "react";
import { cleanBag, type BagLine, type Currency } from "./bag";
import { cleanMeasurements, type Measurements } from "./fit";

/**
 * A value shared across the page and remembered in this browser. The server
 * always renders the starting value, so pages load without a mismatch.
 */
function createStore<T>(key: string, initial: T, clean: (value: unknown) => T) {
  const listeners = new Set<() => void>();
  let current: T | undefined;

  const read = (): T => {
    if (current === undefined) {
      try {
        const raw = localStorage.getItem(key);
        current = raw === null ? initial : clean(JSON.parse(raw));
      } catch {
        current = initial;
      }
    }
    return current;
  };

  const subscribe = (listener: () => void) => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key) return;
      current = undefined;
      listener();
    };
    listeners.add(listener);
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  };

  const set = (change: (value: T) => T) => {
    current = change(read());
    try {
      localStorage.setItem(key, JSON.stringify(current));
    } catch {
      // Storage is blocked, so the value lasts until the page closes.
    }
    listeners.forEach((listener) => listener());
  };

  const useStore = () => useSyncExternalStore(subscribe, read, () => initial);

  return [useStore, set] as const;
}

export const [useBag, updateBag] = createStore<BagLine[]>("twif:bag", [], cleanBag);

export const [useCurrency, updateCurrency] = createStore<Currency>("twif:currency", "NGN", (value) =>
  value === "USD" ? "USD" : "NGN",
);

/** Only what the visitor has actually measured. */
export const [useSavedFit, updateFit] = createStore<Partial<Measurements>>("twif:fit", {}, cleanMeasurements);

const noChange = () => () => {};

/** False while the server's version of the page is showing. */
export const useReady = () =>
  useSyncExternalStore(
    noChange,
    () => true,
    () => false,
  );
