import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import ProjectDemo from "@/components/ProjectDemo";
import Button from "@/components/Button";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = await getProject(props);
  return {
    title: project.name,
    description: project.tagline,
    openGraph: {
      title: `${project.name} · Prathmesh Sharma`,
      description: project.tagline,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function CaseStudy(props: Props) {
  const project = await getProject(props);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="mx-auto max-w-6xl px-6 py-12 md:px-8 md:py-20">
      <Link href={`/projects#${project.slug}`} className="font-mono text-sm text-accent hover:underline">← All projects</Link>
      <p className="eyebrow mb-4 mt-10">{project.role}</p>
      <h1 className="max-w-5xl text-4xl sm:text-6xl lg:text-7xl">{project.name}</h1>
      <p className="mt-6 max-w-2xl text-lg">{project.tagline}</p>
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Button href={`/playground#${project.slug}`} variant="filled">Try experiment →</Button>
        {project.liveUrl && <Button href={project.liveUrl} variant="outline" external>Live app ↗</Button>}
        {project.repoUrl && <Button href={project.repoUrl} variant="outline" external>Source ↗</Button>}
      </div>
      <div className="my-12 grid gap-8 border-y border-border py-10 md:grid-cols-2">
        <section><h2 className="mb-3 text-3xl">The problem</h2><p>{project.problem}</p></section>
        <section>
          <h2 className="mb-3 text-3xl">What worked</h2>
          <p>{project.result}</p>
          {project.slug === "ccms" && (
            <div className="mt-4 flex flex-wrap gap-5 text-sm text-accent underline">
              <a href={`${project.repoUrl}/blob/main/backend/tests/test_bookings.py`}>Booking test ↗</a>
              <a href={`${project.repoUrl}/blob/main/reports/backend_report.md`}>215-test report ↗</a>
            </div>
          )}
          {project.slug === "financial-sentiment" && (
            <a className="mt-4 inline-block text-sm text-accent underline" href={`${project.repoUrl}#readme`}>Model results ↗</a>
          )}
        </section>
      </div>
      <section>
        <h2 className="text-3xl">How it works</h2>
        <ol className="blueprint-grid my-6 grid gap-6 border border-border p-5 sm:p-7 md:grid-cols-4">
          {project.flow.map((step, i) => (
            <li key={step} className="relative flex items-center justify-center border border-border bg-surface p-4 text-center font-mono text-sm text-text">
              {step}
              {i < project.flow.length - 1 && <span aria-hidden="true" className="absolute top-full rotate-90 text-accent md:left-full md:top-auto md:w-6 md:rotate-0">→</span>}
            </li>
          ))}
        </ol>
        <p className="max-w-3xl border-l-2 border-accent pl-5 text-lg">{project.decision}</p>
      </section>
      <section className="mt-12 grid gap-8 md:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="mb-5 text-3xl">What I built</h2>
          <ul className="space-y-4">
            {project.description.map(line => <li key={line} className="flex gap-3"><span aria-hidden="true" className="text-accent">—</span>{line}</li>)}
          </ul>
        </div>
        <div className="self-start border border-border bg-surface p-6">
          <h3 className="eyebrow mb-4">Stack</h3>
          <p className="leading-loose">{project.stack.join(" · ")}</p>
          <h3 className="eyebrow mb-3 mt-6">What I’d try next</h3>
          <p>{project.next}</p>
        </div>
      </section>
      <ProjectDemo project={project} />
      <div className="mt-16 flex flex-wrap justify-between gap-5 border-t border-border pt-8">
        <Link className="text-accent hover:underline" href="/contact">Get in touch</Link>
        <Link className="text-accent hover:underline" href={`/projects/${next.slug}`}>Next: {next.name} →</Link>
      </div>
    </article>
  );
}
