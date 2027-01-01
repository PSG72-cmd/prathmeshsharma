"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { astar } from "@/lib/astar";
import { buttonClasses } from "./Button";

const width = 12;
const height = 8;
const cells = Array.from({ length: width * height }, (_, i) => i);
const start = 6 * width + 1;
const goal = width + 10;
const initialWalls = new Set([4, 16, 28, 40, 52, 64, 31, 43, 55, 67, 79, 91]);

function Robot() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4/5 max-w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 3v4M10 3h4M2 12v4m20-4v4" />
      <rect x="5" y="7" width="14" height="13" rx="3" />
      <path d="M10 12v2m4-2v2" />
    </svg>
  );
}

export default function PathPlannerDemo() {
  const [walls, setWalls] = useState(initialWalls);
  const [route, setRoute] = useState<ReturnType<typeof astar> | null>(null);
  const [step, setStep] = useState(0);
  const [focus, setFocus] = useState(start);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const total = route ? route.explored.length + route.path.length : 0;
  const running = step < total;
  const explored = new Set(route?.explored.slice(0, step));
  const trail = route ? route.path.slice(0, Math.max(0, step - route.explored.length)) : [];
  const robot = trail.at(-1) ?? start;

  useEffect(() => {
    if (!route || !running) return;
    const delay = step < route.explored.length ? 18 : 95;
    const timer = window.setTimeout(() => setStep(step + 1), delay);
    return () => window.clearTimeout(timer);
  }, [route, running, step]);

  function findPath() {
    const result = astar(width, height, start, goal, walls);
    const skip = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRoute(result);
    setStep(skip ? result.explored.length + result.path.length : 0);
  }

  function edit(next: Set<number>) {
    setRoute(null);
    setStep(0);
    setWalls(next);
  }

  function toggle(cell: number) {
    if (cell === start || cell === goal) return;
    const next = new Set(walls);
    if (next.has(cell)) next.delete(cell);
    else next.add(cell);
    edit(next);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, cell: number) {
    const x = cell % width;
    const moves: Record<string, number> = {
      ArrowLeft: x > 0 ? -1 : 0,
      ArrowRight: x < width - 1 ? 1 : 0,
      ArrowUp: -width,
      ArrowDown: width,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    buttons.current[cell + moves[event.key]]?.focus();
  }

  const status = !route ? "Ready to plan."
    : running ? (step < route.explored.length ? "Exploring cells…" : "Following the path…")
    : !route.path.length ? "No path: the goal is blocked"
    : `Path length: ${route.path.length - 1} moves · ${route.explored.length} cells explored`;

  return (
    <div className="lab-panel">
      <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <span>Start (S)</span><span>Goal (G)</span>
        <span className="flex items-center gap-2"><span className="h-3 w-3 bg-text-muted" />Wall</span>
        <span className="flex items-center gap-2"><span className="h-3 w-3 bg-accent/20" />Explored</span>
        <span className="flex items-center gap-2"><span className="h-3 w-3 bg-accent" />Path</span>
      </div>
      <div role="group" aria-label="Robot path planner" aria-describedby="planner-help"
        className="-mx-3 grid grid-cols-12 border border-border bg-border sm:mx-0">
        {cells.map(cell => {
          const fixed = cell === start || cell === goal;
          const wall = walls.has(cell);
          const onPath = trail.includes(cell);
          const label = cell === start ? "start" : cell === goal ? "goal" : wall ? "wall"
            : onPath ? "path" : explored.has(cell) ? "explored" : "empty";
          const color = robot === cell || onPath ? "bg-accent text-bg"
            : fixed ? "bg-surface text-accent ring-2 ring-inset ring-accent"
            : wall ? "bg-text-muted" : explored.has(cell) ? "bg-accent/20" : "bg-bg";
          return (
            <button key={cell} type="button"
              ref={node => { buttons.current[cell] = node; }}
              aria-label={`Row ${Math.floor(cell / width) + 1}, column ${cell % width + 1}: ${label}${cell === robot ? ", robot" : ""}`}
              aria-disabled={fixed}
              aria-pressed={fixed ? undefined : wall}
              tabIndex={focus === cell ? 0 : -1}
              onFocus={() => setFocus(cell)}
              onKeyDown={event => navigate(event, cell)}
              onClick={() => toggle(cell)}
              className={`relative grid aspect-square min-w-0 touch-manipulation place-items-center border border-border font-mono text-sm focus-visible:z-10 focus-visible:outline-text ${color} ${fixed ? "cursor-default" : "hover:ring-2 hover:ring-inset hover:ring-accent"}`}
            >
              {cell === robot ? <Robot /> : cell === start ? "S" : cell === goal ? "G" : null}
            </button>
          );
        })}
      </div>
      <p id="planner-help" className="mt-4 text-sm">Tap a cell to toggle a wall, or use the arrow keys and Space. The robot starts at the lower left.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={findPath} disabled={running} className={`${buttonClasses("filled")} disabled:cursor-wait disabled:opacity-60`}>Find path</button>
        <button type="button" onClick={() => edit(initialWalls)} className={buttonClasses("outline")}>Reset</button>
      </div>
      <p role="status" className="mt-4 font-mono text-sm text-text">{status}</p>
    </div>
  );
}
