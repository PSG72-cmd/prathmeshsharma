import { robotBuilds } from "@/lib/data";

export default function RobotBuilds() {
  return (
    <section aria-labelledby="robotics">
      <h2 id="robotics" className="mb-8">Robotics</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {robotBuilds.map(({ name, platform, status, summary }) => (
          <article key={name} className="border border-border bg-surface p-6 sm:p-8">
            <p className="eyebrow flex justify-between gap-4">
              <span className="text-accent">{platform}</span>
              <span>{status}</span>
            </p>
            <h3 className="my-3">{name}</h3>
            <p>{summary}</p>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm text-text-dim">
        Early personal builds, made before I started documenting my work.
      </p>
    </section>
  );
}
