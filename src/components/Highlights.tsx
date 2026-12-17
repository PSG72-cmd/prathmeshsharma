"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const highlights = [
  { value: 50, suffix: "+", label: "Planner users", slug: "attendance-planner" },
  { value: 92, label: "Club API endpoints", slug: "ccms" },
  { value: 215, label: "Backend tests", slug: "ccms" },
  { value: 6051, label: "Financial texts", slug: "financial-sentiment" },
];

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      element.getBoundingClientRect().top < window.innerHeight) return;

    // Never reset numbers already visible when the server-rendered page hydrates.
    const format = new Intl.NumberFormat("en-US");
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const progress = Math.min(1, Math.max(0, (now - start) / 600));
        if (element) element.textContent = format.format(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={ref}>{value.toLocaleString("en-US")}</span>;
}

export default function Highlights() {
  return (
    <div className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-6 py-7 md:grid-cols-4 md:px-8">
        {highlights.map(({ value, label, slug, suffix }) => (
          <Link key={label} href={`/projects/${slug}`} prefetch={false} aria-label={`${value}${suffix ?? ""} ${label}`}
            className="group border-border pl-4 even:border-l md:border-l md:pl-7 first:pl-0 first:border-l-0 max-md:odd:pl-0">
            <span className="font-display text-3xl tabular-nums text-text group-hover:text-accent sm:text-4xl">
              <Counter value={value} />{suffix}
            </span>
            <span className="eyebrow mt-1 block">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
