"use client";

import type { ReactNode } from "react";

export default function Hero({ children }: { children: ReactNode }) {
  return (
    <section
      className="relative blueprint-grid hero-vignette"
      onPointerMove={event => {
        if (event.pointerType !== "mouse" || !document.documentElement.classList.contains("dark") ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const section = event.currentTarget;
        const { left, top } = section.getBoundingClientRect();
        section.style.setProperty("--light-x", `${event.clientX - left}px`);
        section.style.setProperty("--light-y", `${event.clientY - top}px`);
      }}
      onPointerLeave={event => {
        event.currentTarget.style.removeProperty("--light-x");
        event.currentTarget.style.removeProperty("--light-y");
      }}
    >
      {children}
    </section>
  );
}
