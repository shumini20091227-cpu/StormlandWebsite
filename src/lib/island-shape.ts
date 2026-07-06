function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createSeededRandom(seed: string) {
  let state = hashString(seed);
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type IslandBlobSize = "default" | "large";

export type IslandSatellite = {
  cx: number;
  cy: number;
  r: number;
};

export type IslandBlob = {
  /** SVG path in 0–100 viewBox coords */
  path: string;
  satellites: IslandSatellite[];
};

function pointsToSmoothPath(
  points: Array<{ x: number; y: number }>
): string {
  const first = points[0];
  let d = `M ${first.x.toFixed(2)} ${first.y.toFixed(2)}`;

  for (let i = 0; i < points.length; i++) {
    const current = points[i];
    const next = points[(i + 1) % points.length];
    const midX = (current.x + next.x) / 2;
    const midY = (current.y + next.y) / 2;
    d += ` Q ${current.x.toFixed(2)} ${current.y.toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`;
  }

  d += " Z";
  return d;
}

/**
 * Organic island blob — bumpy coastline like the STORMLANDS ARCHIPELAGO reference.
 * Seeded per island so shapes stay stable across renders.
 */
export function generateIslandBlob(
  seed: string,
  size: IslandBlobSize = "default"
): IslandBlob {
  const rand = createSeededRandom(seed);
  const cx = 50;
  const cy = 50;
  const pointCount = size === "large" ? 18 : 15;
  const baseRadius = size === "large" ? 34 : 30;
  const angleOffset = rand() * Math.PI * 2;

  const points: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < pointCount; i++) {
    const angle =
      angleOffset +
      (Math.PI * 2 * i) / pointCount +
      (rand() - 0.5) * 0.65;
    const radius = baseRadius * (0.55 + rand() * 0.52);
    points.push({
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    });
  }

  const path = pointsToSmoothPath(points);
  const satellites = generateSatellites(`${seed}-sat`, rand, baseRadius);

  return { path, satellites };
}

function generateSatellites(
  seed: string,
  parentRand: () => number,
  baseRadius: number
): IslandSatellite[] {
  const rand = createSeededRandom(seed);
  const count = 1 + Math.floor(parentRand() * 2);
  const satellites: IslandSatellite[] = [];

  for (let i = 0; i < count; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = baseRadius * (1.08 + rand() * 0.28);
    const r = 2 + rand() * 3.5;
    satellites.push({
      cx: 50 + dist * Math.cos(angle),
      cy: 50 + dist * Math.sin(angle),
      r,
    });
  }

  return satellites;
}
