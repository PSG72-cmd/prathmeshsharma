import Link from "next/link";
import PathPlannerDemo from "@/components/PathPlannerDemo";
import ConcurrencyDemo from "@/components/ConcurrencyDemo";
import { AttendanceDemo, MemoryDemo, RoutingDemo, SentimentDemo } from "@/components/Experiments";
import { projects } from "@/lib/data";

export const metadata = {
  title: "Engineering playground",
  description: "Try six browser-based experiments by Prathmesh Sharma, from A* path planning to concurrent bookings and sentiment analysis.",
};

const experiments = [
  { slug: "path-planner", title: "Path planner", description: "Draw walls and watch A* find the shortest route for a small robot. This is a browser simulation, not code from one of my robots.", Demo: PathPlannerDemo },
  { slug: "ccms", title: "Booking race", description: "Simulate 50 people trying to reserve the same court. The browser animates the outcome of a database constraint; it doesn’t contact the club server.", Demo: ConcurrencyDemo },
  { slug: "attendance-planner", title: "Attendance planner", description: "Adjust a subject’s totals to see how many classes you can miss or need to attend. Each class counts equally.", Demo: AttendanceDemo },
  { slug: "financial-sentiment", title: "Headline scorer", description: "Explore how a tiny financial vocabulary changes the score of a headline. Edit the text to test its limits.", Demo: SentimentDemo },
  { slug: "cognition-env", title: "Ticket routing", description: "Take the agent’s role for three sample tickets. Choose a team and see how a reward signal works. This exercise doesn’t train a model.", Demo: RoutingDemo },
  { slug: "ai-agent-capstone", title: "Agent memory", description: "Compare two sample answers to the same request, with and without saved context.", Demo: MemoryDemo },
];

export default function Playground() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
      <p className="eyebrow mb-4 text-accent">Interactive experiments / Runs locally in your browser</p>
      <h1>Playground</h1>
      <nav aria-label="Jump to experiment" className="my-8 flex flex-wrap gap-x-6">
        {experiments.map(({ slug, title }) => <a key={slug} className="py-3 font-mono text-xs text-accent hover:underline" href={`#${slug}`}>{title} ↓</a>)}
      </nav>
      {experiments.map(({ slug, title, description, Demo }, i) => (
        <section key={slug} id={slug} className="grid scroll-mt-20 gap-6 border-t border-border py-12 lg:grid-cols-[1fr_1.8fr] lg:gap-12">
          <div>
            <p className="eyebrow">Experiment / 0{i + 1}</p>
            <h2 className="my-4 text-3xl">{title}</h2>
            <p>{description}</p>
            {projects.some(project => project.slug === slug) && (
              <Link href={`/projects/${slug}`} className="mt-5 inline-block py-2 font-mono text-sm text-accent hover:underline">Read case study →</Link>
            )}
          </div>
          <div className="min-w-0"><Demo /></div>
        </section>
      ))}
    </div>
  );
}
