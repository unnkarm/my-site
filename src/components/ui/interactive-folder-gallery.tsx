"use client";

import { useEffect, useId, useRef, useState, type SyntheticEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";

export interface ProjectFolderDetail {
  label: string;
  value: string;
}

export type StickyNoteColor = "yellow" | "orange" | "blue" | "green" | "pink";

export interface StickyNoteConfig {
  text: string;
  color: StickyNoteColor;
}

const STICKY_COLORS: Record<StickyNoteColor, string> = {
  yellow: "bg-[#fef08a] text-neutral-900",
  orange: "bg-[#fdba74] text-neutral-900",
  blue: "bg-[#7dd3fc] text-neutral-900",
  green: "bg-[#bef264] text-neutral-900",
  pink: "bg-[#f9a8d4] text-neutral-900",
};

export interface InteractiveFolderGalleryProps {
  folderName: string;
  tagline?: string;
  category?: string;
  status?: string;
  image: string;
  coverImage?: string;
  fallbackImage?: string;
  summary: string;
  details?: ProjectFolderDetail[];
  technologies?: string[];
  year?: string;
  collaboration?: string;
  github?: string;
  demo?: string;
  stickyNote?: StickyNoteConfig;
  featured?: boolean;
  compact?: boolean;
  className?: string;
}

const getCategoryBadgeClass = (category?: string) => {
  if (!category) return "border-neutral-900/20 bg-neutral-950/90 text-white";
  if (
    category.includes("Research") ||
    category.includes("Geospatial") ||
    category.includes("Telemetry")
  ) {
    return "border-red-500/40 bg-neutral-950/90 text-red-200";
  }
  if (category.includes("Systems") || category.includes("Modeling")) {
    return "border-blue-500/40 bg-neutral-950/90 text-blue-200";
  }
  return "border-neutral-700 bg-neutral-950/90 text-white";
};

export function InteractiveFolderGallery({
  folderName,
  tagline,
  category,
  status,
  image,
  coverImage,
  fallbackImage,
  summary,
  details = [],
  technologies = [],
  year,
  collaboration,
  github,
  demo,
  stickyNote,
  className,
}: InteractiveFolderGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(image);
  const [previewAspectRatio, setPreviewAspectRatio] = useState(16 / 9);
  const [activeDetailIdx, setActiveDetailIdx] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogTitleId = useId();

  useEffect(() => {
    setPreviewImage(image);
  }, [image]);

  const updatePreviewAspectRatio = (
    event: SyntheticEvent<HTMLImageElement>,
  ) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    if (naturalWidth > 0 && naturalHeight > 0) {
      setPreviewAspectRatio(naturalWidth / naturalHeight);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  const visibleTech = technologies.slice(0, 2);
  const remainingTech = Math.max(0, technologies.length - 2);

  return (
    <motion.div
      whileHover={{ y: -3, rotate: 0.4 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`group/card relative h-full pt-2.5 ${className || ""}`}
    >
      {/* Arrow-shaped sticky index flag tab with handwritten one-liner */}
      {stickyNote && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -left-2 top-0 z-30 inline-flex items-center py-0.5 pl-3 pr-5 font-hand text-[15px] font-bold leading-tight tracking-tight shadow-[2px_3px_6px_rgba(0,0,0,0.22)] transition-transform duration-300 ease-out [clip-path:polygon(0_0,calc(100%-10px)_0,100%_50%,calc(100%-10px)_100%,0_100%)] -rotate-[2.5deg] group-hover/card:translate-x-1.5 group-hover/card:-translate-y-0.5 group-hover/card:-rotate-[0.8deg] ${
            STICKY_COLORS[stickyNote.color]
          }`}
        >
          {/* Subtle darker adhesive strip on left edge */}
          <span className="absolute inset-y-0 left-0 w-1.5 bg-black/10" />
          <span className="relative whitespace-nowrap">{stickyNote.text}</span>
        </div>
      )}

      <article
        className="relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-neutral-950 text-white shadow-sm transition-all duration-300 group-hover/card:border-red-400/40 group-hover/card:shadow-[4px_4px_0_-2px_rgba(226,17,28,0.28),-2px_-2px_0_-2px_rgba(37,99,235,0.25)]"
      >
      {/* Subtle web-inspired corner filament on hover */}
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        fill="none"
        className="pointer-events-none absolute right-0 top-0 z-20 h-10 w-10 text-neutral-900/60 opacity-0 transition-opacity duration-300 group-hover/card:opacity-45"
      >
        <line x1="40" y1="0" x2="0" y2="40" stroke="currentColor" strokeWidth="0.85" />
        <line x1="40" y1="0" x2="15" y2="40" stroke="currentColor" strokeWidth="0.6" />
        <line x1="40" y1="0" x2="0" y2="16" stroke="currentColor" strokeWidth="0.6" />
        <path d="M40 13 Q30 15 25 23 Q18 30 13 40" stroke="currentColor" strokeWidth="0.65" />
      </svg>

      {/* Compact clickable card trigger */}
      <motion.button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        initial="rest"
        whileHover="hover"
        whileTap={{ scale: 0.985 }}
        variants={{ rest: { y: 0 }, hover: { y: 0 } }}
        className="flex flex-1 cursor-pointer flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500"
      >
        {/* Smaller, tighter thumbnail with crisp paper backdrop for B&W ink sketches */}
        <div className="relative aspect-[16/8.5] w-full overflow-hidden border-b border-white/10 bg-[#f7f6f2]">
          <motion.div
            className="absolute inset-0 z-0 overflow-hidden bg-[#f7f6f2]"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.04 } }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
          >
            <img
              src={coverImage ?? previewImage}
              alt={`${folderName} project preview`}
              className="h-full w-full object-cover"
              loading="lazy"
              draggable={false}
            />
          </motion.div>

          {category && (
            <span
              className={`absolute bottom-2.5 left-2.5 z-10 inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-semibold tracking-wide backdrop-blur-sm ${getCategoryBadgeClass(
                category,
              )}`}
            >
              {category}
            </span>
          )}
        </div>

        {/* Tight card copy */}
        <div className="flex flex-1 flex-col p-3.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-sm font-bold leading-tight tracking-tight sm:text-[15px]">
              {folderName}
            </h3>
            {status && (
              <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white/65">
                {status}
              </span>
            )}
          </div>

          {tagline && (
            <p className="mt-1 line-clamp-1 text-[11px] leading-snug text-white/60">
              {tagline}
            </p>
          )}

          {visibleTech.length > 0 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1">
              {visibleTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9px] font-medium text-white/60"
                >
                  {tech}
                </span>
              ))}
              {remainingTech > 0 && (
                <span className="text-[9px] font-medium text-white/40">
                  +{remainingTech}
                </span>
              )}
            </div>
          )}
        </div>
      </motion.button>

      {/* Slim action bar */}
      <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-white/[0.02] px-3.5 py-2">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-blue-300 transition-colors hover:text-white"
        >
          <span>Explore</span>
          <ArrowUpRight className="h-3 w-3" />
        </button>

        <div className="flex items-center gap-2.5">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${folderName} on GitHub`}
              className="text-white/55 transition-colors hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live ${folderName} project`}
              className="text-blue-300/85 transition-colors hover:text-blue-200"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Upgraded Case Study Walkthrough Modal with Rich Choreography & Larger Readable Type */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                role="presentation"
                className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-md sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24 }}
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) setIsOpen(false);
                }}
              >
                <motion.section
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={dialogTitleId}
                  className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0e0f13] text-white shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9),8px_8px_0_-4px_rgba(226,17,28,0.34),-6px_-6px_0_-4px_rgba(37,99,235,0.34)]"
                  initial={{ opacity: 0, scale: 0.9, y: 40, rotate: -1 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 24, rotate: 0.5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                >
                  {/* Animated Spider-Man top silk accent bar drawing across on open */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="sticky top-0 z-30 h-[3px] w-full bg-gradient-to-r from-red-600 via-white to-blue-600"
                  />

                  {/* Zero-height sticky wrapper so close button stays accessible with ZERO top gap */}
                  <div className="sticky top-0 z-30 h-0 flex justify-end overflow-visible pointer-events-none">
                    <motion.button
                      ref={closeButtonRef}
                      type="button"
                      aria-label="Close project walkthrough"
                      onClick={() => setIsOpen(false)}
                      whileHover={{ scale: 1.08, rotate: 90 }}
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 360, damping: 22 }}
                      className="pointer-events-auto mr-4 mt-4 flex h-10 w-10 items-center justify-center cursor-pointer rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-sm transition-colors hover:border-red-400 hover:bg-red-600/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <X className="h-5 w-5" />
                    </motion.button>
                  </div>

                  {/* Visual Showcase Hero — flush to the top edge */}
                  <motion.div
                    className={`relative block w-full overflow-hidden bg-[#f7f6f2] ${
                      demo ? "cursor-pointer" : "cursor-default"
                    }`}
                    style={{ aspectRatio: Math.max(previewAspectRatio, 1.55) }}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img
                      src={previewImage}
                      alt={`${folderName} project showcase`}
                      className="absolute inset-0 h-full w-full object-cover"
                      onLoad={updatePreviewAspectRatio}
                      onError={() => {
                        if (fallbackImage && previewImage !== fallbackImage) {
                          setPreviewImage(fallbackImage);
                        }
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0e0f13] to-transparent"
                    />
                    {demo && (
                      <a
                        href={demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open the ${folderName} website in a new tab`}
                        className="absolute inset-0"
                      />
                    )}
                  </motion.div>

                  {/* Clear, Spacious, Large-Type Case Study Content */}
                  <div className="flex flex-col gap-7 px-6 pb-8 pt-2 sm:px-9 sm:pb-10">
                    {/* Title & Meta */}
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        {category && (
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-wide ${getCategoryBadgeClass(
                              category,
                            )}`}
                          >
                            {category}
                          </span>
                        )}
                        {status && (
                          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/75">
                            {status}
                          </span>
                        )}
                        {(year || collaboration) && (
                          <span className="text-xs font-medium text-white/50">
                            {[collaboration, year].filter(Boolean).join(" · ")}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <h2
                          id={dialogTitleId}
                          className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] leading-[1.1]"
                        >
                          {folderName}
                        </h2>
                        {stickyNote && (
                          <span
                            className={`relative inline-flex items-center py-0.5 pl-3.5 pr-6 font-hand text-lg font-bold leading-tight shadow-[2px_3px_8px_rgba(0,0,0,0.35)] [clip-path:polygon(0_0,calc(100%-12px)_0,100%_50%,calc(100%-12px)_100%,0_100%)] -rotate-[2deg] ${
                              STICKY_COLORS[stickyNote.color]
                            }`}
                          >
                            <span className="absolute inset-y-0 left-0 w-1.5 bg-black/10" />
                            <span className="relative">{stickyNote.text}</span>
                          </span>
                        )}
                      </div>
                      {tagline && (
                        <p className="mt-2 font-serif text-lg italic text-blue-300 sm:text-xl">
                          {tagline}
                        </p>
                      )}
                    </motion.div>

                    {/* Clear "What problem does this solve?" highlight */}
                    <motion.div
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                      className="relative overflow-hidden rounded-2xl border border-red-500/25 bg-gradient-to-br from-red-500/[0.08] via-white/[0.03] to-transparent p-5 sm:p-6"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 bg-red-500"
                      />
                      <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.18em] text-red-300">
                        The Problem
                      </p>
                      <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                        {summary}
                      </p>
                    </motion.div>

                    {/* Animated Walkthrough Steps — big, scannable, numbered */}
                    {details.length > 0 && (
                      <div className="space-y-4">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">
                          How it works
                        </p>
                        <dl className="grid grid-cols-1 gap-4">
                          {details.map((detail, idx) => {
                            const isActive = activeDetailIdx === idx;
                            return (
                              <motion.div
                                key={detail.label}
                                initial={{ opacity: 0, y: 20, scale: 0.985 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{
                                  delay: 0.24 + idx * 0.08,
                                  duration: 0.42,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                onMouseEnter={() => setActiveDetailIdx(idx)}
                                onMouseLeave={() => setActiveDetailIdx(null)}
                                className={`group/step relative overflow-hidden rounded-2xl border p-5 sm:p-6 transition-all duration-300 ${
                                  isActive
                                    ? "border-blue-400/45 bg-white/[0.06] translate-x-1"
                                    : "border-white/10 bg-white/[0.03]"
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`absolute inset-y-0 left-0 w-1 transition-all duration-300 ${
                                    isActive ? "bg-blue-500" : "bg-white/15"
                                  }`}
                                />
                                <div className="flex items-start gap-4">
                                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/50 font-mono text-xs font-bold text-blue-300">
                                    0{idx + 1}
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300 sm:text-[13px]">
                                      {detail.label}
                                    </dt>
                                    <dd className="mt-2 text-sm leading-relaxed text-white/85 sm:text-[15.5px]">
                                      {detail.value}
                                    </dd>
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </dl>
                      </div>
                    )}

                    {/* Larger Tech Stack Pills */}
                    {technologies.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 + details.length * 0.05, duration: 0.4 }}
                      >
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-white/45">
                          Built with
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {technologies.map((technology, idx) => (
                            <motion.span
                              key={technology}
                              initial={{ opacity: 0, scale: 0.88 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{
                                delay: 0.38 + idx * 0.03,
                                type: "spring",
                                stiffness: 320,
                                damping: 20,
                              }}
                              whileHover={{ y: -2, scale: 1.04 }}
                              className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/85"
                            >
                              {technology}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Prominent Action Buttons */}
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.45, duration: 0.4 }}
                      className="grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2"
                    >
                      {github && (
                        <a
                          href={github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-h-16 items-center gap-3.5 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 transition-all hover:border-white/35 hover:bg-white/10 active:scale-[0.99]"
                        >
                          <Github className="h-5 w-5 shrink-0" />
                          <span>
                            <span className="block text-base font-bold">
                              GitHub
                            </span>
                            <span className="block text-xs text-white/55">
                              Browse the source code
                            </span>
                          </span>
                          <ArrowUpRight className="ml-auto h-5 w-5 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                        </a>
                      )}
                      {demo && (
                        <a
                          href={demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-h-16 items-center gap-3.5 rounded-2xl bg-blue-600 px-5 py-3.5 transition-all hover:bg-blue-500 active:scale-[0.99]"
                        >
                          <ExternalLink className="h-5 w-5 shrink-0" />
                          <span>
                            <span className="block text-base font-bold">
                              Open Live Project
                            </span>
                            <span className="block text-xs text-white/80">
                              Try the deployed app
                            </span>
                          </span>
                          <ArrowUpRight className="ml-auto h-5 w-5 text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                        </a>
                      )}
                    </motion.div>
                  </div>
                </motion.section>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
      </article>
    </motion.div>
  );
}

export { InteractiveFolderGallery as Component };
