/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "./MotionReveal";
import { Github, ExternalLink, Code2, Users } from "lucide-react";
import { Project } from "../types";

export default function Projects() {
  const projects: Project[] = [
    
    {
      id: "project-3",
      title: "MeetPilot: AI Meeting Assistant",
      date: "2025",
      problem: "Teams struggle to keep track of key decisions, action items, and transcripts across multiple online video conferences.",
      solution: "Developed an intelligent meeting assistant platform using real-time speech-to-text APIs and LLM summarization pipelines to automatically generate structured summaries and action items.",
      tech: ["Next.js", "FastAPI", "OpenAI API", "WebRTC"],
      github: "https://github.com/unnkarm/meetpilot.git",
      demo: "https://meetpilot-ai-agent.vercel.app",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNFovtm2xXafHJ1DljctAEsS59GMduWxgfHsV7oxx_oOfjUFmTWAjRFCo&s=10",
    },
    {
      id: "project-2",
      title: "MindSaathi",
      date: "2025",
      problem: "Early cognitive changes can be difficult to track consistently, while patients and clinicians need a structured view of cognitive domains, risk patterns, and progress over time.",
      solution: "Built a full-stack cognitive risk assessment platform with neuropsychological test modules, normalized scoring, ML-assisted risk categorization, longitudinal dashboards, doctor-patient workflows, and a clinically guarded RAG assistant for safe medical explanations.",
      tech: ["React + Vite", "FastAPI", "ML Scoring Engine", "Firebase", "RAG NeuroBot"],
      github: "https://github.com/unnkarm/MindSaathi.git",
      demo: "https://mind-saathi.vercel.app",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy8rJrSv45CKWLdglXxRuTF-WD0-ZMZ6BngH3Nysk-BQ&s=10",
    },
    {
      id: "project-folio",
      title: "Folio: AI Event Photography Platform",
      date: "2026",
      collaboration: "Team of 3",
      problem: "Event attendees struggle to find their photos among thousands of shots, while photographers lack unified tools to design, preview, and print albums.",
      solution: "Collaborated with two teammates to build an enterprise event photography platform with AI facial recognition guest portals, an interactive Konva/PSD canvas studio, realistic 3D album previews, and print-ready PDF export.",
      tech: ["Next.js 16", "Three.js", "Gemini AI", "Supabase", "Konva"],
      github: "https://github.com/Antarik06/Folio",
      demo: "https://folio-wheat-chi.vercel.app/",
      image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop",
    },
  ];

  const miniProjects = [
    {
      title: "VanguardX",
      subtitle: "Predictive Health Intelligence",
      description: "Analyzes heart rate, SpO2, and fatigue indicators with Random Forest models to estimate recovery timelines and flag physiological anomalies.",
      focus: "Systems modeling, applied ML",
      techniques: "Feature engineering, ensemble learning",
      github: "https://github.com/unnkarm/healthdashx",
      demo: "https://vanguardx-mhvdvusptgkamty3zmhy25.streamlit.app/",
    },
    {
      title: "JobFitX",
      subtitle: "NLP-Based Matching Engine",
      description: "Aligns job descriptions with resumes using TF-IDF vectorization and semantic similarity scoring to identify role fit and skill gaps.",
      focus: "NLP fundamentals, information retrieval",
      techniques: "Vector space models",
      github: "https://github.com/unnkarm/jobfitx",
      demo: "https://jobfitx-rkl95gfptrbivq4p8rvnae.streamlit.app/",
    },
    {
      title: "WalletoX",
      subtitle: "Financial Intelligence",
      description: "Monitors spending behavior to detect anomalies and forecast future expenses using Isolation Forest and Linear Regression models.",
      focus: "Applied ML, behavioral data analysis",
      techniques: "Unsupervised anomaly detection, regression forecasting",
      github: "https://github.com/unnkarm/walletox",
      demo: "https://walletox-j9ap33kwd5xvaa3eycwcli.streamlit.app/",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-neutral-50/30 border-y border-neutral-100">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4 select-none">
            Check out my <span className="font-serif italic font-normal text-blue-600">latest work</span>
          </h2>
          <p className="text-base text-neutral-500 font-semibold max-w-xl mx-auto">
            A handpicked selection of production-grade software applications — spanning deep learning, agentic pipelines, and full-stack sports systems.
          </p>
        </FadeIn>

        {/* Projects Grid - Centered auto-fit layout */}
        <FadeInStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {projects.map((project) => (
            <div key={project.id} className="h-full w-full">
              <FadeInStaggerItem className="h-full">
                <div className="group relative flex flex-col h-full bg-white border border-neutral-150 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden text-left">
                  {/* Easter Egg: Delicate corner spiderweb appears on hover */}
                  <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 overflow-hidden">
                    <svg viewBox="0 0 64 64" className="w-full h-full text-red-500/40" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <line x1="64" y1="0" x2="0" y2="64" />
                      <line x1="64" y1="0" x2="18" y2="64" strokeDasharray="2 2" />
                      <line x1="64" y1="0" x2="40" y2="64" />
                      <line x1="64" y1="0" x2="0" y2="40" />
                      <line x1="64" y1="0" x2="0" y2="18" strokeDasharray="2 2" />
                      <path d="M 64 16 C 50 16, 48 32, 48 0" />
                      <path d="M 64 32 C 38 32, 32 38, 32 0" />
                      <path d="M 64 48 C 26 48, 16 52, 16 0" />
                    </svg>
                  </div>
                  
                  {/* Browser window top bar */}
                  <div className="flex items-center justify-between px-3 py-2 bg-neutral-50 border-b border-neutral-100 select-none">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-red-400" />
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <div className="flex items-center gap-1 text-[7px] font-bold tracking-widest text-neutral-400 uppercase">
                      <Code2 className="w-2.5 h-2.5 text-neutral-300" />
                      <span>APP</span>
                    </div>
                  </div>

                  {/* Project Image Panel */}
                  <div className="relative overflow-hidden aspect-[16/9] bg-neutral-100 border-b border-neutral-100 shrink-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      draggable="false"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/10 to-transparent pointer-events-none" />
                  </div>

                  {/* Project Body */}
                  <div className="p-4 flex flex-col justify-between flex-1 gap-4">
                    <div className="flex flex-col gap-3">
                      {/* Header info */}
                      <div className="flex flex-col gap-0.5">
                        <h3 className="text-sm font-bold text-black tracking-tight leading-snug group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-neutral-400">
                            {project.date}
                          </span>
                          {project.collaboration && (
                            <span className="inline-flex items-center gap-1 text-[9px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/60">
                              <Users className="w-2.5 h-2.5" />
                              <span>{project.collaboration}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Problem/Solution block (Dense & Compact inline style) */}
                      <div className="flex flex-col gap-2 text-xs">
                        <p className="text-neutral-500 text-[11px] leading-relaxed">
                          <strong className="text-[8px] font-extrabold tracking-wider text-indigo-500 mr-1.5 uppercase">PROB:</strong>
                          {project.problem}
                        </p>
                        <p className="text-neutral-600 text-[11px] leading-relaxed">
                          <strong className="text-[8px] font-extrabold tracking-wider text-blue-600 mr-1.5 uppercase">SOLN:</strong>
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Tech stack and links footer */}
                    <div className="flex flex-col gap-4 pt-3 border-t border-neutral-100 mt-auto">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[8px] font-extrabold tracking-wider text-neutral-500 uppercase px-2 py-0.5 bg-neutral-50 rounded border border-neutral-150 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all cursor-default"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex items-center gap-5 text-sm">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-bold text-neutral-800 hover:text-blue-600 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          <span>Source</span>
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-bold text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Demo</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              </FadeInStaggerItem>
            </div>
          ))}
        </FadeInStagger>

        {/* Compact applied-ML projects */}
        <div className="mt-20 border-t border-neutral-200 pt-12">
          <FadeIn className="mb-8">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-extrabold tracking-[0.2em] text-blue-600 uppercase">
                Smaller builds, focused experiments
              </span>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-black">
                Mini <span className="font-serif italic font-normal text-blue-600">Projects</span>
              </h3>
            </div>
          </FadeIn>

          <FadeInStagger className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {miniProjects.map((project) => (
              <FadeInStaggerItem key={project.title}>
                <article className="h-full flex flex-col gap-5 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm hover:border-blue-200 hover:shadow-md transition-all duration-300">
                  <div>
                    <h4 className="text-base font-bold tracking-tight text-black">{project.title}</h4>
                    <p className="mt-1 text-xs font-bold text-blue-600">{project.subtitle}</p>
                    <p className="mt-3 text-xs leading-relaxed text-neutral-500">{project.description}</p>
                  </div>

                  <div className="mt-auto space-y-2 border-t border-neutral-100 pt-4 text-[10px] leading-relaxed">
                    <p>
                      <strong className="font-extrabold uppercase tracking-wider text-neutral-400">Focus: </strong>
                      <span className="font-semibold text-neutral-700">{project.focus}</span>
                    </p>
                    <p>
                      <strong className="font-extrabold uppercase tracking-wider text-neutral-400">Techniques: </strong>
                      <span className="font-semibold text-neutral-700">{project.techniques}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-neutral-800 hover:text-blue-600 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Project</span>
                    </a>
                  </div>
                </article>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>

        {/* Footer notice under projects */}
        <FadeIn className="text-center mt-16">
          <p className="text-base md:text-lg font-semibold text-neutral-400">
            Follow <a href="https://github.com/unnkarm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 hover:underline">GitHub</a> for more projects and collaborations
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
