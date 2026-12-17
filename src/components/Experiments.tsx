"use client";

import { useState } from "react";
import { buttonClasses } from "./Button";

export function AttendanceDemo() {
  const [fields, setFields] = useState({ attended: "32", total: "40", target: "75" });
  const attended = Number(fields.attended);
  const total = Number(fields.total);
  const target = Number(fields.target);
  const valid = Object.values(fields).every(value => /^\d{1,5}$/.test(value)) &&
    total > 0 && attended <= total && target >= 1 && target <= 100;
  const balance = attended * 100 - target * total;
  const skips = Math.floor(balance / target);
  const needed = Math.ceil(-balance / (100 - target));
  const result = !valid ? "Enter whole numbers. Attended must not exceed total, total must be positive and the target must be 1–100%."
    : balance >= 0 ? `You can miss ${skips} more ${skips === 1 ? "class" : "classes"} and stay at or above ${target}%.`
    : target === 100 ? "After missing a class, you can approach 100% but cannot reach it this term."
    : `Attend the next ${needed} ${needed === 1 ? "class" : "classes"} to reach ${target}%.`;

  return (
    <div className="lab-panel">
      <div className="grid grid-cols-3 gap-3">
        {(["attended", "total", "target"] as const).map(key => (
          <label className="min-w-0 text-sm text-text" key={key}>
            {key === "target" ? "Target %" : key === "total" ? "Total" : "Attended"}
            <input type="text" inputMode="numeric" maxLength={5} className="lab-field" value={fields[key]}
              onChange={event => setFields({ ...fields, [key]: event.target.value })} />
          </label>
        ))}
      </div>
      <div className="mt-6" role="status">
        {valid && <p className="mb-2 font-display text-4xl text-accent">{(100 * attended / total).toFixed(2)}%</p>}
        <p>{result}</p>
      </div>
    </div>
  );
}

const positive = ["gain", "gains", "growth", "rose", "rise", "rises", "surge", "profit", "profits", "beat", "beats", "record"];
const negative = ["loss", "losses", "miss", "misses", "fell", "fall", "falls", "decline", "debt", "drop", "drops", "warning"];

export function SentimentDemo() {
  const [headline, setHeadline] = useState("Company profits rise as sales beat expectations");
  const words = headline.toLowerCase().match(/[a-z]+/g) ?? [];
  const plus = words.filter(word => positive.includes(word));
  const minus = words.filter(word => negative.includes(word));
  const score = plus.length - minus.length;
  return (
    <div className="lab-panel">
      <label className="text-text">Financial headline
        <textarea className="lab-field" rows={2} maxLength={240} value={headline} onChange={event => setHeadline(event.target.value)} />
      </label>
      <div role="status" className="mt-5">
        <p className="font-display text-3xl text-accent">{!plus.length && !minus.length ? "No matches" : score > 0 ? "Positive" : score < 0 ? "Negative" : "Neutral"}</p>
        <p className="mt-2 text-sm">+1 each: {plus.join(", ") || "—"} · −1 each: {minus.join(", ") || "—"}</p>
      </div>
      <p className="mt-5 text-sm">Try “Debt falls”. Word counts alone miss the context. This is a small rule-based example, not the trained classifier or a market forecast.</p>
    </div>
  );
}

const tickets = [
  { text: "I can’t reset my password.", team: "Accounts" },
  { text: "The whole office has lost Wi-Fi.", team: "Network" },
  { text: "My laptop screen is flickering.", team: "Hardware" },
];

export function RoutingDemo() {
  const [answers, setAnswers] = useState<string[]>([]);
  const points = answers.reduce((sum, answer, i) => sum + (answer === tickets[i].team ? 1 : -1), 0);
  const ticket = tickets[answers.length];
  const last = tickets[answers.length - 1];
  return (
    <div className="lab-panel">
      <div aria-live="polite">
        <p className="eyebrow">Reward: {points} · {answers.length}/{tickets.length} routed</p>
        {last && <p className="mt-3">{answers.at(-1) === last.team ? "Correct (+1)." : `Expected ${last.team} (−1).`}</p>}
        <p className="my-5 font-display text-2xl text-text">{ticket?.text ?? "Episode complete"}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {ticket ? tickets.map(({ team }) => (
          <button key={team} className={buttonClasses("outline")} onClick={() => setAnswers([...answers, team])}>{team}</button>
        )) : <button className={buttonClasses("filled")} onClick={() => setAnswers([])}>Try again</button>}
      </div>
    </div>
  );
}

export function MemoryDemo() {
  const [remember, setRemember] = useState(true);
  return (
    <div className="lab-panel">
      <p className="eyebrow">Example request</p>
      <p className="my-3 font-display text-2xl text-text">“How should I catch up with Sam this week?”</p>
      <label className="flex min-h-11 cursor-pointer items-center gap-3">
        <input type="checkbox" className="h-5 w-5 accent-accent" checked={remember} onChange={e => setRemember(e.target.checked)} />
        Include memory: Sam plays chess on Saturdays.
      </label>
      <p role="status" className="mt-4 border-l-2 border-accent pl-4">
        {remember ? "Invite Sam to play a game on Saturday, then grab coffee after." : "Ask Sam when they’re free for coffee this week."}
      </p>
      <p className="mt-5 text-sm">Scripted comparison. No Gemini calls or personal data storage.</p>
    </div>
  );
}
