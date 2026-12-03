"use client";

import { useEffect, useId, useRef, useState, type SyntheticEvent } from "react";
import { motion } from "motion/react";
import { createPortal } from "react-dom";
import { ExternalLink, Github, FolderOpen, X } from "lucide-react";

export interface ProjectFolderDetail {
  label: string;
  value: string;
}

export interface InteractiveFolderGalleryProps {
  folderName: string;
  image: string;
  fallbackImage?: string;
  summary: string;
  details?: ProjectFolderDetail[];
  technologies?: string[];
  year?: string;
  collaboration?: string;
  github?: string;
  demo?: string;
  className?: string;
}

export function InteractiveFolderGallery({
  folderName,
  image,
  fallbackImage,
  summary,
  details = [],
  technologies = [],
  year,
  collaboration,
  github,
  demo,
  className,
}: InteractiveFolderGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState(image);
  const [previewAspectRatio, setPreviewAspectRatio] = useState(16 / 9);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogTitleId = useId();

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

  return (
    <article className={`overflow-visible ${className || ""}`}>
      <motion.button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        initial="rest"
        whileHover="hover"
        whileTap={{ scale: 0.99 }}
        variants={{
          rest: { y: 0 },
          hover: { y: -4 },
        }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="group relative block w-full cursor-pointer overflow-visible rounded-2xl border border-white/20 bg-neutral-950 text-left shadow-lg transition-shadow hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <div
          className="relative w-full overflow-visible bg-neutral-950"
          style={{ aspectRatio: previewAspectRatio }}
        >
          <motion.div
            className="absolute inset-0 z-0 overflow-hidden rounded-2xl bg-neutral-950 shadow-lg"
            variants={{
              rest: { y: 0, scale: 1, zIndex: 0 },
              hover: { y: -14, scale: 1.025, zIndex: 10 },
            }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          >
            <img
              src={previewImage}
              alt={`${folderName} landing page`}
              className="h-full w-full object-contain"
              loading="lazy"
              draggable={false}
              onLoad={updatePreviewAspectRatio}
              onError={() => {
                if (fallbackImage && previewImage !== fallbackImage) {
                  setPreviewImage(fallbackImage);
                }
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-white shadow-lg backdrop-blur-xl">
              <FolderOpen className="h-3 w-3" />
              Project folder
            </span>
          </motion.div>
          <motion.div
            className="absolute inset-x-4 bottom-6 z-20 flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-white/15 px-4 py-3 text-white shadow-xl backdrop-blur-xl"
          >
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-sm font-bold leading-tight sm:text-base">
                {folderName}
              </h3>
              {(year || collaboration) && (
                <p className="mt-1 text-[10px] text-white/75">
                  {[year, collaboration].filter(Boolean).join(" · ")}
                </p>
              )}
            </div>
            <span className="shrink-0 rounded-full border border-white/25 bg-white/20 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm backdrop-blur-md transition-colors group-hover:bg-white/30">
              Open
            </span>
          </motion.div>
        </div>
      </motion.button>

      {isOpen &&
        createPortal(
          <motion.div
            role="presentation"
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby={dialogTitleId}
              className="relative my-auto max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111] text-white shadow-2xl"
              initial={{ opacity: 0, scale: 0.88, y: 36 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
            >
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project preview"
                onClick={() => setIsOpen(false)}
                className="absolute right-3 top-3 z-10 rounded-full border border-white/20 bg-black/60 p-2 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div>
                <motion.a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the ${folderName} website in a new tab`}
                  className={`relative block w-full overflow-hidden bg-neutral-950 ${
                    demo ? "cursor-pointer" : "cursor-default"
                  }`}
                  style={{ aspectRatio: previewAspectRatio }}
                  initial={{ scale: 0.94 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.35 }}
                >
                  <img
                    src={previewImage}
                    alt={`${folderName} landing page preview`}
                    className="absolute inset-0 h-full w-full object-contain"
                    onLoad={updatePreviewAspectRatio}
                    onError={() => {
                      if (fallbackImage && previewImage !== fallbackImage) {
                        setPreviewImage(fallbackImage);
                      }
                    }}
                  />
                </motion.a>

                <div className="flex flex-col gap-5 p-5 sm:p-7">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400">
                      Project folder
                    </p>
                    <h2
                      id={dialogTitleId}
                      className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
                    >
                      {folderName}
                    </h2>
                    {(year || collaboration) && (
                      <p className="mt-1 text-xs text-white/50">
                        {[year, collaboration].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed text-white/70">
                    {summary}
                  </p>

                  {details.length > 0 && (
                    <dl className="space-y-3 border-t border-white/10 pt-4">
                      {details.map((detail) => (
                        <div key={detail.label}>
                          <dt className="text-[10px] font-bold uppercase tracking-widest text-blue-300">
                            {detail.label}
                          </dt>
                          <dd className="mt-1 text-xs leading-relaxed text-white/65">
                            {detail.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-semibold text-white/65"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-16 items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 transition-colors hover:border-white/30 hover:bg-white/10"
                      >
                        <Github className="h-5 w-5 shrink-0" />
                        <span>
                          <span className="block text-sm font-bold">
                            GitHub
                          </span>
                          <span className="block text-[11px] text-white/50">
                            Browse the source code
                          </span>
                        </span>
                        <ExternalLink className="ml-auto h-4 w-4 text-white/50" />
                      </a>
                    )}
                    {demo && (
                      <a
                        href={demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-16 items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 transition-colors hover:bg-blue-500"
                      >
                        <ExternalLink className="h-5 w-5 shrink-0" />
                        <span>
                          <span className="block text-sm font-bold">
                            Website
                          </span>
                          <span className="block text-[11px] text-white/75">
                            Open the live project
                          </span>
                        </span>
                        <ExternalLink className="ml-auto h-4 w-4 text-white/75" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.section>
          </motion.div>,
          document.body,
        )}
    </article>
  );
}

export { InteractiveFolderGallery as Component };
