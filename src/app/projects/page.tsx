import type { Metadata } from "next";
import ProjectShowcase from "@/components/ProjectShowcase";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Prathmesh Sharma’s case studies in backend engineering, web products, machine learning and AI agents.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
      <p className="eyebrow text-accent">Engineering portfolio / 2024–2026</p>
      <h1 className="mt-4">Projects</h1>
      <p className="mb-10 mt-5 max-w-xl text-lg">Five builds, from a college attendance tool to a club booking system. Open a case study for the architecture, trade-offs and results.</p>
      <ProjectShowcase />
    </div>
  );
}
