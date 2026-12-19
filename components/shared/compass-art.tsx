/** A compass. Its needle swings around, then settles on north. */
export function CompassArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="64" cy="64" r="62" className="fill-tint-sage" />
      <circle
        cx="64"
        cy="64"
        r="46"
        strokeWidth="3"
        className="fill-card stroke-primary"
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          d={angle % 90 === 0 ? "M64 23v8" : "M64 23v4"}
          strokeWidth="2.5"
          strokeLinecap="round"
          transform={`rotate(${angle} 64 64)`}
          className={angle === 0 ? "stroke-brand" : "stroke-primary/50"}
        />
      ))}
      <g className="origin-center compass-needle">
        <path d="M64 35 72 64H56Z" className="fill-brand" />
        <path d="M64 93 56 64h16Z" className="fill-primary/35" />
      </g>
      <circle cx="64" cy="64" r="4" className="fill-primary" />
    </svg>
  );
}
