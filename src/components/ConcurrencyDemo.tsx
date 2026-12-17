"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { buttonClasses } from "@/components/Button";

const TOTAL = 50;

type Phase = "idle" | "running" | "done";
type Outcome = "pending" | "confirmed" | "rejected";

function shuffledIndices(n: number) {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function ConcurrencyDemo() {
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const targetRef = useRef<HTMLSpanElement>(null);

  const [phase, setPhase] = useState<Phase>("idle");
  const [runId, setRunId] = useState(0);
  const [winner, setWinner] = useState<number | null>(null);
  const [offsets, setOffsets] = useState<{ x: number; y: number }[]>([]);
  const [delays, setDelays] = useState<number[]>([]);
  const [outcomes, setOutcomes] = useState<Outcome[]>(() =>
    Array(TOTAL).fill("pending")
  );

  const confirmed = outcomes.filter((o) => o === "confirmed").length;
  const rejected = outcomes.filter((o) => o === "rejected").length;

  useEffect(() => {
    if (phase === "running" && confirmed + rejected === TOTAL) {
      setPhase("done");
    }
  }, [phase, confirmed, rejected]);

  const send = () => {
    if (phase !== "idle") return;
    const target = targetRef.current?.getBoundingClientRect();
    if (!target) return;
    const tx = target.left + target.width / 2;
    const ty = target.top + target.height / 2;

    const nextOffsets = dotRefs.current.map((el) => {
      const r = el?.getBoundingClientRect();
      if (!r) return { x: 0, y: 0 };
      return { x: tx - (r.left + r.width / 2), y: ty - (r.top + r.height / 2) };
    });

    const order = shuffledIndices(TOTAL);
    const nextDelays: number[] = Array(TOTAL).fill(0);
    order.forEach((dot, rank) => {
      nextDelays[dot] = rank * 0.03;
    });
    const nextWinner = order[0];

    setOffsets(nextOffsets);
    setDelays(nextDelays);
    setWinner(nextWinner);
    setRunId((id) => id + 1);

    if (reduceMotion) {
      setOutcomes(
        Array.from({ length: TOTAL }, (_, i) =>
          i === nextWinner ? "confirmed" : "rejected"
        )
      );
      setPhase("done");
    } else {
      setOutcomes(Array(TOTAL).fill("pending"));
      setPhase("running");
    }
  };

  const reset = () => {
    if (phase === "idle") return;
    setPhase("idle");
    setWinner(null);
    setOffsets([]);
    setOutcomes(Array(TOTAL).fill("pending"));
    setRunId((id) => id + 1);
  };

  const resolve = (i: number) => {
    setOutcomes((prev) => {
      if (prev[i] !== "pending") return prev;
      const next = [...prev];
      next[i] = i === winner ? "confirmed" : "rejected";
      return next;
    });
  };

  const dotAnimation = (i: number) => {
    const off = offsets[i];
    if (phase === "idle" || !off || outcomes[i] === "confirmed") {
      return { x: 0, y: 0 };
    }
    if (i === winner) return { x: off.x, y: off.y };
    if (reduceMotion) return { x: 0, y: 0 };
    return { x: [0, off.x, 0], y: [0, off.y, 0] };
  };

  const dotTransition = (i: number) => {
    if (phase === "idle" || reduceMotion || outcomes[i] === "confirmed") {
      return { duration: 0 };
    }
    return {
      duration: i === winner ? 0.45 : 0.9,
      delay: delays[i] ?? 0,
      ease: [0.16, 1, 0.3, 1] as const,
    };
  };

  const dotClass = (o: Outcome) =>
    o === "confirmed"
      ? "invisible"
      : o === "rejected"
        ? "bg-transparent border-text-dim"
        : "bg-text-dim border-text-dim";

  const sendDisabled = phase !== "idle";
  const resetDisabled = phase === "idle";
  const disabledClasses =
    "aria-disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:hover:translate-y-0";

  return (
    <div className="border border-border bg-surface p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center gap-8">
        <div
          className="grid grid-cols-10 gap-1.5 sm:gap-2 w-max"
          aria-hidden="true"
        >
          {Array.from({ length: TOTAL }, (_, i) => (
            <motion.span
              key={`${runId}-${i}`}
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              className={`block w-3 h-3 rounded-full border ${dotClass(outcomes[i])}`}
              animate={dotAnimation(i)}
              transition={dotTransition(i)}
              onAnimationComplete={() => {
                if (phase === "running") resolve(i);
              }}
            />
          ))}
        </div>

        <div className="border border-border bg-bg px-6 py-4 sm:w-56">
          <p className="font-mono text-[11px] tracking-wider text-text-dim">
            TENNIS 1, 6:00 PM SLOT
          </p>
          <span
            ref={targetRef}
            className={`block w-3 h-3 my-3 rounded-full border ${
              confirmed === 1
                ? "bg-accent border-accent"
                : "border-dashed border-text-dim"
            }`}
            aria-hidden="true"
          />
          <p className="text-text-muted text-sm">
            {confirmed === 1 && winner !== null
              ? `Booked by request ${winner + 1}`
              : "Open"}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-8">
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={send}
            aria-disabled={sendDisabled}
            className={`${buttonClasses("filled")} ${disabledClasses}`}
          >
            Simulate 50 requests
          </button>
          <button
            type="button"
            onClick={reset}
            aria-disabled={resetDisabled}
            className={`${buttonClasses("outline")} ${disabledClasses}`}
          >
            Reset
          </button>
        </div>
        <p className="font-mono text-[11px] tracking-wider text-text-muted">
          <span className="text-accent">{confirmed}</span> confirmed,{" "}
          {rejected} rejected
          {rejected > 0 && (
            <span className="block mt-1 text-text-dim">
              Rejected reason: slot already booked
            </span>
          )}
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        {phase === "done"
          ? `${TOTAL} requests sent. ${confirmed} confirmed, ${rejected} rejected: slot already booked.`
          : ""}
      </p>

      <p className="text-text-muted text-sm leading-relaxed mt-6">
        In the real system this is enforced by a database constraint and tested
        with 50 concurrent threads.
      </p>
    </div>
  );
}
