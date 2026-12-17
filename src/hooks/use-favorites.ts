
import { useCallback, useSyncExternalStore } from "react";

const KEY = "mfc-caninde:favoritos";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: { raw: string | null; list: string[] } = { raw: null, list: EMPTY };

function read(): string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cache.raw) return cache.list;
  let list: string[] = EMPTY;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) list = parsed.filter((v): v is string => typeof v === "string");
  } catch {
    list = EMPTY;
  }
  cache = { raw, list };
  return list;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Favorite tool slugs kept in this browser only (visitors have no account yet). */
export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, read, () => EMPTY);

  const toggle = useCallback((slug: string): boolean => {
    const current = read();
    const adding = !current.includes(slug);
    const next = adding ? [...current, slug] : current.filter((s) => s !== slug);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      return !adding;
    }
    listeners.forEach((listener) => listener());
    return adding;
  }, []);

  return { favorites, toggle };
}
