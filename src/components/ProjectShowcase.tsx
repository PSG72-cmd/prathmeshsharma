import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/lib/data";

function Preview({ project }: { project: Project }) {
  const gallery = project.demo.find(block => block.type === "gallery");
  if (gallery) {
    const dashboard = gallery.images[0];
    return (
      <div className="blueprint-grid relative flex items-center bg-bg p-5 sm:p-9">
        <Image
          {...dashboard}
          alt={dashboard.alt}
          sizes="(min-width: 1024px) 550px, 90vw"
          className="w-full border border-border shadow-lg transition-transform duration-500 motion-safe:group-hover:-translate-y-1"
        />
      </div>
    );
  }
  const attendance = project.slug === "attendance-planner";
  if (!attendance && project.slug !== "financial-sentiment") return null;
  return (
    <div aria-hidden="true" className="blueprint-grid flex min-h-48 items-center justify-center gap-6 bg-bg px-5 py-7">
      {attendance ? (
        <>
          <svg viewBox="0 0 100 100" className="w-28 shrink-0 -rotate-90">
            <circle cx="50" cy="50" r="43" className="stroke-border" fill="none" strokeWidth="8" />
            <circle cx="50" cy="50" r="43" pathLength="100" strokeDasharray="80 100" className="stroke-accent" fill="none" strokeWidth="8" />
            <text x="50" y="57" textAnchor="middle" transform="rotate(90 50 50)" className="fill-text font-display text-xl">80%</text>
          </svg>
          <div><span className="eyebrow">Example</span><p className="mt-2 font-display text-xl text-text">32 of 40 classes</p><p className="text-sm">2 skips at a 75% target</p></div>
        </>
      ) : (
        <div className="max-w-xs text-center">
          <span className="eyebrow">Sample headline</span>
          <p className="my-3 font-display text-2xl leading-tight text-text">“Quarterly profits <em className="text-accent">rise</em> as costs <em className="text-accent">fall</em>.”</p>
          <span className="font-mono text-xs text-text-muted">Positive / Neutral / Negative</span>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const flagship = project.slug === "ccms";
  const path = `/projects/${project.slug}`;
  return (
    <article id={project.slug} className={`group relative isolate scroll-mt-24 overflow-hidden border border-border bg-surface transition-colors hover:border-accent focus-within:border-accent ${flagship ? "md:col-span-2 lg:grid lg:grid-cols-[1.2fr_1fr]" : "flex flex-col"}`}>
      <Preview project={project} />
      <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
        <p className="eyebrow text-accent">{project.category}</p>
        <h3 className={`mt-3 ${flagship ? "text-3xl sm:text-4xl" : "text-3xl"}`}>
          <Link className="after:absolute after:inset-0 hover:text-accent" href={path}>{project.name}</Link>
        </h3>
        <p className="mb-6 mt-3 leading-relaxed">{project.tagline}</p>
        <dl className="mt-auto flex flex-wrap gap-x-7 gap-y-3">
          {project.stats.map(stat => (
            <div key={stat.label}>
              <dt className="eyebrow">{stat.label}</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-text">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex w-full flex-wrap items-center gap-x-5 border-t border-border pt-2 font-mono text-xs">
          <span aria-hidden="true" className="mr-auto py-3 text-accent">Case study <span className="inline-block transition-transform motion-safe:group-hover:translate-x-1">→</span></span>
          {project.liveUrl && <a className="relative z-10 py-3 hover:text-accent" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
          {project.repoUrl && <a className="relative z-10 py-3 hover:text-accent" href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
        </div>
      </div>
    </article>
  );
}

export default function ProjectShowcase({ featured = false }: { featured?: boolean }) {
  const ordered = [...projects].sort((a, b) => Number(b.slug === "ccms") - Number(a.slug === "ccms"));
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {(featured ? ordered.slice(0, 3) : ordered).map(project => <ProjectCard key={project.slug} project={project} />)}
    </div>
  );
}
