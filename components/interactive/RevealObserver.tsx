"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/use-scroll-frame";

/** Tambah .is-in ke .reveal / [data-observe] saat masuk viewport. */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, [data-observe]");
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
