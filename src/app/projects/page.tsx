import type { Metadata } from "next";
import ProjectShowcase from "@/components/ProjectShowcase";
import RobotBuilds from "@/components/RobotBuilds";

const intro = "Robots I built with Arduino, followed by five software and machine learning projects. Open a case study for the architecture, trade-offs and results.";

export const metadata: Metadata = {
  title: "Projects",
  description: intro,
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
      <p className="eyebrow text-accent">Engineering portfolio / 2024–2026</p>
      <h1 className="mt-4">Projects</h1>
      <p className="mb-10 mt-5 max-w-xl text-lg">{intro}</p>
      <RobotBuilds />
      <h2 className="mb-8 mt-16">Software &amp; machine learning</h2>
      <ProjectShowcase />
    </div>
  );
}
