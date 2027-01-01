import Link from "next/link";
import { solvedProblems } from "@/lib/data";

export default function SolvedProblems() {
  return (
    <section aria-labelledby="solved-problems">
      <h2 id="solved-problems" className="mb-8">Problems I&apos;ve solved</h2>
      <div className="grid gap-5 lg:grid-cols-3">
        {solvedProblems.map(({ slug, problem, approach, result }) => (
          <article key={slug} className="flex flex-col border border-border bg-surface p-6 sm:p-8">
            <p className="eyebrow text-accent">Problem</p>
            <h3 className="mt-2 text-2xl leading-snug">{problem}</h3>
            <p className="eyebrow mb-2 mt-6">What I did</p>
            <p className="mb-6">{approach}</p>
            <div className="mt-auto border-t border-border pt-5">
              <p className="eyebrow text-accent">Result</p>
              <p className="mt-2 text-text">{result}</p>
            </div>
            <Link href={`/projects/${slug}`} prefetch={false}
              className="mt-4 inline-flex min-h-11 items-center self-start font-mono text-sm text-accent hover:underline">
              Read case study →<span className="sr-only"> {problem}</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
