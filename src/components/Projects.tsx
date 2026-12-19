/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FadeIn, FadeInStagger, FadeInStaggerItem } from "./MotionReveal";
import { InteractiveFolderGallery } from "@/components/ui/interactive-folder-gallery";
import huddleupCover from "@/assets/images/projects/huddleup.svg";
import type { Project } from "../types";

const mainProjects: Project[] = [
  {
    id: "orvynx",
    title: "OrvynX",
    tagline: "Cricket talent, backed by evidence",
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
    image: "/images/projects/orvynx.svg",
  },
  {
    id: "apexgrid",
    title: "ApexGrid",
    tagline: "Formula 1 visual intelligence",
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
    image: "/images/projects/apexgrid.svg",
  },
  {
    id: "astra",
    title: "ASTRA",
    tagline: "Autonomous spacecraft operations intelligence",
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
        label: "Intelligence pipeline",
        value:
          "The documented system includes EWMA/CUSUM and Isolation Forest anomaly detection, calibrated Random Forest fault diagnosis, and Conformal Ridge prognosis with uncertainty intervals.",
      },
      {
        label: "Safety & scope",
        value:
          "Candidate recovery actions are evaluated against safety constraints and within the simulated twin. ASTRA is an academic simulation; it does not connect to real spacecraft or flight hardware.",
      },
      {
        label: "Architecture",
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
    image: "/images/projects/astra.svg",
  },
  {
    id: "ac-vep",
    title: "AC-VEP",
    tagline: "Ancestry-calibrated non-coding variant effect prediction",
    status: "Research",
    role: "Independent research and platform project.",
    problem:
      "Non-coding genomic variants are difficult to interpret, and predictor calibration can differ across ancestry groups.",
    solution:
      "An active research project and platform architecture for comparing sequence-based variant effect predictions and ancestry-aware calibration.",
    details: [
      {
        label: "Research workflow",
        value:
          "The documented pipeline derives reference/alternate DNA representations, combines model embeddings with conservation, allele-frequency, and regulatory features, then calibrates risk scores by ancestry.",
      },
      {
        label: "Platform workflows",
        value:
          "The repository describes single and batch variant prediction, VCF upload jobs, experiment summaries, population benchmarks, and biological evidence exploration through a Next.js workspace and FastAPI API.",
      },
      {
        label: "Research status",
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
    image: "/images/projects/ac-vep.svg",
  },
  {
    id: "nerv",
    title: "NERV",
    tagline: "Cricket performance intelligence",
    status: "Open source",
    role: "Independent statistical analytics project.",
    problem:
      "Conventional batting and bowling averages can miss how players contribute as match situations and pressure change.",
    solution:
      "A reproducible, descriptive evaluation pipeline that measures cricket performance in context rather than relying on raw aggregates.",
    details: [
      {
        label: "Data & match state",
        value:
          "Ingests IPL and T20I ball-by-ball data, validates source schemas, and reconstructs score, wickets, legal balls remaining, targets, and run rates before each delivery.",
      },
      {
        label: "PressureIQ & VOE",
        value:
          "Calculates a 0–100 pressure score from chase requirements, wickets, balls remaining, and match resources. Batting and bowling contributions are evaluated against contextual peer expectations, including Value Over Expectation.",
      },
      {
        label: "Reliability & evaluation",
        value:
          "Uses empirical-Bayes shrinkage, match-clustered standard errors, confidence intervals, consistency, and minimum sample sizes. Sensitivity analysis compares alternate pressure thresholds, definitions, and rating weights.",
      },
      {
        label: "Outputs & scope",
        value:
          "The Python pipeline produces player ratings, rankings, CSV outputs, visualisations, and PDF reports. The hosted Streamlit demo runs on demo data; the test suite contains 11 pytest cases. This is a transparent statistical system, not a predictive machine-learning model.",
      },
    ],
    tech: [
      "Python",
      "Pandas",
      "Streamlit",
      "Statistical modeling",
      "Pytest",
    ],
    github: "https://github.com/unnkarm/NERV",
    demo: "https://nerv-superr.streamlit.app/",
    image: "/images/projects/nerv.svg",
  },
];

const featuredCollaborations: Project[] = [
  {
    id: "terrex",
    title: "TerreX",
    tagline: "Offline satellite imagery search & change intelligence",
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
        label: "Change analysis",
        value:
          "The project combines image registration, radiometric normalization, quality/cloud masking, spectral indices (NDVI/NDWI/NDBI), deep features, spatial consistency, and confidence evidence to reduce false alarms.",
      },
      {
        label: "My contribution",
        value:
          "Contributed to geospatial ingestion and source handling, including GeoTIFF writing for Bhuvan/MOSDAC, API and change-analysis reliability fixes, and analyst-facing search/review workflows.",
      },
      {
        label: "Architecture & scope",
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
    image: "/images/projects/terrex.svg",
  },
  {
    id: "ibvap",
    title: "IBVAP",
    tagline: "AI-powered CCTV surveillance",
    status: "Local beta",
    role:
      "Collaborative contribution: threat-intelligence architecture and command assistant, with camera/source interface and integration work.",
    collaboration: "Team project",
    problem:
      "Operators need an explainable way to monitor ordinary CCTV, webcam, and RTSP feeds without specialised camera hardware.",
    solution:
      "A local video-analytics platform that detects and tracks people and vehicles, raises rule-based events, and gives operators a unified monitoring console.",
    details: [
      {
        label: "Video analytics",
        value:
          "The verified pipeline includes person/vehicle detection and tracking, face recognition, ANPR, virtual fences and tripwires, direction and suspicious-activity rules, alerts, and event snapshots.",
      },
      {
        label: "Operator console",
        value:
          "The console brings live monitoring, event search/export, camera and zone configuration, threat scoring, feed-integrity checks, and chain-of-custody tools together. Demo setup uses local footage; this is not a public hosted service.",
      },
      {
        label: "My contribution",
        value:
          "Contributed to the threat-fusion/commander-assistant direction and its tool-dispatch integration, alongside collaborative camera and console work.",
      },
      {
        label: "Architecture",
        value:
          "Python, OpenCV, Ultralytics, FastAPI, and PostgreSQL/Prisma power the local analytics API and console. The repository reports CPU demo verification and a pytest suite.",
      },
    ],
    tech: [
      "Python",
      "OpenCV",
      "Ultralytics",
      "FastAPI",
      "PostgreSQL",
      "Prisma",
      "React",
      "WebSockets",
      "Pytest",
    ],
    github: "https://github.com/unnkarm/IBVAP",
    image: "/images/projects/ibvap.svg",
  },
];

const otherCollaborations: Project[] = [
  {
    id: "huddleup",
    title: "HuddleUp",
    tagline: "AI meeting transcription & growth monitoring",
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
    image: huddleupCover,
    coverImage: huddleupCover,
    fallbackImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNFovtm2xXafHJ1DljctAEsS59GMduWxgfHsV7oxx_oOfjUFmTWAjRFCo&s=10",
  },
  {
    id: "mindsaathi",
    title: "MindSaathi",
    tagline: "Cognitive health platform",
    status: "Live",
    role:
      "Collaborative full-stack contribution focused on frontend/API integration and doctor-facing workflows.",
    collaboration: "Team project",
    date: "2025",
    problem:
      "Patients and clinicians need a structured, longitudinal view of cognitive-test results without presenting an educational tool as a diagnosis.",
    solution:
      "A collaborative cognitive-health platform joining neuropsychological tests, normalized scores, progress tracking, and guarded explanations.",
    details: [
      {
        label: "Assessment & scoring",
        value:
          "Memory, digit-span, Stroop, reaction, speech, fluency, and tap tests feed normalized domain scores and configurable low/moderate/elevated risk categories.",
      },
      {
        label: "Patient & clinician workflows",
        value:
          "Patient dashboards show domain breakdowns and trends; doctor workflows include assigned-patient views, score history, messaging, and progress comparisons.",
      },
      {
        label: "Safety & assistant",
        value:
          "NeuroBot uses retrieval and guardrails to explain terms and scores, avoids diagnosis or medication claims, and redirects emergency cases. The project is educational and assistive, not a medical device.",
      },
      {
        label: "My contribution",
        value:
          "Contributed to frontend/backend API integration and doctor-facing navigation and workflow improvements as part of the team.",
      },
    ],
    tech: [
      "React + Vite",
      "FastAPI",
      "Firebase",
      "ML scoring",
      "Progress tracking",
      "RAG",
      "Clinical guardrails",
    ],
    github: "https://github.com/unnkarm/MindSaathi",
    demo: "https://mind-saathi.vercel.app",
    image: "/images/projects/mindsaathi.png",
    coverImage: "/images/projects/mindsaathi.svg",
    fallbackImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy8rJrSv45CKWLdglXxRuTF-WD0-ZMZ6BngH3Nysk-BQ&s=10",
  },
  {
    id: "folio",
    title: "Folio",
    tagline: "AI event photography & album publishing",
    status: "Live",
    role:
      "Collaborative contribution to Quick Builder/upload flows, template/editor UI, and app security/integration.",
    collaboration: "Team of 3",
    date: "2026",
    problem:
      "Event attendees need an easier way to find their photos, while photographers need tools to design, preview, and deliver albums.",
    solution:
      "A collaborative event-photography platform connecting guest photo discovery, a design studio, album previews, and print-ready exports.",
    details: [
      {
        label: "Guest & creator workflows",
        value:
          "Face-matched private galleries and event invitations connect guests with photos. Photographers can import PSD templates, edit album pages on a Konva canvas, and publish designs through a creator portal.",
      },
      {
        label: "Album creation",
        value:
          "Gemini-assisted layout suggestions, interactive 3D/flipbook previews, and server-side high-resolution PDF export support the event-to-print workflow.",
      },
      {
        label: "My contribution",
        value:
          "As one of three collaborators, contributed to the Quick Builder and instant-upload flow, template/editor experience, and backend security/integration work.",
      },
      {
        label: "Architecture",
        value:
          "Next.js, React, TypeScript, Konva, Three.js, and an Express API use PostgreSQL on Supabase, Supabase Auth, and optional Razorpay/Redis integrations.",
      },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Express",
      "Supabase",
      "PostgreSQL",
      "Konva",
      "Three.js",
      "Gemini",
    ],
    github: "https://github.com/Antarik06/Folio",
    demo: "https://folio-wheat-chi.vercel.app/",
    image: "/images/projects/folio.png",
    coverImage: "/images/projects/folio.svg",
    fallbackImage:
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop",
  },
];

const miniProjects: Project[] = [
  {
    id: "walletox",
    title: "WalletOx",
    tagline: "Personal finance, with a predictive lens",
    status: "Streamlit demo",
    role: "Independent project.",
    problem:
      "Simple budgets do not always show spending patterns, irregular transactions, or how much income remains available.",
    solution:
      "A minimalist Streamlit personal-finance dashboard for expense tracking, budget planning, forecasts, anomaly signals, and allocation insights.",
    details: [
      {
        label: "Finance workflows",
        value:
          "Record or import expenses, set monthly income and category budgets, review remaining income, and export transaction data.",
      },
      {
        label: "Analytics",
        value:
          "Linear Regression projects spending from monthly history; Isolation Forest flags unusual transaction amounts. Plotly views include budget gauges, allocation waterfalls, and spending heatmaps.",
      },
      {
        label: "Assistant",
        value:
          "A local query assistant answers questions about the saved transaction data; no external AI service is required by the implemented query flow.",
      },
    ],
    tech: [
      "Python",
      "Streamlit",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Plotly",
    ],
    github: "https://github.com/unnkarm/walletox",
    demo: "https://walletox-j9ap33kwd5xvaa3eycwcli.streamlit.app/",
    image: "/images/projects/walletox.png",
    coverImage: "/images/projects/walletox.svg",
  },
  {
    id: "jobfitx",
    title: "JobFitX",
    tagline: "Resume intelligence & career matching",
    status: "Streamlit demo",
    role: "Independent project.",
    problem:
      "Job seekers need more than a resume category label: they need to understand skill gaps and find relevant roles.",
    solution:
      "A Streamlit career-matching tool that classifies resume text, compares detected skills with role requirements, and provides practical next steps.",
    details: [
      {
        label: "Resume analysis",
        value:
          "Accepts pasted text or PDF resumes, uses TF-IDF and statistical text features with a trained PyTorch classifier to predict job categories, and displays confidence and a resume-strength score.",
      },
      {
        label: "Career guidance",
        value:
          "Extracts skills, surfaces category-specific gaps, generates a simple learning roadmap, and offers resume-content improvement suggestions.",
      },
      {
        label: "Market search",
        value:
          "Searches live job listings through the Adzuna API when configured and includes career resources.",
      },
    ],
    tech: [
      "Python",
      "Streamlit",
      "PyTorch",
      "TF-IDF",
      "Scikit-learn",
      "Plotly",
      "PyPDF2",
    ],
    github: "https://github.com/unnkarm/jobfitx",
    demo: "https://jobfitx-rkl95gfptrbivq4p8rvnae.streamlit.app/",
    image: "/images/projects/jobfitx.png",
    coverImage: "/images/projects/jobfitx.svg",
  },
  {
    id: "vanguardx",
    title: "VanguardX",
    tagline: "Wearable health & recovery analytics",
    status: "Streamlit demo",
    role: "Independent project.",
    problem:
      "Wearable health signals are easier to act on when they are summarized into trends, risk categories, and recovery estimates.",
    solution:
      "A Streamlit health-monitoring prototype that analyzes 14+ physiological inputs to classify fitness status, estimate recovery time, and surface trends.",
    details: [
      {
        label: "Dashboard workflows",
        value:
          "The repository describes personnel overview, individual status prediction, searchable/filterable records, and model/health trend analytics using a synthetic wearable dataset.",
      },
      {
        label: "Models & outputs",
        value:
          "Random Forest, Gradient Boosting, and LSTM models support FIT/MONITOR/HIGH_RISK categorization, recovery-time estimates, and general recommendations. This is a prototype, not clinical advice.",
      },
    ],
    tech: [
      "Python",
      "Streamlit",
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "Plotly",
    ],
    github: "https://github.com/unnkarm/healthdashx",
    demo: "https://vanguardx-mhvdvusptgkamty3zmhy25.streamlit.app/",
    image: "/images/projects/vanguardx.png",
    coverImage: "/images/projects/vanguardx.svg",
  },
  {
    id: "gitnote",
    title: "GitNote",
    tagline: "Private, Line-Level Notes for GitHub and VS Code.",
    status: "Private",
    role: "Independent developer productivity experiment.",
    problem:
      "Notes about unfamiliar code often become separated from the exact lines they explain.",
    solution:
      "Two local-first extensions attach private notes to code lines in GitHub and VS Code without modifying source files or sending notes to a backend.",
    details: [
      {
        label: "Chrome extension",
        value:
          "Manifest V3 tools annotate GitHub file-view lines, highlight saved notes, search across repositories, and jump back to saved locations while handling client-side navigation. A Shadow DOM isolates its interface.",
      },
      {
        label: "VS Code extension",
        value:
          "Commands and context menus add notes; line decorations and hover cards surface them; a sidebar and Quick Pick search browse saved notes. Line positions track insertions and deletions above notes.",
      },
      {
        label: "Local-first design",
        value:
          "The browser uses chrome.storage.local and the editor uses VS Code global state. The extensions are independent, have no backend/account system, and require no external runtime dependencies. The source repository is private and no public demo is listed.",
      },
    ],
    tech: [
      "Chrome Manifest V3",
      "VS Code Extension API",
      "Vanilla JavaScript",
      "HTML / CSS",
      "Shadow DOM",
      "Local storage",
    ],
    github: "https://github.com/unnkarm/gitnoteX.git",
    image: "/images/projects/gitnote.svg",
  },
];

type ProjectGridLayout = "main" | "featured" | "others" | "mini";

function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <FadeInStaggerItem className="h-full">
      <InteractiveFolderGallery
        folderName={project.title}
        tagline={project.tagline}
        status={project.status}
        image={project.image}
        coverImage={project.coverImage}
        fallbackImage={project.fallbackImage}
        summary={project.problem}
        details={[
          { label: "Role & contribution", value: project.role },
          { label: "Project overview", value: project.solution },
          ...(project.details ?? []),
          ...(project.status
            ? [{ label: "Status", value: project.status }]
            : []),
        ]}
        technologies={project.tech}
        year={project.date}
        collaboration={project.collaboration}
        github={project.github}
        demo={project.demo}
      />
    </FadeInStaggerItem>
  );
}

