/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { FadeIn } from "./MotionReveal";
import { InteractiveFolderGallery, type StickyNoteConfig } from "@/components/ui/interactive-folder-gallery";
import { WebCorner } from "./WebMotifs";
import type { Project } from "../types";

type FocusKey = "applied" | "research" | "engineering";

interface CuratedProject extends Project {
  /** Subtle non-role-title focus areas for understated filtering & grouping */
  focuses: FocusKey[];
  /** Primary display row when viewing All */
  primaryGroup: FocusKey;
  /** Understated domain badge shown on the card (no role labels) */
  badgeLabel: string;
  /** Handwritten arrow sticky flag note */
  stickyNote: StickyNoteConfig;
}

const curatedProjects: CuratedProject[] = [
  {
    id: "ac-vep",
    title: "AC-VEP",
    tagline: "Ancestry-calibrated non-coding variant effect prediction",
    badgeLabel: "Modeling · Research",
    stickyNote: { text: "calibrated by ancestry!", color: "yellow" },
    focuses: ["applied", "research"],
    primaryGroup: "applied",
    status: "Research",
    role: "Independent research and platform project.",
    problem:
      "Non-coding genomic variants are difficult to interpret, and predictor calibration can differ across ancestry groups.",
    solution:
      "An active research project and platform architecture for comparing sequence-based variant effect predictions and ancestry-aware calibration.",
    details: [
      {
        label: "Dataset & methodology",
        value:
          "The documented pipeline derives reference/alternate DNA representations, combines model embeddings with conservation, allele-frequency, and regulatory features, then calibrates risk scores by ancestry.",
      },
      {
        label: "Models & platform setup",
        value:
          "The repository describes single and batch variant prediction, VCF upload jobs, experiment summaries, population benchmarks, and biological evidence exploration through a Next.js workspace and FastAPI API.",
      },
      {
        label: "Evaluation & status",
        value:
          "The repository labels the research and platform architecture as active. Treat model results as research outputs; this project is not a clinical diagnostic tool.",
      },
    ],
    tech: [
      "Next.js",
      "FastAPI",
      "PyTorch",
      "Transformers",
      "PEFT / LoRA",
      "XGBoost",
      "Biopython",
      "PostgreSQL",
      "Celery",
      "MLflow",
    ],
    github: "https://github.com/unnkarm/AC-VEPx",
    image: "/images/projects/ac-vep-sketch.jpg",
    coverImage: "/images/projects/ac-vep-sketch.jpg",
  },
  {
    id: "astra",
    title: "ASTRA",
    tagline: "Autonomous spacecraft operations intelligence",
    badgeLabel: "Applied Systems",
    stickyNote: { text: "space fault twin", color: "blue" },
    focuses: ["applied"],
    primaryGroup: "applied",
    status: "Prototype",
    role: "Independent research and engineering project.",
    problem:
      "Spacecraft operators need ways to understand simulated faults and compare recovery options when real-time human intervention is constrained.",
    solution:
      "A spacecraft digital-twin and monitoring prototype that turns simulated telemetry into anomaly, diagnosis, prognosis, and safety-checked recovery workflows.",
    details: [
      {
        label: "Digital twin & telemetry",
        value:
          "Simulates spacecraft subsystems and controlled fault scenarios, then streams telemetry and health state to a React monitoring console.",
      },
      {
        label: "Models & intelligence pipeline",
        value:
          "The documented system includes EWMA/CUSUM and Isolation Forest anomaly detection, calibrated Random Forest fault diagnosis, and Conformal Ridge prognosis with uncertainty intervals.",
      },
      {
        label: "Safety & limitations",
        value:
          "Candidate recovery actions are evaluated against safety constraints and within the simulated twin. ASTRA is an academic simulation; it does not connect to real spacecraft or flight hardware.",
      },
      {
        label: "System architecture",
        value:
          "React, TypeScript, Vite, and Tailwind frontend; Python, FastAPI, and Pydantic backend; SQLite analysis records; REST and WebSocket telemetry; Docker backend and Vercel frontend configuration.",
      },
    ],
    tech: [
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "Scikit-learn",
      "SQLite",
      "WebSockets",
      "Pytest",
    ],
    github: "https://github.com/unnkarm/astraX",
    demo: "https://astra-rho-rosy.vercel.app/",
    image: "/images/projects/astra-sketch.jpg",
    coverImage: "/images/projects/astra-sketch.jpg",
  },
  {
    id: "apexgrid",
    title: "ApexGrid",
    tagline: "Formula 1 visual intelligence",
    badgeLabel: "Telemetry · Signals",
    stickyNote: { text: "tyre wear + live chat", color: "orange" },
    focuses: ["research"],
    primaryGroup: "research",
    status: "Live",
    role: "Independent full-stack project.",
    problem:
      "Race data, strategy context, and fan conversation are often fragmented across separate tools and communities.",
    solution:
      "A deployed Formula 1 platform pairing race intelligence and strategy analysis with a persistent fan community.",
    details: [
      {
        label: "Race data & telemetry",
        value:
          "FastAPI routes expose driver and constructor standings, race schedules, results, lap times, pit stops, and driver seasons/results. Jolpica F1 supplies race data; OpenF1 and FastF1 supply current and historical session telemetry.",
      },
      {
        label: "Strategy & race analysis",
        value:
          "A Kalman-filter tyre-degradation model supports strategy analysis and stint visualisation. GridBot provides authenticated, rate-limited Gemini race explanations with fallback handling.",
      },
      {
        label: "Community & live rooms",
        value:
          "PostgreSQL-backed accounts, posts, upvotes, reactions, comments, team garages, and race prediction contests power the community. Authenticated WebSocket rooms persist messages, enforce room and message limits, support moderation, and use optional Redis Pub/Sub for multi-instance fan-out.",
      },
      {
        label: "Architecture & data handling",
        value:
          "React single-page frontend and FastAPI backend use SQLAlchemy and PostgreSQL, with Docker Compose, Nginx, and optional Redis. When upstream telemetry is unavailable, the API can return explicitly labelled demo snapshots. Deployments are listed on Vercel and Render.",
      },
    ],
    tech: [
      "React",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "WebSockets",
      "Redis",
      "OpenF1",
      "Docker",
    ],
    github: "https://github.com/unnkarm/ApexGridX",
    demo: "https://apex-grid-x.vercel.app",
    image: "/images/projects/apexgrid-sketch.jpg",
    coverImage: "/images/projects/apexgrid-sketch.jpg",
  },
  {
    id: "terrex",
    title: "TerreX",
    tagline: "Offline satellite imagery search & change intelligence",
    badgeLabel: "Geospatial · Analysis",
    stickyNote: { text: "offline Earth search", color: "green" },
    focuses: ["research"],
    primaryGroup: "research",
    status: "Prototype",
    role:
      "Collaborative contribution: geospatial data ingestion and change-analysis reliability, including Bhuvan/MOSDAC GeoTIFF handling, registration/classifier robustness, and API test work.",
    collaboration: "Team project",
    problem:
      "Satellite analysts need to find relevant locations and separate meaningful physical change from clouds, seasons, lighting shifts, and image misalignment.",
    solution:
      "An offline geospatial intelligence platform for satellite-image discovery and multi-temporal change review.",
    details: [
      {
        label: "Analyst workflow",
        value:
          "Search an imagery archive by text or reference image, filter candidate locations, inspect before/after scenes, and review change evidence and source provenance.",
      },
      {
        label: "Methodology & change analysis",
        value:
          "The project combines image registration, radiometric normalization, quality/cloud masking, spectral indices (NDVI/NDWI/NDBI), deep features, spatial consistency, and confidence evidence to reduce false alarms.",
      },
      {
        label: "My contribution",
        value:
          "Contributed to geospatial ingestion and source handling, including GeoTIFF writing for Bhuvan/MOSDAC, API and change-analysis reliability fixes, and analyst-facing search/review workflows.",
      },
      {
        label: "Architecture & limitations",
        value:
          "Next.js/React and FastAPI/Python use Rasterio/GDAL, OpenCV, Qdrant, and PostgreSQL/PostGIS. The repository documents local/offline operation; model weights and some capabilities require staging or further validation.",
      },
    ],
    tech: [
      "Next.js",
      "FastAPI",
      "Python",
      "Rasterio / GDAL",
      "OpenCV",
      "RemoteCLIP",
      "Prithvi-EO",
      "Qdrant",
      "PostGIS",
    ],
    github: "https://github.com/unnkarm/terreX",
    image: "/images/projects/terrex-sketch.jpg",
    coverImage: "/images/projects/terrex-sketch.jpg",
  },
  {
    id: "orvynx",
    title: "OrvynX",
    tagline: "Cricket talent, backed by evidence",
    badgeLabel: "Full-Stack Product",
    stickyNote: { text: "pose checks for batters", color: "pink" },
    focuses: ["engineering"],
    primaryGroup: "engineering",
    status: "Live",
    role: "Independent full-stack project.",
    problem:
      "Emerging cricketers need a credible way to document their journey and reach coaches, scouts, and opportunities beyond their existing network.",
    solution:
      "A deployed cricket talent platform connecting player identity, evidence-backed performance, discovery, and sporting opportunities.",
    details: [
      {
        label: "Athlete & community workflows",
        value:
          "JWT-authenticated profiles capture cricket career history, sourced statistics, achievements, and media. Athlete-owned match and training posts support all/following feeds, likes, comments, follows, and an activity timeline.",
      },
      {
        label: "Video performance studio",
        value:
          "Private video workflows extract frames with OpenCV and estimate pose landmarks with MediaPipe, including stance, head, front-foot, and torso-lean indicators. The product supports annotated samples and comparisons of compatible reports.",
      },
      {
        label: "Discovery & opportunities",
        value:
          "Athlete search, shortlisting, explicit visibility filters, and coarse state-level distribution connect profiles with scouts and coaches. Private season recaps, shareable dossiers with print-to-PDF, and trials, sponsorship, and recruitment listings complete the platform workflows.",
      },
      {
        label: "Architecture & deployment",
        value:
          "Next.js frontend with a Python/FastAPI backend, PostgreSQL and SQLAlchemy data models, Alembic migrations, Cloudinary media support, Docker Compose, and pytest. The project lists a Vercel frontend and Render backend deployment.",
      },
    ],
    tech: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "OpenCV",
      "MediaPipe",
      "Docker",
    ],
    github: "https://github.com/unnkarm/orvynX",
    demo: "https://orvyn-x.vercel.app",
    image: "/images/projects/orvynx-sketch.jpg",
    coverImage: "/images/projects/orvynx-sketch.jpg",
  },
  {
    id: "huddleup",
    title: "HuddleUp",
    tagline: "AI meeting transcription & growth monitoring",
    badgeLabel: "Backend · Workflows",
    stickyNote: { text: "audio -> clean notes", color: "yellow" },
    focuses: ["engineering"],
    primaryGroup: "engineering",
    status: "Beta",
    role:
      "Collaborative engineering on meeting capture, transcription, workspace APIs, and product workflows.",
    collaboration: "Team project",
    date: "2025",
    problem:
      "Hackathon clubs and early-stage startups need a dependable record of decisions, tasks, and progress across recurring meetings.",
    solution:
      "A collaborative meeting workspace for transcription, searchable meeting knowledge, and team follow-through.",
    details: [
      {
        label: "Meeting workflow",
        value:
          "Create a workspace, upload a recording, follow queued-to-completed processing, and review timestamped transcript turns, summaries, tasks, and decisions. A clearly marked sample workspace is available through Explore Demo.",
      },
      {
        label: "Intelligence & review",
        value:
          "Users can edit meeting interpretations, ask cited questions over workspace material, search meeting/document knowledge, and review tasks, decisions, bookmarks, and approximate speaking metrics.",
      },
      {
        label: "My contribution",
        value:
          "Collaborated on meeting capture and transcription flows, workspace API integration, and the product's review and follow-through experience.",
      },
      {
        label: "Architecture & limits",
        value:
          "React/Vite frontend with FastAPI, PostgreSQL/pgvector, Celery, and local faster-whisper/Ollama services. Live meetings use the Vexa engine; default local transcription labels one speaker and does not verify identity.",
      },
    ],
    tech: [
      "React",
      "Vite",
      "FastAPI",
      "PostgreSQL + pgvector",
      "Celery",
      "faster-whisper",
      "Ollama",
      "Vexa",
    ],
    github: "https://github.com/unnkarm/huddleup.git",
    demo: "https://huddleupx.vercel.app",
    image: "/images/projects/huddleup-sketch.jpg",
    coverImage: "/images/projects/huddleup-sketch.jpg",
  },
];

