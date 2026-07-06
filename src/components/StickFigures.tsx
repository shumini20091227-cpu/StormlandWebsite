const sketchStroke = {
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

export function StickScientist({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden>
      <circle cx="60" cy="28" r="16" {...sketchStroke} />
      <path d="M60 44 L60 95" {...sketchStroke} />
      <path d="M35 65 L85 65" {...sketchStroke} />
      <path d="M60 95 L40 130" {...sketchStroke} />
      <path d="M60 95 L80 130" {...sketchStroke} />
      <path d="M85 65 L105 45" {...sketchStroke} />
      <circle cx="108" cy="38" r="10" {...sketchStroke} />
      <path d="M103 33 L113 43 M113 33 L103 43" {...sketchStroke} strokeWidth={2} />
    </svg>
  );
}

export function StickReader({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 150" className={className} aria-hidden>
      <circle cx="50" cy="30" r="15" {...sketchStroke} />
      <path d="M50 45 L50 90" {...sketchStroke} />
      <path d="M25 60 L75 60" {...sketchStroke} />
      <path d="M50 90 L35 125" {...sketchStroke} />
      <path d="M50 90 L65 125" {...sketchStroke} />
      <rect x="80" y="55" width="45" height="35" rx="2" {...sketchStroke} />
      <path d="M88 68 L118 68 M88 76 L110 76" {...sketchStroke} strokeWidth={1.5} />
      <path
        d="M35 18 Q50 8 65 18"
        {...sketchStroke}
        strokeWidth={1.5}
        opacity={0.5}
      />
    </svg>
  );
}

export function StickHurricane({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden>
      <path
        d="M80 20 Q110 40 100 70 Q90 100 80 130 Q70 100 60 70 Q50 40 80 20"
        {...sketchStroke}
        strokeWidth={2}
      />
      <circle cx="80" cy="75" r="8" {...sketchStroke} />
      <circle cx="80" cy="140" r="12" {...sketchStroke} />
      <path d="M80 128 L80 152" {...sketchStroke} />
      <path d="M68 140 L92 140" {...sketchStroke} />
      <path d="M72 152 L88 152" {...sketchStroke} />
    </svg>
  );
}

export function StickLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="14" r="8" {...sketchStroke} strokeWidth={2} />
      <path d="M24 22 L24 36" {...sketchStroke} strokeWidth={2} />
      <path d="M12 28 L36 28" {...sketchStroke} strokeWidth={2} />
      <path d="M24 36 L16 44" {...sketchStroke} strokeWidth={2} />
      <path d="M24 36 L32 44" {...sketchStroke} strokeWidth={2} />
      <path
        d="M8 8 L12 4 M40 8 L36 4"
        {...sketchStroke}
        strokeWidth={1.5}
        opacity={0.6}
      />
    </svg>
  );
}

export function StickWave({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 40" className={className} aria-hidden preserveAspectRatio="none">
      <path
        d="M0 20 Q25 5 50 20 T100 20 T150 20 T200 20"
        {...sketchStroke}
        strokeWidth={2}
        opacity={0.3}
      />
    </svg>
  );
}

export function ArticleIllustration({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const icons: Record<string, React.ReactNode> = {
    物理: (
      <svg viewBox="0 0 100 100" className={className} aria-hidden>
        <circle cx="50" cy="50" r="30" {...sketchStroke} />
        <circle cx="50" cy="50" r="4" fill="currentColor" />
        <path d="M50 20 L50 50 L72 62" {...sketchStroke} strokeWidth={2} />
      </svg>
    ),
    生物: (
      <svg viewBox="0 0 100 100" className={className} aria-hidden>
        <path d="M50 15 Q70 35 50 55 Q30 75 50 85" {...sketchStroke} />
        <path d="M50 55 L65 40 M50 55 L35 40" {...sketchStroke} />
      </svg>
    ),
    逻辑: (
      <svg viewBox="0 0 100 100" className={className} aria-hidden>
        <circle cx="30" cy="50" r="12" {...sketchStroke} />
        <circle cx="70" cy="50" r="12" {...sketchStroke} />
        <path d="M42 50 L58 50" {...sketchStroke} />
        <path d="M30 38 L30 30 M70 38 L70 30" {...sketchStroke} strokeWidth={1.5} />
      </svg>
    ),
    心理: (
      <svg viewBox="0 0 100 100" className={className} aria-hidden>
        <circle cx="50" cy="35" r="18" {...sketchStroke} />
        <path d="M35 50 Q50 70 65 50" {...sketchStroke} />
        <path d="M42 32 L48 38 M58 32 L52 38" {...sketchStroke} strokeWidth={1.5} />
      </svg>
    ),
    地球: (
      <svg viewBox="0 0 100 100" className={className} aria-hidden>
        <circle cx="50" cy="50" r="35" {...sketchStroke} />
        <path d="M15 50 Q50 30 85 50" {...sketchStroke} strokeWidth={1.5} />
        <path d="M15 60 Q50 75 85 60" {...sketchStroke} strokeWidth={1.5} />
      </svg>
    ),
    经济: (
      <svg viewBox="0 0 100 100" className={className} aria-hidden>
        <path d="M20 70 L40 45 L55 55 L80 25" {...sketchStroke} />
        <path d="M15 80 L85 80" {...sketchStroke} strokeWidth={1.5} />
      </svg>
    ),
    奇思: (
      <svg viewBox="0 0 100 100" className={className} aria-hidden>
        <circle cx="50" cy="45" r="25" {...sketchStroke} />
        <text x="50" y="52" textAnchor="middle" fontSize="28" fill="currentColor">
          ?
        </text>
      </svg>
    ),
  };

  return <>{icons[category] ?? icons["奇思"]}</>;
}
