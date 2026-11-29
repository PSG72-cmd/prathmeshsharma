"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { DemoImage } from "@/lib/data";

interface DemoGalleryProps {
  images: DemoImage[];
  note: string;
}

export default function DemoGallery({ images, note }: DemoGalleryProps) {
  const [missing, setMissing] = useState<Set<string>>(new Set());
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (openIndex !== null && dialog && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
  }, [openIndex]);

  const markMissing = (src: string) =>
    setMissing((prev) => new Set(prev).add(src));

  const handleClose = () => {
    const index = openIndex;
    setOpenIndex(null);
    if (index !== null) triggerRefs.current[index]?.focus();
  };

  const visible = images.filter((img) => !missing.has(img.src));
  if (visible.length === 0) return null;

  const active = openIndex !== null ? images[openIndex] : null;

  return (
    <div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((img, i) =>
          missing.has(img.src) ? null : (
            <li key={img.src}>
              <figure>
                <button
                  ref={(el) => {
                    triggerRefs.current[i] = el;
                  }}
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`View larger: ${img.alt}`}
                  onClick={() => setOpenIndex(i)}
                  className="block w-full border border-border bg-bg cursor-zoom-in"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="block w-full h-auto"
                    onError={() => markMissing(img.src)}
                  />
                </button>
                <figcaption className="text-text-muted text-sm leading-relaxed mt-3">
                  {img.alt}
                </figcaption>
              </figure>
            </li>
          )
        )}
      </ul>
      <p className="font-mono text-[11px] tracking-wider text-text-dim mt-6">
        {note}
      </p>

      <dialog
        ref={dialogRef}
        aria-label={active?.alt ?? "Screenshot"}
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "Tab") {
            e.preventDefault();
            closeRef.current?.focus();
          }
        }}
        className="w-full max-w-5xl border border-border bg-surface text-text-muted backdrop:bg-bg/90"
      >
        {active && (
          <div className="p-4 md:p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="text-text-muted text-sm leading-relaxed">
                {active.alt}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="shrink-0 inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-4 font-mono text-[11px] tracking-[0.15em] uppercase border border-border text-text-muted hover:border-accent hover:text-accent transition-colors duration-200"
              >
                Close
              </button>
            </div>
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="block w-full h-auto border border-border"
            />
          </div>
        )}
      </dialog>
    </div>
  );
}
