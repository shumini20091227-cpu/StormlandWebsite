import Link from "next/link";
import type { CSSProperties } from "react";
import type { CollegeId } from "@/data/colleges";
import { getCollegeIslandColors } from "@/data/colleges";
import {
  type IslandConfig,
  type IslandId,
  islandHref,
  islands,
} from "@/data/islands";
import { getSectionLabel } from "@/data/sections";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { IslandBlobShape } from "./IslandBlobShape";
import { IslandIcon } from "./IslandIcon";

function WaveMark({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity="0.28">
      <path
        d="M0 0 Q6 -4 12 0 T24 0"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M0 6 Q6 2 12 6 T24 6"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </g>
  );
}

function MapBackground() {
  const routes = [
    { d: "M250 180 Q 375 270 500 360", label: "what-if → regular" },
    { d: "M700 180 Q 600 270 500 360", label: "how-to → regular" },
    { d: "M220 490 Q 360 425 500 360", label: "special → regular" },
    { d: "M680 590 Q 590 475 500 360", label: "about → regular" },
    { d: "M830 396 Q 665 378 500 360", label: "achievements → regular" },
    { d: "M830 396 Q 765 288 700 180", label: "achievements → how-to" },
    { d: "M830 396 Q 755 493 680 590", label: "achievements → about" },
  ];

  const islets = [
    [90, 120],
    [180, 620],
    [420, 90],
    [560, 640],
    [760, 520],
    [910, 200],
    [940, 480],
  ];

  return (
    <svg
      viewBox="0 0 1000 720"
      className="absolute inset-0 h-full w-full"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="mapPaper" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#faf6ef" />
          <stop offset="50%" stopColor="#f3ece1" />
          <stop offset="100%" stopColor="#ebe3d6" />
        </linearGradient>
        <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="#d7263d"
            strokeWidth="0.4"
            opacity="0.06"
          />
        </pattern>
        <filter id="paperGrain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" result="noise" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0.85  0 0 0 0 0.82  0 0 0 0 0.78  0 0 0 0.04 0"
            result="softNoise"
          />
          <feBlend in="SourceGraphic" in2="softNoise" mode="multiply" />
        </filter>
      </defs>

      {/* Parchment base */}
      <rect width="1000" height="720" fill="url(#mapPaper)" filter="url(#paperGrain)" />
      <rect width="1000" height="720" fill="url(#mapGrid)" />

      {/* Map sheet inset border */}
      <rect
        x="28"
        y="24"
        width="944"
        height="672"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.5"
        opacity="0.22"
        rx="2"
      />
      <rect
        x="36"
        y="32"
        width="928"
        height="656"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="0.75"
        opacity="0.12"
        rx="1"
      />

      {/* Corner marks */}
      {[
        "M36 32 L56 32 M36 32 L36 52",
        "M964 32 L944 32 M964 32 L964 52",
        "M36 688 L56 688 M36 688 L36 668",
        "M964 688 L944 688 M964 688 L964 668",
      ].map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--accent)" strokeWidth="1.2" opacity="0.35" />
      ))}

      {/* Title block */}
      <text
        x="56"
        y="68"
        fill="var(--accent)"
        fontFamily="Georgia, 'Songti SC', serif"
        fontSize="15"
        fontWeight="700"
        letterSpacing="0.22em"
      >
        STORMLANDS
      </text>
      <text
        x="56"
        y="88"
        fill="var(--accent)"
        fontFamily="Georgia, 'Songti SC', serif"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.28em"
        opacity="0.75"
      >
        ARCHIPELAGO
      </text>
      <path
        d="M56 98 L130 98 M93 98 L93 104"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1"
        opacity="0.35"
      />
      <path d="M91 104 L95 108 L91 112 L87 108 Z" fill="var(--accent)" opacity="0.35" />

      {/* Compass rose */}
      <g transform="translate(900 72)" opacity="0.85">
        <circle r="28" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.3" />
        <path
          d="M0 -22 L5 -4 L0 0 L-5 -4 Z M0 22 L-5 4 L0 0 L5 4 Z M-22 0 L-4 -5 L0 0 L-4 5 Z M22 0 L4 5 L0 0 L4 -5 Z"
          fill="var(--accent)"
          opacity="0.55"
        />
        <text
          y="-34"
          textAnchor="middle"
          fill="var(--accent)"
          fontFamily="Georgia, serif"
          fontSize="11"
          fontWeight="700"
        >
          N
        </text>
      </g>

      {/* Depth contour lines */}
      {[140, 220, 300, 380, 460, 540, 620].map((y, i) => (
        <path
          key={y}
          d={`M48 ${y} Q 200 ${y - 6 + i} 400 ${y} T 800 ${y} T 952 ${y}`}
          fill="none"
          stroke="#c9bfb0"
          strokeWidth="1"
          strokeLinecap="round"
          opacity={0.45 - i * 0.04}
        />
      ))}

      {/* Sea routes */}
      {routes.map(({ d, label }) => (
        <path
          key={label}
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeDasharray="7 9"
          opacity="0.38"
          strokeLinecap="round"
        />
      ))}

      {/* Scattered islets */}
      {islets.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 3 : 2} fill="var(--accent)" opacity="0.2" />
      ))}

      {/* Wave marks */}
      <WaveMark x={120} y={280} />
      <WaveMark x={340} y={180} scale={0.85} />
      <WaveMark x={620} y={480} />
      <WaveMark x={860} y={320} scale={0.9} />
      <WaveMark x={480} y={600} scale={0.75} />
      <WaveMark x={200} y={380} scale={0.8} />

      {/* Decorative diamonds */}
      {[
        [160, 160],
        [820, 580],
        [700, 120],
      ].map(([cx, cy]) => (
        <path
          key={`${cx}-${cy}`}
          d={`M${cx} ${cy - 5} L${cx + 5} ${cy} L${cx} ${cy + 5} L${cx - 5} ${cy} Z`}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1"
          opacity="0.22"
        />
      ))}
    </svg>
  );
}

