/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  BookOpen,
  ExternalLink,
  Film,
  Music2,
  Pause,
  Play,
  Trophy,
  X,
  ArrowUpRight,
} from "lucide-react";
import { FadeIn } from "./MotionReveal";
import { WebCorner } from "./WebMotifs";
import {
  offTheClockCategories,
  type OffTheClockCategory,
  type OffTheClockId,
} from "../data/offTheClock";

const STICKY_META: Record<
  OffTheClockId,
  { text: string; bg: string; tilt: string }
> = {
  cinema: { text: "grab popcorn!", bg: "bg-[#fef08a]", tilt: "-rotate-[2.5deg]" },
  music: { text: "always playing", bg: "bg-[#7dd3fc]", tilt: "rotate-[2deg]" },
  sports: { text: "matchday mood", bg: "bg-[#fdba74]", tilt: "-rotate-[2deg]" },
  books: { text: "chapter by chapter", bg: "bg-[#f9a8d4]", tilt: "rotate-[2.5deg]" },
};

const SPIDEY_OFF_DUTY_QUOTES = [
  "Even Spidey clocks out.",
  "No bugs allowed after hours.",
  "Headphones on, world off.",
  "Next up: popcorn & credits.",
];

function CategoryIcon({
  id,
  className = "w-5 h-5",
}: {
  id: OffTheClockId;
  className?: string;
}) {
  switch (id) {
    case "cinema":
      return <Film className={className} />;
    case "music":
      return <Music2 className={className} />;
    case "sports":
      return <Trophy className={className} />;
    case "books":
      return <BookOpen className={className} />;
  }
}

/**
 * Reusable 3D magnetic tilt + cursor spotlight wrapper for bespoke artifacts.
 * Gracefully flattens on touch pointers and under prefers-reduced-motion.
 */
function TiltStage({
  children,
  className = "",
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(rawX, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.14), transparent 65%)`;

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawY.set((px - 0.5) * 9);
    rawX.set((0.5 - py) * 9);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.button
        ref={ref}
        type="button"
        aria-haspopup="dialog"
        aria-label={ariaLabel}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileTap={{ scale: 0.985 }}
        className={`group relative block h-full w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.button>
    </div>
  );
}

