"use client";

import { useSyncExternalStore } from "react";

/**
 * Sinaliza quando o preloader terminou, para o hero começar a revelar o título
 * no momento certo. Store mínima, sem dependências.
 */
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => done,
    () => false,
  );
}
