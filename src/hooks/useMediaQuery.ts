"use client";

import { useSyncExternalStore } from "react";

/** Lê uma media query no cliente. No servidor retorna `serverValue`. */
export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");