const GROUPS: Array<{
  key: FocusKey;
  number: string;
  title: string;
  description: string;
  alsoNote?: { text: string; targetId?: string; linkLabel?: string };
}> = [
  {
    key: "applied",
    number: "01",
    title: "INTELLIGENT SYSTEMS",
    description:
      "Applied pipelines covering calibration, anomaly detection, diagnosis, and uncertainty-aware outputs.",
    alsoNote: {
      text: "Paired with",
      targetId: "spotlight",
      linkLabel: "GRIT in the Spotlight",
    },
  },
  {
    key: "research",
    number: "02",
    title: "DATA & ANALYSIS",
    description:
      "Signal processing, telemetry modeling, and multi-temporal change analysis — alongside AC-VEP above.",
  },
  {
    key: "engineering",
    number: "03",
    title: "END-TO-END PRODUCTS",
    description:
      "Deployed backends, APIs, data models, and collaborative workflows built for real use.",
    alsoNote: {
      text: "Paired with",
      targetId: "spotlight",
      linkLabel: "GRIT in the Spotlight",
    },
  },
];

const FILTER_OPTIONS: Array<{ id: "all" | FocusKey; label: string }> = [
  { id: "all", label: "All" },
  { id: "applied", label: "Systems & Modeling" },
  { id: "research", label: "Data & Analysis" },
  { id: "engineering", label: "Backend & Product" },
];

