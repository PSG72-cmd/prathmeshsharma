"use client";

import type { Project } from "@/lib/data";
import Button from "@/components/Button";
import DemoGallery from "@/components/DemoGallery";
import ConcurrencyDemo from "@/components/ConcurrencyDemo";

const labelClasses =
  "font-mono text-[11px] tracking-[0.15em] text-text-dim uppercase mb-4";

export default function ProjectDemo({ project }: { project: Project }) {
  const blocks = project.demo.filter((block) => block.type !== "none");
  if (blocks.length === 0) return null;

  return (
    <div className="mt-12">
      <h3 className="font-display text-text mb-6">Demo</h3>
      <div className="space-y-12">
        {blocks.map((block) => {
          if (block.type === "live") {
            return (
              <div key="live">
                {block.embeddable && (
                  <div className="border border-border bg-bg mb-6 h-96 md:h-auto md:aspect-video">
                    <iframe
                      src={block.url}
                      title={`Live preview of ${project.name}`}
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      className="block w-full h-full"
                    />
                  </div>
                )}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <Button href={block.url} variant="filled" external>
                    Open live demo
                    <span className="sr-only"> of {project.name}</span>
                  </Button>
                  {block.embeddable && (
                    <p className="text-text-dim text-sm">
                      If the preview does not load, open the live demo in a new
                      tab.
                    </p>
                  )}
                </div>
              </div>
            );
          }
          if (block.type === "gallery") {
            return (
              <div key="gallery">
                <h4 className={labelClasses}>Screenshots</h4>
                <DemoGallery images={block.images} note={block.note} />
              </div>
            );
          }
          if (block.type === "interactive" && block.component === "concurrency") {
            return (
              <div key="interactive">
                <h4 className={labelClasses}>Double-booking test</h4>
                <ConcurrencyDemo />
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}