/** 1. Movies & Cinema — Darkroom Film Strip & Perforated Ticket Stub */
function CinemaTicketArtifact({
  cat,
  onOpen,
}: {
  cat: OffTheClockCategory;
  onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <TiltStage
      onClick={onOpen}
      ariaLabel={`Open ${cat.title} notes`}
      className="rounded-3xl"
    >
      <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-neutral-800 bg-[#0b0b0e] p-6 sm:p-7 text-white shadow-[0_18px_45px_-20px_rgba(0,0,0,0.45)] transition-shadow duration-300 group-hover:shadow-[0_24px_55px_-18px_rgba(226,17,28,0.28)]">
        {/* Halftone comic grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_0.8px,transparent_0.8px)] [background-size:12px_12px]"
        />

        {/* Ticket semicircular side notches */}
        <span aria-hidden="true" className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-neutral-50 border-r border-neutral-800" />
        <span aria-hidden="true" className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-neutral-50 border-l border-neutral-800" />

        {/* Animated scrolling film sprocket strip at top */}
        <div aria-hidden="true" className="relative -mx-7 -mt-7 mb-5 overflow-hidden border-b border-white/10 bg-black/50 py-2">
          <div className="flex w-max gap-3 opacity-55 transition-opacity duration-300 group-hover:opacity-90">
            <motion.div
              className="flex items-center gap-4 px-2"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            >
              {Array.from({ length: 18 }).map((_, i) => (
                <span key={i} className="h-2.5 w-4 rounded-[2px] border border-white/25 bg-white/10" />
              ))}
            </motion.div>
          </div>
        </div>

        {/* Center row: Hinged clapper / poster slot + headline */}
        <div className="relative z-10 flex flex-1 flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-600/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-red-300">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                {cat.statusLabel}
              </span>
              {cat.isPlaceholder && (
                <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                  Draft
                </span>
              )}
            </div>

            <h3 className="font-serif text-3xl font-normal italic tracking-tight text-white sm:text-[2.1rem] leading-[1.08]">
              {cat.title}
            </h3>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-neutral-400 sm:text-sm">
              {cat.cardSummary}
            </p>
          </div>

          {/* Animated Clapperboard / Poster Frame */}
          <div className="relative shrink-0 self-start sm:self-center">
            {cat.spotlight.coverImage ? (
              <motion.img
                src={cat.spotlight.coverImage}
                alt={`${cat.title} poster`}
                className="h-32 w-24 rounded-xl border border-white/15 object-cover shadow-lg transition-transform duration-500 group-hover:rotate-2 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="relative flex h-28 w-24 flex-col overflow-hidden rounded-xl border border-white/15 bg-neutral-900 shadow-lg">
                {/* Hinged clapper arm snaps open on hover */}
                <motion.div
                  aria-hidden="true"
                  className="h-5 w-full origin-left bg-[repeating-linear-gradient(-45deg,#ffffff_0_6px,#111111_6px_12px)] transition-transform duration-300 ease-out group-hover:-rotate-[18deg]"
                />
                <div className="flex flex-1 flex-col items-center justify-center gap-1 p-2">
                  <Film className="h-5 w-5 text-red-400 transition-transform duration-300 group-hover:scale-110" />
                  <span className="font-mono text-[8px] uppercase tracking-widest text-neutral-500">
                    Admit One
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Perforated ticket footer */}
        <div className="relative z-10 mt-6 flex items-center justify-between border-t border-dashed border-white/15 pt-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400 transition-colors group-hover:text-white">
          <span>Reel · Genres · Watchlist</span>
          <span className="inline-flex items-center gap-1 text-red-400">
            Open <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </TiltStage>
  );
}

/** 2. Music — Album Sleeve with Slide-Out Spinning Vinyl Disc */
function VinylSleeveArtifact({
  cat,
  onOpen,
  isPlaying,
  onTogglePlay,
  hasAudio,
}: {
  cat: OffTheClockCategory;
  onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  hasAudio: boolean;
}) {
  return (
    <div className="relative h-full">
      <TiltStage
        onClick={onOpen}
        ariaLabel={`Open ${cat.title} notes`}
        className="rounded-3xl"
      >
        <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-blue-200/80 bg-gradient-to-br from-[#eef4ff] via-white to-neutral-50 p-6 sm:p-7 shadow-[0_18px_40px_-24px_rgba(37,99,235,0.28)] transition-all duration-300 group-hover:border-blue-300 group-hover:shadow-[0_24px_50px_-22px_rgba(37,99,235,0.38)]">
          {/* Top status row */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700">
              <span className="flex items-end gap-[2px] h-2.5" aria-hidden="true">
                {[0, 0.2, 0.4].map((delay, i) => (
                  <motion.span
                    key={i}
                    className="w-[2px] rounded-full bg-blue-600"
                    animate={{ height: isPlaying ? ["30%", "100%", "35%"] : ["35%", "75%", "40%"] }}
                    transition={{
                      duration: isPlaying ? 0.55 : 1.1,
                      repeat: Infinity,
                      delay,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </span>
              {isPlaying ? "Playing preview" : cat.statusLabel}
            </span>
            {cat.isPlaceholder && (
              <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                Draft
              </span>
            )}
          </div>

          {/* Interactive Vinyl Record + Sleeve centerpiece */}
          <div className="relative my-5 flex items-center justify-center py-1">
            <div className="relative h-28 w-44">
              {/* Vinyl disc slides out & spins on hover (and stays out while playing) */}
              <div
                aria-hidden="true"
                className={`absolute left-12 top-1/2 -translate-y-1/2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isPlaying ? "translate-x-10" : "group-hover:translate-x-10"
                }`}
              >
                <motion.div
                  className="relative flex h-24 w-24 items-center justify-center rounded-full border border-neutral-900 bg-[repeating-radial-gradient(circle_at_center,#111_0_2px,#1f2937_2.5px_3.5px)] shadow-lg"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: isPlaying ? 2.4 : 6,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {/* Record glossy reflection */}
                  <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_45deg,transparent_0deg,rgba(255,255,255,0.16)_30deg,transparent_70deg,rgba(255,255,255,0.1)_210deg,transparent_250deg)]" />
                  {/* Classic Blue Center Label */}
                  <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-black bg-blue-600">
                    <span className="h-2.5 w-2.5 rounded-full bg-white border border-black" />
                  </div>
                </motion.div>
              </div>

              {/* Album Sleeve Cover */}
              <div className="relative z-10 flex h-28 w-28 flex-col justify-between overflow-hidden rounded-xl border border-neutral-900 bg-neutral-950 p-3 text-white shadow-xl transition-transform duration-300 group-hover:-rotate-2">
                {cat.spotlight.coverImage ? (
                  <img
                    src={cat.spotlight.coverImage}
                    alt={`${cat.spotlight.title} album cover`}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <>
                    <div aria-hidden="true" className="flex items-center justify-between">
                      <Music2 className="h-4 w-4 text-blue-400" />
                      <span className="font-mono text-[8px] text-white/45">LP-01</span>
                    </div>
                    <div>
                      <p className="font-mono text-[7px] uppercase tracking-widest text-red-400">
                        Side A
                      </p>
                      <p className="font-serif text-sm italic leading-tight text-white">
                        Now Playing
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Title & footer */}
          <div className="relative z-10">
            <h3 className="text-xl font-bold tracking-tight text-black">
              {cat.title}
            </h3>
            <p className="mt-0.5 truncate text-xs text-neutral-500">
              {cat.spotlight.title} · {cat.spotlight.subtitle.split("·")[0].trim()}
            </p>
            <div className="mt-2.5 flex items-center justify-between border-t border-blue-200/60 pt-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500 transition-colors group-hover:text-blue-600">
              <span>Playlists &amp; albums</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </div>
      </TiltStage>

      {/* Sibling Play/Pause button (avoids nesting button inside TiltStage button) */}
      {hasAudio && (
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? `Pause ${cat.spotlight.title} preview` : `Play ${cat.spotlight.title} preview`}
          title={isPlaying ? "Pause preview" : `Play ${cat.spotlight.title}`}
          className={`absolute right-5 top-5 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-neutral-900 shadow-[2px_2px_0_rgba(0,0,0,0.85)] transition-all hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${
            isPlaying
              ? "bg-blue-600 text-white"
              : "bg-white text-black hover:bg-blue-600 hover:text-white"
          }`}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
          )}
        </button>
      )}
    </div>
  );
}

/** 3. Sports — Matchday Pass / Stadium Scoreboard with Rotating Cricket Seam */
function MatchdayScoreboardArtifact({
  cat,
  onOpen,
}: {
  cat: OffTheClockCategory;
  onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <TiltStage
      onClick={onOpen}
      ariaLabel={`Open ${cat.title} notes`}
      className="rounded-3xl"
    >
      <div className="relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-3xl border border-neutral-800 bg-[#0b0b0e] p-6 sm:p-7 text-white shadow-[0_18px_45px_-20px_rgba(0,0,0,0.45)] transition-shadow duration-300 group-hover:shadow-[0_24px_55px_-18px_rgba(226,17,28,0.28)]">
        {/* Rotating cricket ball seam motif peeking from corner */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 opacity-20 transition-all duration-700 group-hover:rotate-45 group-hover:opacity-40"
          fill="none"
        >
          <circle cx="60" cy="60" r="46" stroke="#e2111c" strokeWidth="2.5" />
          <path d="M22 44 Q60 66 98 44" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M22 76 Q60 54 98 76" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />
        </motion.svg>

        {/* Top header */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-200 backdrop-blur-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
            </span>
            {cat.statusLabel}
          </span>
          {cat.isPlaceholder && (
            <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
              Draft
            </span>
          )}
        </div>

        {/* Scoreboard central panel */}
        <div className="relative z-10 my-4 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-xs">
          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-blue-300">
              Matchday Log
            </p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-white">
              {cat.title}
            </h3>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/40 bg-red-600/15 text-red-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
            <Trophy className="h-5 w-5" />
          </div>
        </div>

        {/* Bottom description & cue */}
        <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
          <p className="line-clamp-1 text-xs text-neutral-400">
            {cat.cardSummary}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-300 group-hover:text-white transition-colors">
            Open <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </TiltStage>
  );
}

/** 4. Books — Tactile 3D Hardcover Book That Opens Slightly on Hover */
function HardcoverBookArtifact({
  cat,
  onOpen,
}: {
  cat: OffTheClockCategory;
  onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <TiltStage
      onClick={onOpen}
      ariaLabel={`Open ${cat.title} notes`}
      className="rounded-3xl"
    >
      <div className="relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200/90 bg-[#f8f6f2] p-6 sm:p-7 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.22)] transition-all duration-300 group-hover:border-neutral-300 group-hover:shadow-[0_24px_50px_-20px_rgba(15,23,42,0.28)]">
        {/* Soft paper texture dots */}
        <div
          aria-hidden="true"
          className="bg-halftone-subtle pointer-events-none absolute inset-0 opacity-35"
        />

        {/* Top row */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            {cat.statusLabel}
          </span>
          {cat.isPlaceholder && (
            <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
              Draft
            </span>
          )}
        </div>

        {/* Center row: 3D Book + Title */}
        <div className="relative z-10 my-3 flex items-center gap-6">
          {/* Interactive 3D Hardcover */}
          <div style={{ perspective: 700 }} className="relative h-32 w-24 shrink-0">
            {/* Layered paper pages peeking behind cover */}
            <div
              aria-hidden="true"
              className="absolute inset-y-1 left-2 right-0 rounded-r-md border border-neutral-300 bg-[#fffdf9] shadow-sm flex flex-col justify-center px-2"
            >
              <span className="h-px w-full bg-neutral-200 mb-1.5" />
              <span className="h-px w-4/5 bg-neutral-200 mb-1.5" />
              <span className="h-px w-3/4 bg-neutral-200 mb-1.5" />
              <span className="font-serif text-[7px] italic text-neutral-400">
                Saved lines
              </span>
            </div>

            {/* Front Cover hinges open in 3D on hover */}
            <div
              className="relative flex h-full w-[92%] origin-left flex-col justify-between overflow-hidden rounded-r-lg rounded-l-[2px] border border-neutral-900 bg-neutral-950 p-3 text-white shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:rotateY(-26deg)]"
            >
              {cat.spotlight.coverImage ? (
                <img
                  src={cat.spotlight.coverImage}
                  alt={`${cat.title} cover`}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <>
                  {/* Book spine crease */}
                  <span aria-hidden="true" className="absolute inset-y-0 left-2 w-px bg-white/15" />
                  <BookOpen className="h-4 w-4 text-red-400" />
                  <div>
                    <div className="mb-1 h-px w-6 bg-white/40" />
                    <p className="font-serif text-[11px] italic leading-tight text-white">
                      Reading Notes
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Classic red ribbon bookmark dangling below */}
            <motion.span
              aria-hidden="true"
              className="absolute -bottom-3 left-5 h-5 w-2.5 bg-red-600 shadow-xs [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]"
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-3xl font-normal italic tracking-tight text-black leading-tight">
              {cat.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-600 sm:text-sm">
              {cat.cardSummary}
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="relative z-10 flex items-center justify-between border-t border-neutral-200/80 pt-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500 transition-colors group-hover:text-black">
          <span>Shelf · Passages</span>
          <span className="inline-flex items-center gap-1 text-red-600">
            Open <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </TiltStage>
  );
}

/** Playful mini Lil Spidey hanging beside the OFF THE CLOCK heading */
function OffDutySpidey() {
  const [quote, setQuote] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nextQuote =
      SPIDEY_OFF_DUTY_QUOTES[
        Math.floor(Math.random() * SPIDEY_OFF_DUTY_QUOTES.length)
      ];
    setQuote(nextQuote);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setQuote(null), 2200);

    window.dispatchEvent(
      new CustomEvent("spidey-burst", {
        detail: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      }),
    );
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      <div
        aria-hidden="true"
        className="h-6 w-px border-l border-dashed border-neutral-300"
      />
      <motion.button
        type="button"
        onClick={handleTap}
        aria-label="Tap Lil Spidey for an off-the-clock note"
        whileHover={{ y: 2, rotate: -10, scale: 1.08 }}
        whileTap={{ y: 8, rotate: 8, scale: 0.94 }}
        transition={{ type: "spring", stiffness: 320, damping: 16 }}
        className="group relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black bg-red-600 shadow-[2px_2px_0_rgba(37,99,235,0.45)]"
        title="Tap Lil Spidey"
      >
        <svg viewBox="0 0 24 28" width="16" height="18" fill="none">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 16.5 6 22 12 26C18 22 22 16.5 22 12C22 6.48 17.52 2 12 2Z" fill="#e2111c" />
          <path d="M11.5 13.5C8 13.5 5 11 4 9C6.5 7 10 9 11.5 13.5Z" fill="#ffffff" stroke="#000" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12.5 13.5C16 13.5 19 11 20 9C17.5 7 14 9 12.5 13.5Z" fill="#ffffff" stroke="#000" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {quote && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            className="pointer-events-none absolute -top-1 right-10 whitespace-nowrap rounded-md border border-black bg-white px-2.5 py-1 text-[10px] font-bold text-black shadow-[2px_2px_0_rgba(226,17,28,0.45)]"
          >
            {quote}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function OffTheClock() {
  const [selected, setSelected] = useState<OffTheClockCategory | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerTitleId = useId();

  // Shared audio preview player for Music spotlight ("play the current fav")
  const musicCategory = offTheClockCategories.find((c) => c.id === "music")!;
  const previewUrl = musicCategory.spotlight.audioPreviewUrl;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [previewProgress, setPreviewProgress] = useState(0);
  const [previewError, setPreviewError] = useState<string | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  const toggleMusicPreview = async () => {
    const audio = audioRef.current;
    if (!audio || !previewUrl) return;
    setPreviewError(null);
    if (isPlayingPreview) {
      audio.pause();
      setIsPlayingPreview(false);
      return;
    }
    try {
      await audio.play();
      setIsPlayingPreview(true);
    } catch {
      setIsPlayingPreview(false);
      setPreviewError("Audio preview unavailable — open on Spotify.");
    }
  };

  useEffect(() => {
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selected]);

  const byId = (id: OffTheClockId) =>
    offTheClockCategories.find((c) => c.id === id)!;

  const openCategory =
    (cat: OffTheClockCategory) => (e: React.MouseEvent<HTMLButtonElement>) => {
      lastTriggerRef.current = e.currentTarget;
      setSelected(cat);
    };

  const cinema = byId("cinema");
  const music = byId("music");
  const sports = byId("sports");
  const books = byId("books");

  return (
    <section
      id="off-the-clock"
      aria-labelledby="off-the-clock-heading"
      className="relative overflow-hidden border-t border-neutral-100 bg-neutral-50/60 px-6 py-24 md:px-12"
    >
      <WebCorner position="top-right" className="text-neutral-900/[0.045]" />
      <WebCorner position="bottom-left" className="text-neutral-900/[0.035]" />

      {previewUrl && (
        <audio
          ref={audioRef}
          src={previewUrl}
          preload="none"
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            if (el.duration > 0) {
              setPreviewProgress((el.currentTime / el.duration) * 100);
            }
          }}
          onEnded={() => {
            setIsPlayingPreview(false);
            setPreviewProgress(0);
          }}
          onPause={() => setIsPlayingPreview(false)}
          onError={() => {
            setIsPlayingPreview(false);
            setPreviewError("Audio preview unavailable — open on Spotify.");
          }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-red-600">
                The Human Side
              </p>
              <h2
                id="off-the-clock-heading"
                className="spidey-offset-hover select-none text-3xl font-bold tracking-tight text-black md:text-5xl"
              >
                OFF THE{" "}
                <span className="font-serif font-normal italic text-blue-600">
                  clock
                </span>
              </h2>
              <p className="mt-2.5 max-w-xl text-sm font-medium text-neutral-500 md:text-base">
                Four small windows into what keeps me curious when the IDE is
                closed — hover, tilt, and open any piece.
              </p>
            </div>

            <div className="hidden sm:block">
              <OffDutySpidey />
            </div>
          </div>
        </FadeIn>

        {/* Asymmetric Editorial Desk Grid — zero generic uniform cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <FadeIn delay={0.05} className="md:col-span-7">
            <CinemaTicketArtifact cat={cinema} onOpen={openCategory(cinema)} />
          </FadeIn>
          <FadeIn delay={0.12} className="md:col-span-5">
            <VinylSleeveArtifact
              cat={music}
              onOpen={openCategory(music)}
              isPlaying={isPlayingPreview}
              onTogglePlay={toggleMusicPreview}
              hasAudio={Boolean(previewUrl)}
            />
          </FadeIn>
          <FadeIn delay={0.18} className="md:col-span-5">
            <MatchdayScoreboardArtifact cat={sports} onOpen={openCategory(sports)} />
          </FadeIn>
          <FadeIn delay={0.24} className="md:col-span-7">
            <HardcoverBookArtifact cat={books} onOpen={openCategory(books)} />
          </FadeIn>
        </div>
      </div>

      {/* Centered Editorial Scrapbook Modal with Bendy Arrows, Sticky Notes & Animations */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                role="presentation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onMouseDown={(e) => {
                  if (e.target === e.currentTarget) setSelected(null);
                }}
                className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/65 p-3 backdrop-blur-md sm:p-6"
              >
                <motion.section
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={drawerTitleId}
                  initial={{ opacity: 0, scale: 0.88, y: 36, rotate: -1.2 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 20, rotate: 0.8 }}
                  transition={{ type: "spring", stiffness: 270, damping: 24 }}
                  className="relative my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-2 border-neutral-900 bg-[#faf8f4] text-black shadow-[8px_8px_0_rgba(0,0,0,0.9),14px_14px_0_-4px_rgba(226,17,28,0.45)]"
                >
                  {/* Subtle paper halftone texture */}
                  <div
                    aria-hidden="true"
                    className="bg-halftone-subtle pointer-events-none absolute inset-0 opacity-35"
                  />

                  {/* Animated top classic red -> black -> blue bar */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="sticky top-0 z-30 h-[3px] w-full bg-gradient-to-r from-red-600 via-neutral-900 to-blue-600"
                  />

                  {/* Floating Close Button (zero extra height) */}
                  <div className="sticky top-0 z-30 flex h-0 justify-end overflow-visible pointer-events-none">
                    <motion.button
                      ref={closeButtonRef}
                      type="button"
                      aria-label="Close modal"
                      onClick={() => setSelected(null)}
                      whileHover={{ scale: 1.08, rotate: 90 }}
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 360, damping: 22 }}
                      className="pointer-events-auto mr-5 mt-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-neutral-900 bg-white text-black shadow-[2px_2px_0_rgba(0,0,0,0.85)] transition-colors hover:bg-red-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <X className="h-5 w-5" />
                    </motion.button>
                  </div>

                  {/* Centered Modal Content */}
                  <div className="relative z-10 p-6 sm:p-9">
                    {/* Header: Big Editorial Heading + Arrow Sticky Flag */}
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08, duration: 0.38 }}
                      className="pr-12"
                    >
                      <div className="mb-3 flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-900 bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-800 shadow-xs">
                          <CategoryIcon id={selected.id} className="h-3.5 w-3.5 text-red-500" />
                          {selected.statusLabel}
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                          Off The Clock
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <h3
                          id={drawerTitleId}
                          className="spidey-offset-hover font-serif text-4xl font-normal italic tracking-tight text-black sm:text-5xl leading-[1.05]"
                        >
                          {selected.title}
                        </h3>

                        {/* Arrow-shaped handwritten sticky note beside heading */}
                        <motion.span
                          initial={{ opacity: 0, x: -10, scale: 0.85 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          transition={{ delay: 0.22, type: "spring", stiffness: 280, damping: 18 }}
                          whileHover={{ scale: 1.06, x: 4 }}
                          className={`relative inline-flex items-center py-1 pl-4 pr-6 font-hand text-xl font-bold leading-none text-neutral-900 shadow-[2px_3px_7px_rgba(0,0,0,0.2)] [clip-path:polygon(0_0,calc(100%-12px)_0,100%_50%,calc(100%-12px)_100%,0_100%)] ${STICKY_META[selected.id].bg} ${STICKY_META[selected.id].tilt}`}
                        >
                          <span className="absolute inset-y-0 left-0 w-1.5 bg-black/10" />
                          <span className="relative">{STICKY_META[selected.id].text}</span>
                        </motion.span>
                      </div>
                    </motion.div>

                    {/* Spotlight Card with Masking Tape Strip & Bendy Hand-Drawn Arrow */}
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.16, duration: 0.42 }}
                      className="relative mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
                    >
                      {/* Bendy hand-drawn arrow pointing straight at the spotlight pick */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none hidden sm:flex flex-col items-end shrink-0 -mr-1"
                      >
                        <motion.span
                          initial={{ opacity: 0, rotate: -6 }}
                          animate={{ opacity: 1, rotate: -6 }}
                          transition={{ delay: 0.35 }}
                          className="font-hand text-xl font-bold leading-none text-neutral-800 whitespace-nowrap"
                        >
                          top pick!
                        </motion.span>
                        <svg viewBox="0 0 68 42" width="58" height="36" fill="none" className="text-black overflow-visible">
                          <motion.path
                            d="M6 6 C 14 28, 36 34, 60 22"
                            stroke="currentColor"
                            strokeWidth="2.3"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                          />
                          <motion.path
                            d="M50 18 L62 21.5 L55 32"
                            stroke="currentColor"
                            strokeWidth="2.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.28, delay: 0.92 }}
                          />
                        </svg>
                      </div>

                      {/* Taped Spotlight Card */}
                      <div className="relative flex flex-1 items-center gap-5 rounded-2xl border-2 border-neutral-900 bg-white p-5 shadow-[4px_4px_0_rgba(0,0,0,0.9)] -rotate-[0.4deg] transition-transform duration-300 hover:rotate-0">
                        {/* Subtle masking tape accent on top edge */}
                        <span
                          aria-hidden="true"
                          className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[2deg] rounded-[2px] border border-amber-300/60 bg-amber-100/80 shadow-xs"
                        />

                        <div
                          className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-900 bg-neutral-950 text-white shadow-sm ${
                            selected.spotlight.aspect === "square"
                              ? "h-20 w-20"
                              : selected.spotlight.aspect === "wide"
                                ? "h-20 w-28"
                                : "h-24 w-16"
                          }`}
                        >
                          {selected.spotlight.coverImage ? (
                            <img
                              src={selected.spotlight.coverImage}
                              alt={selected.spotlight.title}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <CategoryIcon id={selected.id} className="h-7 w-7 text-red-400" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-red-600">
                            {selected.spotlight.label ?? "Spotlight"}
                          </p>
                          <p className="mt-1 text-lg font-bold leading-snug text-black sm:text-xl">
                            {selected.spotlight.title}
                          </p>
                          <p className="mt-0.5 text-sm text-neutral-500">
                            {selected.spotlight.subtitle}
                          </p>

                          {(selected.spotlight.audioPreviewUrl || selected.spotlight.link) && (
                            <div className="mt-3 flex flex-wrap items-center gap-2.5">
                              {selected.spotlight.audioPreviewUrl && (
                                <button
                                  type="button"
                                  onClick={toggleMusicPreview}
                                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-neutral-900 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider shadow-[2px_2px_0_rgba(0,0,0,0.85)] transition-all hover:-translate-y-0.5 active:translate-y-0 ${
                                    isPlayingPreview
                                      ? "bg-blue-600 text-white"
                                      : "bg-black text-white hover:bg-blue-600"
                                  }`}
                                >
                                  {isPlayingPreview ? (
                                    <Pause className="h-3 w-3 fill-current" />
                                  ) : (
                                    <Play className="h-3 w-3 translate-x-[0.5px] fill-current" />
                                  )}
                                  <span>{isPlayingPreview ? "Pause preview" : "Play current fav"}</span>
                                </button>
                              )}

                              {selected.spotlight.link && (
                                <a
                                  href={selected.spotlight.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-neutral-50 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-700 transition-colors hover:border-neutral-900 hover:text-black"
                                >
                                  <span>{selected.spotlight.linkLabel ?? "Open link"}</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          )}

                          {selected.spotlight.audioPreviewUrl && (isPlayingPreview || previewProgress > 0) && (
                            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                              <div
                                className="h-full bg-blue-600 transition-[width] duration-200 ease-linear"
                                style={{ width: `${previewProgress}%` }}
                              />
                            </div>
                          )}

                          {selected.spotlight.audioPreviewUrl && previewError && (
                            <p className="mt-2 text-xs font-medium text-red-600">
                              {previewError}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>

                    {/* 2-Column Expressive Groups Grid */}
                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                      {selected.groups.map((group, gIdx) => (
                        <motion.div
                          key={group.heading}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.22 + gIdx * 0.08,
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`rounded-2xl border border-neutral-200/90 bg-white/90 p-5 shadow-xs ${
                            selected.groups.length % 2 === 1 &&
                            gIdx === selected.groups.length - 1
                              ? "md:col-span-2"
                              : ""
                          }`}
                        >
                          <h4 className="mb-3.5 flex items-center gap-2 border-b border-dashed border-neutral-200 pb-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-neutral-800 sm:text-[13px]">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                gIdx % 2 === 0 ? "bg-red-500" : "bg-blue-600"
                              }`}
                            />
                            {group.heading}
                          </h4>

                          <ul className="space-y-3">
                            {group.items.map((item, idx) => (
                              <motion.li
                                key={`${group.heading}-${idx}`}
                                whileHover={{ x: 3, rotate: idx % 2 === 0 ? -0.4 : 0.4 }}
                                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                                className="rounded-xl border border-neutral-200/80 bg-[#fcfbf8] p-3.5 transition-colors hover:border-neutral-900"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex items-start gap-3 min-w-0">
                                    {item.coverImage && (
                                      <img
                                        src={item.coverImage}
                                        alt={item.title}
                                        className={`shrink-0 rounded-md object-cover border border-neutral-300 ${
                                          selected.spotlight.aspect === "square"
                                            ? "h-12 w-12"
                                            : selected.spotlight.aspect === "wide"
                                              ? "h-14 w-20"
                                              : "h-16 w-11"
                                        }`}
                                        loading="lazy"
                                      />
                                    )}
                                    <div className="min-w-0">
                                      <p className="text-[15px] font-bold leading-snug text-black">
                                        {item.link ? (
                                          <a
                                            href={item.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 hover:text-blue-600 hover:underline"
                                          >
                                            <span>{item.title}</span>
                                            <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" />
                                          </a>
                                        ) : (
                                          item.title
                                        )}
                                      </p>
                                      {item.subtitle && (
                                        <p className="mt-0.5 text-xs font-medium text-neutral-500">
                                          {item.subtitle}
                                        </p>
                                      )}
                                      {item.note && (
                                        <p className="mt-1.5 font-hand text-base font-semibold leading-snug text-neutral-700">
                                          &ldquo;{item.note}&rdquo;
                                        </p>
                                      )}
                                    </div>
                                  </div>

                                  {item.tag && (
                                    <span className="shrink-0 rounded-full border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-600">
                                      {item.tag}
                                    </span>
                                  )}
                                </div>
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </div>

                    {selected.externalLink && (
                      <div className="mt-6 flex justify-center">
                        <a
                          href={selected.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-neutral-900 bg-black px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[3px_3px_0_rgba(226,17,28,0.5)] transition-all hover:-translate-y-0.5 hover:bg-neutral-900"
                        >
                          <span>{selected.externalLabel ?? "View list"}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}

                    {/* Subtle Footer Note */}
                    {selected.isPlaceholder && (
                      <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-neutral-300 pt-4 text-xs text-neutral-500">
                        <span className="font-hand text-base font-semibold text-neutral-600">
                          editable scrapbook slots ✎
                        </span>
                        <span>
                          Update entries in{" "}
                          <code className="rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-neutral-800">
                            src/data/offTheClock.ts
                          </code>
                        </span>
                      </div>
                    )}
                  </div>
                </motion.section>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
