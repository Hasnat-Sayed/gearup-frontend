import { useId } from "react";

/** Stands in for a missing gear photo. */
export function MountainArt({ className }: { className?: string }) {
  const skyId = useId();

  return (
    <svg
      viewBox="0 0 400 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9cc3d9" />
          <stop offset="1" stopColor="#f3d7b0" />
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill={`url(#${skyId})`} />
      <circle cx="290" cy="105" r="30" fill="#fbe9c9" />
      <path
        d="M0 220L70 150 120 190 190 120 260 185 320 140 400 200V320H0Z"
        fill="#5b8c7a"
      />
      <path
        d="M0 260L60 220 130 250 200 205 270 255 340 225 400 250V320H0Z"
        fill="#1a4a3b"
      />
    </svg>
  );
}
