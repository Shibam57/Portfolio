const stars = Array.from({ length: 52 }, (_, i) => ({
  x: ((i * 73 + 17) % 997) / 10,
  y: ((i * 137 + 43) % 991) / 10,
  size: 1 + (i % 4) * 0.65,
  delay: -(i % 13) * 0.7,
}));
export default function AmbientBackground() {
  return (
    <div className="ambient-background" aria-hidden="true">
      <div className="ambient-nebula ambient-nebula-blue" />
      <div className="ambient-nebula ambient-nebula-peach" />
      <div className="ambient-stars">
        {stars.map((s, i) => (
          <i
            key={i}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>
      <svg
        className="ambient-ribbons"
        viewBox="0 0 1440 650"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="ambient-ribbon" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--ribbon-blue)" />
            <stop offset=".5" stopColor="var(--ribbon-lavender)" />
            <stop offset="1" stopColor="var(--ribbon-peach)" />
          </linearGradient>
        </defs>
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d={`M-100 ${420 + i * 5} C 300 ${140 + i * 12}, 550 ${720 - i * 10}, 900 ${400 + i * 5} S 1300 ${70 + i * 10}, 1540 ${280 + i * 8}`}
            stroke="url(#ambient-ribbon)"
            strokeWidth={i % 5 === 0 ? 1.4 : 0.65}
            opacity={0.12 + i * 0.023}
          />
        ))}
      </svg>
    </div>
  );
}
