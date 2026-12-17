import Image from "next/image";
import portrait from "./portrait.webp";
import Link from "next/link";
import Button from "@/components/Button";
import Hero from "@/components/Hero";
import ProjectShowcase from "@/components/ProjectShowcase";
import Highlights from "@/components/Highlights";
import SectionReveal, { RevealItem } from "@/components/SectionReveal";
import { skills, currentlyExploring } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* ─── 1. Hero ──────────────────────────────────────────────────────── */}
      <Hero>
        <div className="corner-brackets mx-auto max-w-6xl px-6 py-14 md:px-8 md:py-20 lg:py-24">
          <div className="grid items-center gap-12 md:grid-cols-[1.6fr_1fr]">
            <div>
              <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-accent" />AI/ML & full-stack developer</p>
              <h1 className="mt-5 text-[clamp(2.6rem,11vw,6.5rem)] leading-[0.99] tracking-[-0.045em] md:text-[clamp(3rem,7.7vw,6.5rem)]">
                Prathmesh <span className="block text-accent">Sharma</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed md:text-lg">
                I build web apps and machine learning systems. I turned a class assignment into a planner used by 50+ students and led the backend for a sports club platform built in 24 hours.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="/projects" variant="filled">View my work →</Button>
                <a className="inline-flex min-h-11 items-center border-b border-accent font-mono text-xs uppercase tracking-wider text-text hover:text-accent" href="/resume.pdf" download="Prathmesh_Sharma_Resume.pdf">Download résumé ↓</a>
              </div>
            </div>

            {/* Profile Card — Clean photo and simple caption without HUD gimmicks */}
            <div className="flex justify-center md:justify-end">
              <div className="portrait w-full max-w-[300px] md:max-w-[365px] border border-border bg-surface p-4 corner-brackets relative">
                {/* Photo frame */}
                <div className="relative aspect-square w-full overflow-hidden border border-border bg-bg/50">
                  <Image
                    src={portrait}
                    alt="Prathmesh Sharma"
                    fill
                    unoptimized
                    className="object-cover object-center saturate-[.72] hover:saturate-100 transition-all duration-500"
                    priority
                  />
                </div>

                {/* Simple caption */}
                <div className="mt-3.5 flex items-center justify-between font-mono text-[11px] tracking-wider">
                  <span className="text-text font-medium">AHMEDABAD, IN</span>
                  <span className="text-text-dim">CSE / 2028</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Hero>
      <Highlights />

      {/* ─── 2. Featured Work (Bento Grid) ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 md:px-8 py-16 md:py-24">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow mb-3">Selected projects / 2024–2026</p><h2>Featured work</h2></div>
          <Link className="py-2 font-mono text-sm text-accent hover:underline" href="/projects">All projects →</Link>
        </div>
        <ProjectShowcase featured />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-6 border border-border bg-surface p-6 sm:p-9">
          <div><h3>Engineering playground</h3><p className="mt-2">Race 50 booking requests, plan attendance or score a headline.</p></div>
          <Button href="/playground" variant="outline">Try the demos →</Button>
        </div>
      </section>

      {/* ─── 3. Systems / Capabilities ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 md:px-8 py-16 md:py-24 border-t border-border">
        <SectionReveal>
          <h2 className="font-display text-text mb-2">Tools I use</h2>
          <p className="font-mono text-[11px] tracking-[0.15em] text-text-dim mb-12">
            CAPABILITIES BY DOMAIN
          </p>
        </SectionReveal>

        {/* Core production domains */}
        <SectionReveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skills.map((category, i) => (
            <RevealItem key={category.label} index={i}>
              <div className="border border-border bg-surface p-6 md:p-8 corner-brackets h-full">
                <h3 className="font-mono text-[12px] tracking-[0.2em] text-accent mb-4">
                  {category.label}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="chevron-item font-mono text-[12px] tracking-wider text-text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </SectionReveal>

        {/* Clearly labeled "Currently Exploring" sub-strip */}
        <SectionReveal className="mt-6">
          <div className="border border-border bg-surface/60 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase font-medium">
                CURRENTLY EXPLORING
              </span>
              <p className="text-text-dim font-mono text-[11px] mt-1">
                Learning how software interacts with hardware
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {currentlyExploring.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] tracking-wider text-text-muted border border-border bg-bg/50 px-3 py-1.5"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* ─── 4. Closing CTA ───────────────────────────────────────────────── */}
      <section className="border-t border-border">
        <SectionReveal className="mx-auto max-w-6xl px-6 md:px-8 py-16 md:py-24 text-center">
          <h2 className="font-display text-text mb-4">Let’s talk</h2>
          <p className="text-text-muted mb-8 max-w-md mx-auto text-sm md:text-base">
            Have a project, internship or robotics experiment in mind?
          </p>
          <Button href="/contact" variant="filled">
            Get in touch
          </Button>
        </SectionReveal>
      </section>
    </>
  );
}