function ProjectGrid({
  projects,
  layout,
}: {
  projects: Project[];
  layout: ProjectGridLayout;
}) {
  const gridClasses: Record<ProjectGridLayout, string> = {
    main: "mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
    featured: "mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
    others: "mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
    mini: "mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
  };

  return (
    <FadeInStagger className={gridClasses[layout]}>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </FadeInStagger>
  );
}

function CategoryHeading({
  id,
  number,
  title,
  description,
}: {
  id: string;
  number: string;
  title: string;
  description: string;
}) {
  return (
    <FadeIn className="mb-8">
      <div className="flex items-start gap-4">
        <span className="pt-1 font-mono text-xs font-bold tracking-widest text-blue-600">
          {number}
        </span>
        <div>
          <h3
            id={id}
            className="text-xl font-bold tracking-tight text-black md:text-2xl"
          >
            {title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-500">
            {description}
          </p>
        </div>
      </div>
    </FadeIn>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-y border-neutral-100 bg-neutral-50/30 px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn className="mb-16 text-center">
          <h2 className="mb-4 select-none text-4xl font-bold tracking-tight text-black md:text-5xl">
            Selected{" "}
            <span className="font-serif font-normal italic text-blue-600">
              work
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-base font-semibold text-neutral-500">
            Independent builds, team collaborations, and focused experiments —
            each with its own case study, technology stack, and links.
          </p>
        </FadeIn>

        <section aria-labelledby="main-projects-heading" className="mb-24">
          <CategoryHeading
            id="main-projects-heading"
            number="01"
            title="MAIN PROJECTS"
            description="Independent, technically substantial products and research systems."
          />
          <ProjectGrid projects={mainProjects} layout="main" />
        </section>

        <section
          aria-labelledby="featured-collaborations-heading"
          className="mb-24 border-t border-neutral-200 pt-14"
        >
          <CategoryHeading
            id="featured-collaborations-heading"
            number="02"
            title="COLLABORATIVE PROJECTS — FEATURED"
            description="Team-built systems with a clear account of my contribution and the work shared across the project."
          />
          <ProjectGrid projects={featuredCollaborations} layout="featured" />
        </section>

        <section
          aria-labelledby="other-collaborations-heading"
          className="mb-24 border-t border-neutral-200 pt-14"
        >
          <CategoryHeading
            id="other-collaborations-heading"
            number="03"
            title="COLLABORATIVE PROJECTS — OTHERS"
            description="Additional team products, presented compactly without losing their individual workflows or contributions."
          />
          <ProjectGrid projects={otherCollaborations} layout="others" />
        </section>

        <section
          aria-labelledby="mini-projects-heading"
          className="border-t border-neutral-200 pt-14"
        >
          <CategoryHeading
            id="mini-projects-heading"
            number="04"
            title="MINI PROJECTS"
            description="Smaller experiments in analytics, machine learning, and developer productivity."
          />
          <ProjectGrid
            projects={miniProjects}
            layout="mini"
          />
        </section>

        <FadeIn className="mt-16 text-center">
          <p className="text-base font-semibold text-neutral-400 md:text-lg">
            Follow{" "}
            <a
              href="https://github.com/unnkarm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              GitHub
            </a>{" "}
            for more projects and collaborations
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
