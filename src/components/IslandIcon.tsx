import type { IslandId } from "@/data/islands";
import type { SectionId } from "@/data/sections";
import { SectionIllustration } from "./DashboardSection";

const sketch = {
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

export function IslandIcon({
  id,
  className,
}: {
  id: IslandId;
  className?: string;
}) {
  if (id === "about") {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden>
        <circle cx="40" cy="28" r="14" {...sketch} />
        <path d="M20 68 Q40 52 60 68" {...sketch} />
        <path d="M28 38 L34 44 M52 38 L46 44" {...sketch} strokeWidth={1.5} />
      </svg>
    );
  }

  if (id === "achievements") {
    return (
      <svg viewBox="0 0 80 80" className={className} aria-hidden>
        <path d="M40 10 L48 30 L68 34 L52 48 L56 68 L40 58 L24 68 L28 48 L12 34 L32 30 Z" {...sketch} />
      </svg>
    );
  }

  return (
    <SectionIllustration section={id as SectionId} className={className} />
  );
}
