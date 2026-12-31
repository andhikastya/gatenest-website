"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Tahun berjalan; server merender tahun build, browser memperbarui. */
export function CurrentYear({ fallback = 2026 }: { fallback?: number }) {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => fallback);
  return <>{year}</>;
}