function getIslandLabel(id: IslandId, locale: Locale, dict: Dictionary): string {
  if (id === "about") return dict.nav.about;
  if (id === "achievements") return dict.nav.achievements;
  return getSectionLabel(id, locale);
}

function IslandLink({
  island,
  locale,
  dict,
  collegeId,
}: {
  island: IslandConfig;
  locale: Locale;
  dict: Dictionary;
  collegeId?: CollegeId | null;
}) {
  const { id, position, iconScale, size } = island;
  const label = getIslandLabel(id, locale, dict);
  const href = islandHref(locale, id);
  const blobSize = size === "large" ? "large" : "default";
  const islandColors = collegeId ? getCollegeIslandColors(collegeId) : null;
  const linkStyle = islandColors
    ? ({
        "--island-hover": islandColors.hover,
        "--island-hover-stroke": islandColors.hoverStroke,
      } as CSSProperties)
    : undefined;

  return (
    <Link
      href={href}
      style={linkStyle}
      data-college={collegeId ?? undefined}
      className={`island-link group absolute ${position} aspect-square focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]`}
      aria-label={label}
    >
      <IslandBlobShape seed={`island-${id}`} size={blobSize} interactive />
      {id === "regular" ? (
        <div className="relative z-10 flex h-full w-full -translate-x-[0.3cm] flex-col items-center justify-center gap-2 px-3 text-center transition-transform duration-300 group-hover:-translate-y-0.5">
          <div
            className={`text-white transition-transform duration-300 group-hover:scale-110 ${iconScale}`}
          >
            <IslandIcon id={id} className="h-full w-full" />
          </div>
          <span className="w-full text-center font-serif text-sm font-bold leading-none text-white sm:text-base">
            {label}
          </span>
        </div>
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-2 text-center transition-transform duration-300 group-hover:-translate-y-0.5">
          <div
            className={`mb-2 text-white transition-transform duration-300 group-hover:scale-110 ${iconScale}`}
          >
            <IslandIcon id={id} className="h-full w-full" />
          </div>
          <span className="w-full text-center font-serif text-xs font-bold leading-tight text-white sm:text-sm">
            {label}
          </span>
        </div>
      )}
    </Link>
  );
}

function MobileIslandCard({
  island,
  locale,
  dict,
  collegeId,
}: {
  island: IslandConfig;
  locale: Locale;
  dict: Dictionary;
  collegeId?: CollegeId | null;
}) {
  const { id } = island;
  const label = getIslandLabel(id, locale, dict);
  const href = islandHref(locale, id);
  const islandColors = collegeId ? getCollegeIslandColors(collegeId) : null;
  const linkStyle = islandColors
    ? ({
        "--island-hover": islandColors.hover,
        "--island-hover-stroke": islandColors.hoverStroke,
      } as CSSProperties)
    : undefined;

  return (
    <Link
      href={href}
      style={linkStyle}
      data-college={collegeId ?? undefined}
      className="island-link island-mobile-card group flex items-center gap-4 rounded-2xl border-2 p-4 shadow-sm"
    >
      <div className="relative h-14 w-14 shrink-0">
        <IslandBlobShape seed={`island-${id}-mobile`} interactive />
        <div className="relative z-10 flex h-full w-full items-center justify-center text-white">
          <IslandIcon id={id} className="h-9 w-9" />
        </div>
      </div>
      <h2 className="font-serif text-lg font-bold text-white">{label}</h2>
    </Link>
  );
}

export function ArchipelagoMap({
  locale,
  dict,
  collegeId,
}: {
  locale: Locale;
  dict: Dictionary;
  collegeId?: CollegeId | null;
}) {
  return (
    <section className="island-archipelago flex min-h-[calc(100dvh-9.5rem)] flex-col bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-6 md:px-6 md:py-8">
        <header className="mx-auto max-w-2xl shrink-0 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Stormlands
          </p>
          <h1 className="mt-2 font-serif text-2xl font-bold text-[var(--ink)] md:text-3xl">
            {dict.home.archipelagoTitle}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] md:text-base">
            {dict.home.archipelagoBody}
          </p>
        </header>

        <div className="relative mx-auto mt-4 hidden aspect-[1000/720] w-full min-h-0 max-w-none flex-1 overflow-visible rounded-sm border border-[var(--accent)]/15 bg-[#f3ece1] shadow-[0_8px_32px_rgba(45,45,45,0.08),inset_0_0_80px_rgba(215,38,61,0.03)] md:mt-5 md:block">
          <MapBackground />
          <div className="relative z-10 h-full w-full">
            {islands.map((island) => (
              <IslandLink
                key={island.id}
                island={island}
                locale={locale}
                dict={dict}
                collegeId={collegeId}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 grid flex-1 gap-3 md:hidden">
          {islands.map((island) => (
            <MobileIslandCard
              key={island.id}
              island={island}
              locale={locale}
              dict={dict}
              collegeId={collegeId}
            />
          ))}
        </div>

        <p className="mt-4 shrink-0 text-center text-xs text-[var(--muted)]">
          {dict.home.scrollForSubscribe}
        </p>
      </div>
    </section>
  );
}
