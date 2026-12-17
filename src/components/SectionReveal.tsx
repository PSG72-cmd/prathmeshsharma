import type { ReactNode } from "react";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
}

export default function SectionReveal({
  children,
  className = "",
  stagger = false,
}: SectionRevealProps) {
  return (
    <div className={`${stagger ? "" : "section-reveal"} ${className}`}>
      {children}
    </div>
  );
}

// Individual child item for use inside a stagger container
export function RevealItem({
  children,
  className = "",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <div className={`section-reveal ${className}`} style={{ animationRangeEnd: `entry ${60 + Math.min(index, 4) * 10}px` }}>
      {children}
    </div>
  );
}
