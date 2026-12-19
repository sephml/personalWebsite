import React from "react";

// A repeatable sky keeps stars in place across page changes.
const stars = Array.from({ length: 175 }, (_, i) => {
  const n = Math.sin(i * 7919) * 43758;
  return (
    <circle
      key={i}
      cx={700 * (n - Math.floor(n))}
      cy={(i * 137) % 500}
      r={i % 11 === 0 ? 1.45 : 0.7}
      opacity={0.22 + (i % 7) / 10}
    />
  );
});

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <svg width="100%" height="100%">
        <pattern
          id="stars"
          width="700"
          height="500"
          patternUnits="userSpaceOnUse"
          fill="#faf5e9"
        >
          {stars}
          <path d="M100 94l1 5 5 1-5 1-1 5-1-5-5-1 5-1z" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#stars)" />
      </svg>
      <i />
      <i />
      <i />
    </div>
  );
}
