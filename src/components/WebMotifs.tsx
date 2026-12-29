/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface WebCornerProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}

/**
 * Subtle corner web geometry inspired by classic Spider-Man linework.
 * Rendered strictly decorative at very low opacity.
 */
export function WebCorner({
  position = "top-right",
  className = "",
}: WebCornerProps) {
  const positionClasses: Record<NonNullable<WebCornerProps["position"]>, string> = {
    "top-left": "top-0 left-0 -scale-x-100",
    "top-right": "top-0 right-0",
    "bottom-left": "bottom-0 left-0 -scale-x-100 -scale-y-100",
    "bottom-right": "bottom-0 right-0 -scale-y-100",
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      className={`pointer-events-none absolute w-32 h-32 md:w-44 md:h-44 select-none ${positionClasses[position]} ${className}`}
    >
      {/* Radial silk threads */}
      <line x1="180" y1="0" x2="0" y2="180" stroke="currentColor" strokeWidth="0.7" />
      <line x1="180" y1="0" x2="60" y2="180" stroke="currentColor" strokeWidth="0.6" />
      <line x1="180" y1="0" x2="125" y2="180" stroke="currentColor" strokeWidth="0.6" />
      <line x1="180" y1="0" x2="0" y2="115" stroke="currentColor" strokeWidth="0.6" />
      <line x1="180" y1="0" x2="0" y2="55" stroke="currentColor" strokeWidth="0.6" />

      {/* Concentric scalloped arcs */}
      <path d="M138 0 Q135 20 124 31 Q113 44 96 52 Q115 62 128 74 Q143 85 150 103 Q163 95 180 92" stroke="currentColor" strokeWidth="0.6" />
      <path d="M98 0 Q96 32 76 50 Q59 68 32 78 Q58 92 78 112 Q99 132 108 164 Q138 148 180 144" stroke="currentColor" strokeWidth="0.6" />
      <path d="M180 28 Q168 30 162 40 Q152 46 145 36 Q142 18 148 0" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="152" cy="28" r="1.4" fill="#e2111c" opacity="0.4" />
      <circle cx="118" cy="62" r="1.2" fill="#2563eb" opacity="0.4" />
    </svg>
  );
}

/**
 * Minimal section divider with a whisper-thin red -> blue silk gradient
 * and a tiny geometric web node at center.
 */
export function WebDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center w-full max-w-6xl mx-auto px-6 md:px-12 select-none ${className}`}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-200 to-red-400/35" />
      <div className="mx-3 flex items-center gap-1.5 text-neutral-300">
        <span className="h-1 w-1 rounded-full bg-red-500/45" />
        <svg viewBox="0 0 20 20" width="12" height="12" fill="none" className="text-neutral-400/70">
          <path d="M10 1V19M1 10H19M3.5 3.5L16.5 16.5M16.5 3.5L3.5 16.5" stroke="currentColor" strokeWidth="0.9" />
          <polygon points="10,4.5 15.5,10 10,15.5 4.5,10" stroke="currentColor" strokeWidth="0.8" />
        </svg>
        <span className="h-1 w-1 rounded-full bg-blue-500/50" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-neutral-200 to-blue-400/35" />
    </div>
  );
}
