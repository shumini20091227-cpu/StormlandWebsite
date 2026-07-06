import {
  generateIslandBlob,
  type IslandBlobSize,
} from "@/lib/island-shape";

export function IslandBlobShape({
  seed,
  size = "default",
  className = "",
  interactive = false,
}: {
  seed: string;
  size?: IslandBlobSize;
  className?: string;
  /** Slightly brighten fill on parent group hover */
  interactive?: boolean;
}) {
  const { path, satellites } = generateIslandBlob(seed, size);

  return (
    <svg
      viewBox="0 0 100 100"
      className={`island-blob pointer-events-none absolute inset-0 h-full w-full overflow-visible ${interactive ? "island-blob--interactive" : ""} ${className}`}
      aria-hidden
    >
      <defs>
        <filter id={`island-shadow-${seed.replace(/[^a-z0-9-]/gi, "")}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="1.2" floodColor="#000" floodOpacity="0.12" />
        </filter>
      </defs>
      <g filter={`url(#island-shadow-${seed.replace(/[^a-z0-9-]/gi, "")})`}>
        {satellites.map((sat, i) => (
          <circle
            key={i}
            cx={sat.cx}
            cy={sat.cy}
            r={sat.r}
            className="island-blob__satellite"
            strokeWidth="0.6"
          />
        ))}
        <path
          d={path}
          className="island-blob__land"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
