
import { useCallback, useEffect, useState } from "react";

/**
 * Form state kept in sessionStorage: it survives a reload or moving between tools, stays in
 * this browser tab and is erased when the tab closes. Nothing is sent to the server.
 */
export function useSessionState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  // State, not a ref: the save effect must skip the mount pass, or it would overwrite the stored form.
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      // Unreadable storage: start empty.
    }
    setLoaded(true);
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable: the form still works for this page view.
    }
  }, [key, value, loaded]);

  const reset = useCallback(() => {
    setValue(initial);
    try {
      window.sessionStorage.removeItem(key);
    } catch {
      // nothing to remove
    }
    // `initial` is a constant per tool
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, setValue, reset] as const;
}
