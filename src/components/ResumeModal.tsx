/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Download, ExternalLink, X } from "lucide-react";

export const RESUME_PDF_URL = "/Unnita_Karmakar_Resume.pdf";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/65 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="relative my-auto flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-2 border-neutral-900 bg-white text-neutral-900 shadow-[8px_8px_0_rgba(0,0,0,0.9),14px_14px_0_-4px_rgba(37,99,235,0.35)]"
          >
            {/* Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-50/90 px-5 py-3.5 sm:px-7">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">
                  Curriculum Vitae
                </p>
                <h2 id={titleId} className="text-sm font-bold text-black sm:text-base">
                  Unnita Karmakar — Resume
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_PDF_URL}
                  download="Unnita_Karmakar_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-neutral-900 bg-black px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-blue-600"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-neutral-700 transition-colors hover:border-neutral-900 hover:text-black sm:inline-flex"
                >
                  <span>Open PDF</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close resume modal"
                  onClick={onClose}
                  className="ml-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-neutral-900 bg-white text-black transition-colors hover:bg-red-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Resume Paper */}
            <div className="overflow-y-auto bg-neutral-100/70 p-4 sm:p-8">
              <article className="mx-auto max-w-[780px] rounded-xl border border-neutral-200 bg-white p-6 text-[13px] leading-relaxed text-neutral-900 shadow-sm sm:p-10">
                {/* Header */}
                <header className="text-center">
                  <h1 className="text-2xl font-extrabold tracking-tight text-black sm:text-3xl">
                    UNNITA KARMAKAR
                  </h1>
                  <p className="mt-1 text-xs font-medium text-neutral-700 sm:text-sm">
                    AI/ML Engineer · Applied Machine Learning · LLM Systems
                  </p>
                  <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-neutral-700">
                    <span>Kolkata, India</span>
                    <span aria-hidden="true">•</span>
                    <a
                      href="mailto:unnitakarmakarwork@gmail.com"
                      className="text-blue-700 hover:underline"
                    >
                      unnitakarmakarwork@gmail.com
                    </a>
                    <span aria-hidden="true">•</span>
                    <a
                      href="https://www.linkedin.com/in/unnita-karmakar-b216a9378"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline"
                    >
                      LinkedIn
                    </a>
                    <span aria-hidden="true">•</span>
                    <a
                      href="https://github.com/unnkarm"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline"
                    >
                      GitHub
                    </a>
                    <span aria-hidden="true">•</span>
                    <span>Portfolio</span>
                  </p>
                </header>

                {/* Summary */}
                <section className="mt-6">
                  <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1f3a60]">
                    Summary
                  </h3>
                  <p className="mt-2 text-neutral-800">
                    Computer Science undergraduate (expected 2028) in Kolkata, focused on applied
                    machine learning and LLM systems. Building projects in personal health
                    intelligence, genomic variant-effect prediction and spacecraft operations
                    intelligence, with a merged open-source pull request to Monid.ai.
                  </p>
                </section>

                {/* Experience */}
                <section className="mt-5">
                  <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1f3a60]">
                    Experience
                  </h3>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-black">
                      Zynvatech Solutions Pvt Ltd — SDE Intern (Remote, Part-Time)
                    </p>
                    <span className="text-xs font-medium text-neutral-600">
                      Mar 2026 – May 2026
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-800">
                    <li>Built responsive frontend UI components with React.</li>
                    <li>
                      Contributed to machine-learning features and vision-language model (VLM)
                      integration workflows.
                    </li>
                  </ul>
                </section>

                {/* Projects */}
                <section className="mt-5">
                  <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1f3a60]">
                    Projects
                  </h3>

                  <div className="mt-2 space-y-3">
                    <div>
                      <p className="font-bold text-black">
                        GRIT — Personal Body &amp; Mind Intelligence Platform
                      </p>
                      <p className="text-xs italic text-neutral-600">
                        Supabase · PostgreSQL · PWA{" "}
                        <span className="not-italic text-neutral-400">|</span>{" "}
                        <a
                          href="https://gritx-three.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="not-italic font-medium text-blue-700 hover:underline"
                        >
                          Live Demo
                        </a>
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-800">
                        <li>
                          Building a privacy-first health assistant that unifies wellbeing and
                          behavioural data.
                        </li>
                        <li>
                          Designed around 2-week habit tests with noisy-day filtering, plus
                          view-only summaries for sharing.
                        </li>
                        <li>
                          Brings together sleep, steps, heart rate and lab reports, with voice
                          logging in English and 10 Indian languages.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="font-bold text-black">
                        AC-VEP — Variant Effect Prediction
                      </p>
                      <p className="text-xs italic text-neutral-600">
                        Genomics · PyTorch · Transformers · LoRA/PEFT · XGBoost · FastAPI{" "}
                        <a
                          href="https://github.com/unnkarm/AC-VEPx"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-1 not-italic font-medium text-blue-700 hover:underline"
                        >
                          Repo Link
                        </a>
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-800">
                        <li>
                          Designed a pipeline combining DNA sequence model embeddings with
                          conservation, allele-frequency and regulatory features, with
                          ancestry-aware calibration of risk scores (research in progress).
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="font-bold text-black">
                        ASTRA — Autonomous Spacecraft Operations Intelligence{" "}
                        <a
                          href="https://astra-rho-rosy.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-1 text-xs font-medium text-blue-700 hover:underline"
                        >
                          Live Demo
                        </a>
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-800">
                        <li>
                          Built a spacecraft digital-twin prototype that turns simulated telemetry
                          into anomaly detection, diagnosis, prognosis and safety-checked recovery
                          actions.
                        </li>
                        <li>
                          Applied EWMA/CUSUM and Isolation Forest for anomaly detection, calibrated
                          Random Forest for fault diagnosis and Conformal Ridge for prognosis with
                          uncertainty intervals.
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Open-Source Contributions */}
                <section className="mt-5">
                  <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1f3a60]">
                    Open-Source Contributions
                  </h3>
                  <p className="mt-2 font-bold text-black">
                    Monid.ai — Open-Source Contributor · PR merged
                  </p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-800">
                    <li>
                      Contributed a merged pull request to the Monid.ai codebase: updated outdated
                      Apify pricing definitions to match published rates (
                      <a
                        href="https://github.com/monid-ai/monid/pull/395"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        PR #395
                      </a>
                      ).
                    </li>
                  </ul>
                </section>

                {/* Leadership */}
                <section className="mt-5">
                  <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1f3a60]">
                    Leadership
                  </h3>
                  <div className="mt-2 space-y-2.5">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-bold text-black">GDG ML Club — ML Club Lead</p>
                        <span className="text-xs font-medium text-neutral-600">
                          Dec 2026-present
                        </span>
                      </div>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-800">
                        <li>
                          Lead the Machine Learning club at Google Developer Groups On-Campus,
                          TMSL, focusing on ML foundations, study jams, workshops and peer-led
                          learning.
                        </li>
                      </ul>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-bold text-black">
                          Eclectica Club, TMSL — Technical Team Member
                        </p>
                        <span className="text-xs font-medium text-neutral-600">
                          Sep 2026-present
                        </span>
                      </div>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-neutral-800">
                        <li>
                          Support web and technical needs for campus events and fests run by the
                          college&apos;s student-governed literary committee.
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Education */}
                <section className="mt-5">
                  <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1f3a60]">
                    Education
                  </h3>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-black">
                      B.Tech, Computer Science and Engineering
                    </p>
                    <span className="text-xs font-medium text-neutral-600">
                      2024 – 2028 (Expected)
                    </span>
                  </div>
                  <p className="text-neutral-800">
                    Techno Main Salt Lake, Kolkata | CGPA: 8.2/10
                  </p>
                </section>

                {/* Technical Skills */}
                <section className="mt-5">
                  <h3 className="border-b border-neutral-900 pb-0.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#1f3a60]">
                    Technical Skills
                  </h3>
                  <ul className="mt-2 space-y-1 text-neutral-800">
                    <li>
                      <span className="font-bold text-black">Programming:</span> Python, C++, SQL,
                      TypeScript
                    </li>
                    <li>
                      <span className="font-bold text-black">Machine Learning:</span> PyTorch,
                      scikit-learn, NumPy, pandas, LoRA/PEFT
                    </li>
                    <li>
                      <span className="font-bold text-black">Computer Vision &amp; Data:</span>{" "}
                      OpenCV, Matplotlib
                    </li>
                    <li>
                      <span className="font-bold text-black">Tools:</span> Git, Linux, Docker,
                      FastAPI, Hugging Face
                    </li>
                  </ul>
                </section>
              </article>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
