"use client";
import { useState, useEffect } from "react";

/** SSR-safe media query hook. Returns false on server + first paint, then hydrates. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = () => setMatches(mql.matches);
    handler();
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

/** Convenience: true when viewport <= 768px */
export function useIsMobile(): boolean {
  return useMediaQuery("(max-width: 768px)");
}
