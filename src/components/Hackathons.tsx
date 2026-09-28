/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "./MotionReveal";
import {
  Trophy,
  Briefcase,
  Calendar,
  FileText,
  ExternalLink,
  Award,
  ArrowDown,
  ArrowUp,
  ChevronUp,
} from "lucide-react";
import { Experience, Hackathon } from "../types";

export default function Hackathons() {
  const [isShowcaseOpen, setIsShowcaseOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<"all" | "2026" | "2025">("all");

  const toggleShowcase = () => {
    if (!isShowcaseOpen) {
      setIsShowcaseOpen(true);
      setTimeout(() => {
        const el = document.getElementById("hackathons-showcase");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const el = document.getElementById("hackathons");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      setTimeout(() => {
        setIsShowcaseOpen(false);
      }, 250);
    }
  };

  const experience: Experience[] = [
    {
      id: "exp-1",
      role: "SDE intern (Remote Part-Time)",
      organization: "Zynvatech Solutions Pvt Lmtd",
      duration: "March 2026 - May 2026",
      description:
        "Helped in frontend building and UI architecture with React, as well as machine learning (ML) and vision-language model (VLM) integration workflows for intelligent application features.",
      skills: [
        "Frontend Building",
        "React.js",
        "Machine Learning (ML)",
        "Vision-Language Models (VLM)",
      ],
      offerLetterUrl: "https://drive.google.com/file/d/1H7ggmifQBbgKNAIz3pNAM4OYlTZuSqFz/view?usp=sharing",
    },
  ];

  const hackathons: Hackathon[] = [
    {
      id: "hack-1",
      name: "Fear to Flow",
      year: "2025",
      marker: "flag",
      awardOrRank: "Checkered Finish",
      category: "Open Innovation & Rapid Dev",
      certificateDriveUrl: "https://drive.google.com/file/d/1RYVzzOYHScKC_ySa1JZITdRdPC8xXElt/view?usp=sharing", // Add the Google Drive link for Fear to Flow
      certificateDetails: {
        issuer: "Developers Guild & Hackathon Committee",
        issueDate: "November 2025",
        credentialId: "FTF25-FIN-5021",
        skills: ["Agile Development", "UI Engineering", "Problem Solving"],
      },
    },
    {
      id: "hack-2",
      name: "Smart India Hackathon (SIH '25)",
      year: "2025",
      marker: "P2",
      awardOrRank: "National Finalist",
      category: "Public Sector & Governance AI",
      certificateDriveUrl: "https://drive.google.com/file/d/1FQwJvEANaa32-NmXSmv1wl9oMTkfZCAX/view?usp=sharing", // Add the Google Drive link for SIH '25
      certificateDetails: {
        issuer: "Ministry of Education & AICTE, Govt. of India",
        issueDate: "December 2025",
        credentialId: "SIH25-NAT-8841",
        skills: ["AI Workflows", "Enterprise Architecture", "Frontend Systems"],
      },
    },
    {
      id: "hack-3",
      name: "Educathon",
      year: "2025",
      marker: "P3",
      awardOrRank: "Podium P3 Recognition",
      category: "EdTech & Intelligent Learning",
      certificateDriveUrl: "https://drive.google.com/file/d/1d1Scpuaf8OJTyOlRF7qB1fkhEb5mG7g2/view?usp=sharing", // Add the Google Drive link for Educathon
      certificateDetails: {
        issuer: "Educational Technology Consortium",
        issueDate: "October 2025",
        credentialId: "EDU25-POD-3301",
        skills: ["Accessibility", "Interactive Learning UI", "React"],
      },
    },
    {
      id: "hack-4",
      name: "Impetus",
      year: "2026",
      marker: "P4",
      awardOrRank: "Innovation Track Finalist",
      category: "Software & Systems Design",
      certificateDriveUrl: "https://drive.google.com/file/d/1dWJ65lEsgyJqebBNuej-aR7agSpIMIcZ/view?usp=sharing", // Add the Google Drive link for Impetus
      certificateDetails: {
        issuer: "Tech Innovation Summit",
        issueDate: "January 2026",
        credentialId: "IMP26-SYS-9320",
        skills: ["System Architecture", "Frontend Development", "REST APIs"],
      },
    },
    {
      id: "hack-5",
      name: "Diversion",
      year: "2026",
      marker: "P5",
      awardOrRank: "36h Hackathon Finalist",
      category: "Full-Stack & Emerging Tech",
      certificateDriveUrl: "https://drive.google.com/file/d/1wZF0YgecMjWGIzIS0l_PoX5K73cTqUUI/view?usp=sharing", // Add the Google Drive link for Diversion
      certificateDetails: {
        issuer: "ACM Student Chapter",
        issueDate: "February 2026",
        credentialId: "DIV26-TOP-1109",
        skills: ["React UI", "Rapid Prototyping", "Full-Stack Systems"],
      },
    },
    {
      id: "hack-6",
      name: "Solution Challenge",
      year: "2026",
      marker: "flag",
      awardOrRank: "Global Goals Contender",
      category: "UN Sustainable Development",
      certificateDriveUrl: "https://drive.google.com/file/d/17OFka3M9noDZbLmtvnsmEElbXNUHKscm/view?usp=sharing", // Add the Google Drive link for Solution Challenge
      certificateDetails: {
        issuer: "Google Developer Student Clubs",
        issueDate: "February 2026",
        credentialId: "GSC26-SUB-4102",
        skills: ["Cloud Integration", "Web Engineering", "Social Impact"],
      },
    },
    {
      id: "hack-7",
      name: "Bharatiya Antariksh Hackathon",
      year: "2026",
      marker: "P7",
      awardOrRank: "National Space Tech Track",
      category: "Aerospace & Geospatial AI",
      certificateDriveUrl: "https://drive.google.com/file/d/1YIL17w-QJsZgbefczrpmPk7T3AeLLPul/view?usp=sharing", // Add the Google Drive link for Bharatiya Antariksh Hackathon
      certificateDetails: {
        issuer: "ISRO / National Space Hackathon Committee",
        issueDate: "2026",
        credentialId: "BAH26-SPC-7210",
        skills: ["Satellite Data Analytics", "Computer Vision", "Python"],
      },
    },
    {
      id: "hack-8",
      name: "Breakpoint Hackathon 2026",
      year: "2026",
      marker: "P8",
      awardOrRank: "National Space Tech Track",
      category: "Aerospace & Geospatial AI",
      certificateDriveUrl: "https://drive.google.com/file/d/1ps4coo9CanrPibhAwKourVQVqmv-e5QL/view?usp=sharing", // Add the Google Drive link for Bharatiya Antariksh Hackathon
      certificateDetails: {
        issuer: "ISRO / National Space Hackathon Committee",
        issueDate: "2026",
        credentialId: "BAH26-SPC-7210",
        skills: ["Satellite Data Analytics", "Computer Vision", "Python"],
      },
    },
    {
      id: "hack-9",
      name: "IEM Hacks 4.0",
      year: "2026",
      marker: "P8",
      awardOrRank: "Multi-Track Finalist",
      category: "Collaborative Web Engineering",
      certificateDriveUrl: "https://drive.google.com/file/d/1CI2YgS6fIOB7qsdia-BQ0Z0vWnqtzGPc/view?usp=sharing", // Add the Google Drive link for IEM Hacks 4.0
      certificateDetails: {
        issuer: "IEM Developer Society",
        issueDate: "2026",
        credentialId: "IEM26-HCK-4088",
        skills: ["Web Architecture", "Real-Time Sync", "Full-Stack"],
      },
    },
  ];

  const filteredHackathons = hackathons.filter((hack) => {
    if (activeFilter === "all") return true;
    return hack.year === activeFilter;
  });

  const scrollToShowcase = () => {
    const el = document.getElementById("hackathons-showcase");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* 1. Main Experience & Racetrack Entrypoint Section */}
      <section id="hackathons" className="py-24 px-6 md:px-12 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          {/* Section title */}
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-16 select-none">
              Hackathons &amp;{" "}
              <span className="font-serif italic font-normal text-blue-600">Experience</span>
            </h2>
          </FadeIn>

          {/* Two column grid split: Experience vs Racetrack Entrypoint */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Experience Section on Left */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <FadeIn>
                <div className="flex items-center gap-3 border-b border-neutral-100 pb-4">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  <h3 className="text-sm font-bold tracking-widest text-neutral-400 uppercase">
                    EXPERIENCE RECORD
                  </h3>
                </div>
              </FadeIn>

              <FadeInStagger className="flex flex-col gap-8">
                {experience.map((exp) => (
                  <div key={exp.id} className="w-full">
                    <FadeInStaggerItem>
                      <div className="relative pl-6 border-l-2 border-neutral-200 hover:border-blue-600 transition-colors duration-300 py-2 group">
                        {/* Accent node on timeline */}
                        <div className="absolute left-[-5px] top-3 w-2 h-2 rounded-full bg-neutral-300 group-hover:bg-blue-600 transition-colors duration-300" />
                        
                        <h4 className="text-lg md:text-xl font-bold text-black tracking-tight leading-snug">
                          {exp.role}
                        </h4>
                        
                        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-neutral-400 mt-1.5 mb-3">
                          <span className="text-blue-600 font-semibold">{exp.organization}</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-neutral-300" />
                            <span>{exp.duration}</span>
                          </div>
                        </div>

                        {/* Enhanced description explicitly stating frontend building and ML / VLM */}
                        <p className="text-sm text-neutral-600 font-medium leading-relaxed mb-4">
                          {exp.description}
                        </p>

                        {/* Skill Badges highlighting Frontend, ML, and VLM */}
                        {exp.skills && (
                          <div className="flex flex-wrap gap-1.5 pt-1 mb-4">
                            {exp.skills.map((skill, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded-md bg-neutral-100 text-neutral-700 border border-neutral-200/60"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Offer Letter Link */}
                        <div className="pt-1 text-xs">
                          <a
                            href={exp.offerLetterUrl || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-bold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                          >
                            <span>📄 View Zynvatech Offer Letter</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </FadeInStaggerItem>
                  </div>
                ))}
              </FadeInStagger>
            </div>

            {/* Hackathons ENTRYPOINT on Right */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <FadeIn>
                <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-5 h-5 text-blue-600" />
                    <h3 className="text-sm font-bold tracking-widest text-neutral-400 uppercase">
                      HACKATHONS
                    </h3>
                  </div>
                </div>
              </FadeIn>

              {/* Hackathons Entrypoint Portal Card */}
              <FadeIn delay={0.15}>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-[1.4rem] border border-neutral-800 bg-[#0b0d11] px-5 py-5 md:px-7 md:py-6 shadow-[0_20px_60px_rgba(0,0,0,0.16)]"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_38%)]" />
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-blue-500" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-20 md:w-28 opacity-20">
                    <div className="absolute inset-y-0 right-6 w-10 border-x-[3px] border-white/70 bg-neutral-800/80" />
                    <div className="absolute inset-y-0 right-[3.7rem] border-l-[2px] border-dashed border-white/75" />
                  </div>

                  <div className="relative flex items-center gap-3 pb-5">
                    <div aria-hidden="true" className="flex items-center gap-2 rounded-full border border-neutral-700 bg-black/60 px-2 py-1.5 shadow-inner shadow-blue-950/30">
                      {Array.from({ length: 3 }, (_, index) => (
                        <span
                          key={index}
                          className="h-3.2 w-3.2 rounded-full bg-[#4d9bff]"
                        />
                      ))}
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-neutral-400">
                      Hackathon Showcase • 2025-2026
                    </span>
                  </div>

                  <div className="relative mb-5 max-w-[42rem]">
                    <h4 className="text-[1.7rem] md:text-[2.05rem] md:leading-[1.08] font-black tracking-[-0.06em] text-white">
                      Competitive Hackathons &amp; Sprints
                    </h4>
                    <p className="mt-3 max-w-[34rem] text-[11px] md:text-[12px] leading-relaxed text-neutral-400">
                      Tackled real-world engineering problem statements, intensive hackathons,
                      and rapid product development sprints. Explore event details,
                      submissions, and verified certificates below.
                    </p>
                  </div>

                  <motion.button
                    onClick={toggleShowcase}
                    className="relative w-full overflow-hidden rounded-xl bg-[#2563eb] px-4 py-3.5 text-left text-white transition-all duration-200 hover:bg-[#2f6ae8] active:scale-[0.995]"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.996 }}
                  >
                    <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.13),transparent_34%,transparent_66%,rgba(255,255,255,0.08))]" />
                    <span className="relative flex items-center justify-between gap-3 text-[10px] font-black uppercase tracking-[0.12em] md:text-xs">
                      <span className="flex items-center gap-3">
                        <Award className="h-4 w-4 md:h-5 md:w-5" />
                        <span>
                          {isShowcaseOpen
                            ? "Minimize Hackathon Showcase"
                            : "Enter Full Hackathon Showcase & Certificates"}
                        </span>
                      </span>

                      <span className="inline-flex items-center gap-2 text-[0.7rem] md:text-[0.8rem] font-bold uppercase tracking-[0.14em]">
                        <span>{isShowcaseOpen ? "Collapse" : "View All"}</span>
                        {isShowcaseOpen ? (
                          <ArrowUp className="h-4 w-4" />
                        ) : (
                          <ArrowDown className="h-4 w-4" />
                        )}
                      </span>
                    </span>
                  </motion.button>
                </motion.div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>

      {/* 2. THE WHOLE NEW SECTION: Dedicated Hackathons Showcase & Certificates (Minimizable) */}
      <AnimatePresence>
        {isShowcaseOpen && (
          <motion.section
            id="hackathons-showcase"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="py-24 px-6 md:px-12 bg-neutral-50/70 border-t border-neutral-200 relative overflow-hidden"
          >
            <div className="max-w-6xl mx-auto">
              {/* Header of New Section */}
              <FadeIn>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-3">
                      <Trophy className="w-3.5 h-3.5 text-blue-600" />
                      <span>Hackathons &amp; Events</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-black">
                      Hackathons &amp;{" "}
                      <span className="font-serif italic font-normal text-blue-600">Certificates</span>
                    </h3>
                    <p className="text-neutral-500 text-sm max-w-xl mt-2 font-medium">
                      A complete catalog of competitive hackathons, engineering challenges, problem statements, and official certificates.
                    </p>
                  </div>

                  {/* Year Filter Buttons & Minimize control */}
                  <div className="flex items-center gap-2 flex-wrap self-start md:self-auto">
                    <div className="flex items-center gap-2 bg-white p-1 rounded-full border border-neutral-200 shadow-xs">
                      <button
                        onClick={() => setActiveFilter("all")}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          activeFilter === "all"
                            ? "bg-black text-white shadow-xs"
                            : "text-neutral-500 hover:text-black"
                        }`}
                      >
                        All ({hackathons.length})
                      </button>
                      <button
                        onClick={() => setActiveFilter("2026")}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          activeFilter === "2026"
                            ? "bg-black text-white shadow-xs"
                            : "text-neutral-500 hover:text-black"
                        }`}
                      >
                        2026
                      </button>
                      <button
                        onClick={() => setActiveFilter("2025")}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          activeFilter === "2025"
                            ? "bg-black text-white shadow-xs"
                            : "text-neutral-500 hover:text-black"
                        }`}
                      >
                        2025
                      </button>
                    </div>

                    <button
                      onClick={toggleShowcase}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors border border-neutral-200 shadow-xs cursor-pointer"
                      title="Minimize section"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                      <span>Minimize</span>
                    </button>
                  </div>
                </div>
              </FadeIn>

              {/* Circuit route with each event as a race stop */}
              <div className="relative">
                <div aria-hidden="true" className="absolute inset-y-0 left-[1.125rem] md:left-1/2 -translate-x-1/2 w-6 md:w-10 rounded-full bg-neutral-900 border-x-2 md:border-x-4 border-neutral-700">
                  <div className="absolute inset-y-2 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-white/70" />
                </div>
                <div className="relative space-y-6 md:space-y-0">
                <AnimatePresence mode="popLayout">
                  {filteredHackathons.map((hack, index) => (
                    <motion.div
                      key={hack.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="relative grid grid-cols-[3rem_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] items-center gap-x-3 md:gap-x-4 md:min-h-48"
                    >
                      <div className="col-start-1 row-start-1 md:col-start-2 flex justify-center z-10">
                        <span className="flex size-10 md:size-12 items-center justify-center rounded-full border-4 border-white bg-red-600 text-white shadow-md">
                          <span className="size-2 rounded-full bg-white" />
                        </span>
                      </div>

                      <div className={`col-start-2 row-start-1 ${index % 2 === 0 ? "md:col-start-1" : "md:col-start-3"}`}>
                        <div className="rounded-xl bg-white p-5 md:p-6 border border-neutral-200/80 shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300 group">
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div>
                              <h4 className="text-lg font-bold text-black tracking-tight group-hover:text-blue-600 transition-colors">
                                {hack.name}
                              </h4>
                            </div>
                            <span className="font-serif italic font-bold text-sm text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full shrink-0">
                              {hack.year}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3 pt-4 border-t border-neutral-100">
                              {hack.certificateDriveUrl ? (
                                <a
                                  href={hack.certificateDriveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-blue-600 text-white text-xs font-bold tracking-wide transition-colors shadow-xs group/btn"
                                >
                                  <FileText className="w-3.5 h-3.5" />
                                  <span>Open Drive Certificate</span>
                                  <ExternalLink className="w-3 h-3 text-neutral-400 group-hover/btn:text-white transition-colors" />
                                </a>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 text-neutral-400 text-xs font-bold tracking-wide">
                                  <FileText className="w-3.5 h-3.5" />
                                  <span>Drive link coming soon</span>
                                </span>
                              )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                </div>
              </div>

              {/* Bottom Minimize Button */}
              <div className="mt-14 flex justify-center">
                <button
                  onClick={toggleShowcase}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 hover:bg-black text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                >
                  <ChevronUp className="w-4 h-4" />
                  <span>Minimize Hackathons Showcase</span>
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