function ProjectCard({
  project,
  featured = false,
  compact = true,
  index = 0,
}: {
  project: CuratedProject;
  featured?: boolean;
  compact?: boolean;
  index?: number;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.28,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <InteractiveFolderGallery
        folderName={project.title}
        tagline={project.tagline}
        category={project.badgeLabel}
        status={project.status}
        image={project.image}
        coverImage={project.coverImage}
        fallbackImage={project.fallbackImage}
        summary={project.problem}
        featured={featured}
        compact={compact}
        details={[
          { label: "Role & contribution", value: project.role },
          { label: "Overview", value: project.solution },
          ...(project.details ?? []),
        ]}
        technologies={project.tech}
        year={project.date}
        collaboration={project.collaboration}
        github={project.github}
        demo={project.demo}
        stickyNote={project.stickyNote}
      />
    </motion.div>
  );
}

function GroupHeader({
  id,
  number,
  title,
  description,
  alsoNote,
}: {
  id: string;
  number: string;
  title: string;
  description: string;
  alsoNote?: { text: string; targetId?: string; linkLabel?: string };
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mb-6"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="pt-1 font-mono text-xs font-bold tracking-widest text-blue-600">
            {number}
          </span>
          <div>
            <h3
              id={id}
              className="text-lg font-bold tracking-tight text-black md:text-xl"
            >
              {title}
            </h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-neutral-500">
              {description}
            </p>
          </div>
        </div>

        {alsoNote?.targetId && alsoNote.linkLabel && (
          <button
            type="button"
            onClick={() =>
              document
                .getElementById(alsoNote.targetId!)
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-1 text-[11px] font-semibold text-neutral-400 transition-colors hover:text-blue-600"
          >
            <span>{alsoNote.text}</span>
            <span className="text-neutral-700 underline decoration-neutral-300 underline-offset-2 hover:text-blue-600">
              {alsoNote.linkLabel}
            </span>
            <ArrowUp className="h-3 w-3" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<"all" | FocusKey>("all");

  const filteredProjects =
    activeFilter === "all"
      ? []
      : curatedProjects.filter((p) => p.focuses.includes(activeFilter));

  const showSpotlightNote =
    activeFilter === "applied" || activeFilter === "engineering";

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-y border-neutral-100 bg-neutral-50/40 px-6 py-20 md:px-12"
    >
      <WebCorner position="top-right" className="text-neutral-900/[0.045]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <FadeIn className="mb-12 text-center">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-600">
            Selected Work
          </p>
          <h2 className="mb-3 select-none text-3xl font-bold tracking-tight text-black md:text-5xl">
            Curated{" "}
            <span className="font-serif font-normal italic text-blue-600">
              projects
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm font-medium text-neutral-500 md:text-base">
            A focused set of builds spanning intelligent pipelines, analysis,
            and production engineering — open any folder for the case study.
          </p>

          {/* Subtle filter tabs (no explicit role-title labels) */}
          <div
            role="tablist"
            aria-label="Filter projects by focus"
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-neutral-200/80 bg-white p-1.5 shadow-xs"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-wide transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectsFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-black shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          {activeFilter === "all" ? (
            <motion.div
              key="projects-all"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-12"
            >
              {GROUPS.map((group, idx) => {
                const items = curatedProjects.filter(
                  (p) => p.primaryGroup === group.key,
                );
                return (
                  <section
                    key={group.key}
                    aria-labelledby={`group-${group.key}-heading`}
                    className={
                      idx > 0 ? "border-t border-neutral-200/80 pt-10" : ""
                    }
                  >
                    <GroupHeader
                      id={`group-${group.key}-heading`}
                      number={group.number}
                      title={group.title}
                      description={group.description}
                      alsoNote={group.alsoNote}
                    />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((project, pIdx) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          compact
                          index={pIdx}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`projects-${activeFilter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {showSpotlightNote && (
                <div className="mb-5 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("spotlight")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-600 shadow-xs transition-colors hover:border-red-300 hover:text-black"
                  >
                    <span>Also featured above:</span>
                    <span className="font-bold text-black">GRIT</span>
                    <ArrowUp className="h-3 w-3 text-red-500" />
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, pIdx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    compact
                    index={pIdx}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <FadeIn className="mt-14 text-center">
          <p className="text-sm font-semibold text-neutral-400 md:text-base">
            Additional experiments and archives on{" "}
            <a
              href="https://github.com/unnkarm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              GitHub
            </a>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
