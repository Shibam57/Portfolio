export default function StaticFallback({ kind = "hero" }) {
  return (
    <div className={"static-universe static-" + kind} aria-hidden="true">
      <div className="static-glow" />
      <svg viewBox="0 0 400 360" role="presentation">
        <defs>
          <radialGradient id={"core-" + kind}>
            <stop stopColor="var(--fallback-core-inner)" />
            <stop offset="1" stopColor="var(--fallback-core-outer)" />
          </radialGradient>
        </defs>
        {Array.from({ length: 45 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 67 + 19) % 400}
            cy={(i * 137 + 31) % 360}
            r={i % 6 === 0 ? 1.6 : 0.65}
            fill="#b7c4ff"
            opacity=".65"
          />
        ))}
        <circle
          cx="200"
          cy="180"
          r="100"
          fill={"url(#core-" + kind + ")"}
          stroke="#b794ff"
        />
        {[25, 55, 83].map((r) => (
          <g
            key={r}
            stroke={kind === "earth" ? "#00e5ff66" : "#915eff88"}
            fill="none"
          >
            <ellipse cx="200" cy="180" rx={r} ry="100" />
            <ellipse cx="200" cy="180" rx="100" ry={r} />
          </g>
        ))}
        <ellipse
          cx="200"
          cy="180"
          rx="167"
          ry="45"
          transform="rotate(-30 200 180)"
          stroke="#00e5ff"
          fill="none"
        />
        <ellipse
          cx="200"
          cy="180"
          rx="154"
          ry="50"
          transform="rotate(35 200 180)"
          stroke="#915eff"
          fill="none"
        />
        <circle cx="321" cy="104" r="5" fill="#00e5ff" />
        <text
          x="200"
          y="190"
          textAnchor="middle"
          fontSize="28"
          fontFamily="monospace"
          fill="#d6c5ff"
        >
          {kind === "earth"
            ? "EARTH"
            : kind === "skills"
              ? "TECH"
              : kind === "projects"
                ? "WORK"
                : "</>"}
        </text>
      </svg>
    </div>
  );
}
