"use client";

import type { Project } from "@/lib/data";
import { useState } from "react";
import DemoGallery from "@/components/DemoGallery";

const labelClasses =
  "font-mono text-[11px] tracking-[0.15em] text-text-dim uppercase mb-4";

export default function ProjectDemo({ project }: { project: Project }) {
  const [preview, setPreview] = useState(false);
  const blocks = project.demo;
  if (blocks.length === 0) return null;

  return (
    <div className="mt-12">
      <h3 className="font-display text-text mb-6">Demo</h3>
      <div className="space-y-12">
        {blocks.map((block) => {
          if (block.type === "live") {
            return (
              <div key="live">
                {block.embeddable && preview && (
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
                  {block.embeddable && (
                    <button type="button" aria-expanded={preview} onClick={() => setPreview(!preview)} className="min-h-11 border border-accent px-5 font-mono text-sm text-accent">
                      {preview ? "Close preview" : "Load interactive preview"}
                    </button>
                  )}
                  <a href={block.url} target="_blank" rel="noopener noreferrer" className="py-3 text-sm text-accent underline">Open in new tab ↗</a>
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
          return null;
        })}
      </div>
    </div>
  );
}
