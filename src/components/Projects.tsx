/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FadeIn, FadeInStagger, FadeInStaggerItem } from "./MotionReveal";
import { InteractiveFolderGallery } from "@/components/ui/interactive-folder-gallery";
import { Project } from "../types";

export default function Projects() {
  const projects: Project[] = [
    {
      id: "project-3",
      title: "MeetPilot: AI Meeting Assistant",
      date: "2025",
      problem:
        "Teams struggle to keep track of key decisions, action items, and transcripts across multiple online video conferences.",
      solution:
        "Developed an intelligent meeting assistant platform using real-time speech-to-text APIs and LLM summarization pipelines to automatically generate structured summaries and action items.",
      tech: ["Next.js", "FastAPI", "OpenAI API", "WebRTC"],
      github: "https://github.com/unnkarm/meetpilot.git",
      demo: "https://meetpilot-ai-agent.vercel.app",
      image: "/images/projects/meetpilot.png",
      fallbackImage:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNFovtm2xXafHJ1DljctAEsS59GMduWxgfHsV7oxx_oOfjUFmTWAjRFCo&s=10",
    },
    {
      id: "project-2",
      title: "MindSaathi",
      date: "2025",
      problem:
        "Early cognitive changes can be difficult to track consistently, while patients and clinicians need a structured view of cognitive domains, risk patterns, and progress over time.",
      solution:
        "Built a full-stack cognitive risk assessment platform with neuropsychological test modules, normalized scoring, ML-assisted risk categorization, longitudinal dashboards, doctor-patient workflows, and a clinically guarded RAG assistant for safe medical explanations.",
      tech: [
        "React + Vite",
        "FastAPI",
        "ML Scoring Engine",
        "Firebase",
        "RAG NeuroBot",
      ],
      github: "https://github.com/unnkarm/MindSaathi.git",
      demo: "https://mind-saathi.vercel.app",
      image: "/images/projects/mindsaathi.png",
      fallbackImage:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy8rJrSv45CKWLdglXxRuTF-WD0-ZMZ6BngH3Nysk-BQ&s=10",
    },
    {
      id: "project-folio",
      title: "Folio: AI Event Photography Platform",
      date: "2026",
      collaboration: "Team of 3",
      problem:
        "Event attendees struggle to find their photos among thousands of shots, while photographers lack unified tools to design, preview, and print albums.",
      solution:
        "Collaborated with two teammates to build an enterprise event photography platform with AI facial recognition guest portals, an interactive Konva/PSD canvas studio, realistic 3D album previews, and print-ready PDF export.",
      tech: ["Next.js 16", "Three.js", "Gemini AI", "Supabase", "Konva"],
      github: "https://github.com/Antarik06/Folio",
      demo: "https://folio-wheat-chi.vercel.app/",
      image: "/images/projects/folio.png",
      fallbackImage:
        "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop",
    },
  ];

  const miniProjects = [
    {
      title: "VanguardX",
      subtitle: "Predictive Health Intelligence",
      description:
        "Analyzes heart rate, SpO2, and fatigue indicators with Random Forest models to estimate recovery timelines and flag physiological anomalies.",
      focus: "Systems modeling, applied ML",
      techniques: "Feature engineering, ensemble learning",
      github: "https://github.com/unnkarm/healthdashx",
      demo: "https://vanguardx-mhvdvusptgkamty3zmhy25.streamlit.app/",
      image: "/images/projects/vanguardx.png",
      fallbackImage:
        "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "JobFitX",
      subtitle: "NLP-Based Matching Engine",
      description:
        "Aligns job descriptions with resumes using TF-IDF vectorization and semantic similarity scoring to identify role fit and skill gaps.",
      focus: "NLP fundamentals, information retrieval",
      techniques: "Vector space models",
      github: "https://github.com/unnkarm/jobfitx",
      demo: "https://jobfitx-rkl95gfptrbivq4p8rvnae.streamlit.app/",
      image: "/images/projects/jobfitx.png",
      fallbackImage:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "WalletoX",
      subtitle: "Financial Intelligence",
      description:
        "Monitors spending behavior to detect anomalies and forecast future expenses using Isolation Forest and Linear Regression models.",
      focus: "Applied ML, behavioral data analysis",
      techniques: "Unsupervised anomaly detection, regression forecasting",
      github: "https://github.com/unnkarm/walletox",
      demo: "https://walletox-j9ap33kwd5xvaa3eycwcli.streamlit.app/",
      image: "/images/projects/walletox.png",
      fallbackImage:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <section
      id="projects"
      className="border-y border-neutral-100 bg-neutral-50/30 px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn className="mb-16 text-center">
          <h2 className="mb-4 select-none text-4xl font-bold tracking-tight text-black md:text-5xl">
            Check out my{" "}
            <span className="font-serif font-normal italic text-blue-600">
              latest work
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-base font-semibold text-neutral-500">
            Open any project folder to explore its details, repository, live
            deployment, and available reports.
          </p>
        </FadeIn>

        <FadeInStagger className="grid grid-cols-1 justify-center gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {projects.map((project) => (
            <FadeInStaggerItem key={project.id} className="h-full">
              <InteractiveFolderGallery
                className="md:scale-[1.04] lg:scale-[1.05]"
                folderName={project.title}
                image={project.image}
                fallbackImage={project.fallbackImage}
                summary={project.problem}
                details={[{ label: "What I built", value: project.solution }]}
                technologies={project.tech}
                year={project.date}
                collaboration={project.collaboration}
                github={project.github}
                demo={project.demo}
              />
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>

        <div className="mt-20 border-t border-neutral-200 pt-12">
          <FadeIn className="mb-8">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-blue-600">
                Smaller builds, focused experiments
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-black md:text-3xl">
                Mini{" "}
                <span className="font-serif font-normal italic text-blue-600">
                  Projects
                </span>
              </h3>
            </div>
          </FadeIn>

          <FadeInStagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {miniProjects.map((project) => (
              <FadeInStaggerItem key={project.title} className="h-full">
                <InteractiveFolderGallery
                  folderName={project.title}
                  image={project.image}
                  fallbackImage={project.fallbackImage}
                  summary={project.description}
                  details={[
                    { label: "Focus", value: project.focus },
                    { label: "Techniques", value: project.techniques },
                    { label: "Category", value: project.subtitle },
                  ]}
                  github={project.github}
                  demo={project.demo}
                />
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>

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
