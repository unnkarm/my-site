/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "./MotionReveal";
import {
  Trophy,
  Briefcase,
  Calendar,
  FileText,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  GitCommitHorizontal,
  GitPullRequest,
  Users,
} from "lucide-react";
import { Experience, Hackathon } from "../types";

const experienceRecords: Experience[] = [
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
    offerLetterUrl:
      "https://drive.google.com/file/d/1H7ggmifQBbgKNAIz3pNAM4OYlTZuSqFz/view?usp=sharing",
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
    certificateDriveUrl:
      "https://drive.google.com/file/d/1RYVzzOYHScKC_ySa1JZITdRdPC8xXElt/view?usp=sharing",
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
    certificateDriveUrl:
      "https://drive.google.com/file/d/1FQwJvEANaa32-NmXSmv1wl9oMTkfZCAX/view?usp=sharing",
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
    certificateDriveUrl:
      "https://drive.google.com/file/d/1d1Scpuaf8OJTyOlRF7qB1fkhEb5mG7g2/view?usp=sharing",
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
    certificateDriveUrl:
      "https://drive.google.com/file/d/1dWJ65lEsgyJqebBNuej-aR7agSpIMIcZ/view?usp=sharing",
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
    certificateDriveUrl:
      "https://drive.google.com/file/d/1wZF0YgecMjWGIzIS0l_PoX5K73cTqUUI/view?usp=sharing",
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
    certificateDriveUrl:
      "https://drive.google.com/file/d/17OFka3M9noDZbLmtvnsmEElbXNUHKscm/view?usp=sharing",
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
    certificateDriveUrl:
      "https://drive.google.com/file/d/1YIL17w-QJsZgbefczrpmPk7T3AeLLPul/view?usp=sharing",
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
    certificateDriveUrl:
      "https://drive.google.com/file/d/1ps4coo9CanrPibhAwKourVQVqmv-e5QL/view?usp=sharing",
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
    certificateDriveUrl:
      "https://drive.google.com/file/d/1CI2YgS6fIOB7qsdia-BQ0Z0vWnqtzGPc/view?usp=sharing",
    certificateDetails: {
      issuer: "IEM Developer Society",
      issueDate: "2026",
      credentialId: "IEM26-HCK-4088",
      skills: ["Web Architecture", "Real-Time Sync", "Full-Stack"],
    },
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-white px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn className="mb-10">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-600">
            Experience, Open Source &amp; Leadership
          </p>
          <h2
            id="experience-heading"
            className="select-none text-3xl font-bold tracking-tight text-black md:text-4xl"
          >
            Where I&apos;ve{" "}
            <span className="font-serif font-normal italic text-blue-600">
              contributed
            </span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
          {/* Left: Internship Record */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <FadeInStagger className="flex h-full flex-col gap-5">
              {experienceRecords.map((exp) => (
                <FadeInStaggerItem key={exp.id} className="h-full">
                  <div className="group relative flex h-full flex-col rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-6 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
                          <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                          <span>Internship</span>
                        </div>
                        <h3 className="text-lg font-bold tracking-tight text-black md:text-xl">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-blue-600">
                          {exp.organization}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1 text-[11px] font-semibold text-neutral-500">
                        <Calendar className="h-3 w-3 text-neutral-400" />
                        {exp.duration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                      {exp.description}
                    </p>

                    {exp.skills && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center rounded-md border border-neutral-200/70 bg-white px-2.5 py-1 text-[10px] font-bold text-neutral-700"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    {exp.offerLetterUrl && (
                      <div className="mt-auto pt-4">
                        <div className="border-t border-neutral-200/60 pt-3.5">
                          <a
                            href={exp.offerLetterUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 transition-colors hover:text-blue-700 hover:underline"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>View Zynvatech Offer Letter</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </FadeInStaggerItem>
              ))}
            </FadeInStagger>
          </div>

          {/* Right: Open Source & Campus Leadership */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Monid.ai — One Merged PR */}
            <FadeIn delay={0.08}>
              <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-xs transition-all duration-300 hover:border-red-200 hover:shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                      <GitPullRequest className="h-3.5 w-3.5 text-red-600" />
                      <span>Open Source</span>
                    </div>
                    <h3 className="text-base font-bold tracking-tight text-black">
                      Monid.ai — Open-Source Contributor
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    1 Merged PR
                  </span>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-neutral-600">
                  Contributed one merged pull request to{" "}
                  <span className="font-mono font-semibold text-neutral-800">
                    monid-ai/monid
                  </span>
                  , an open-source connector layer and tool-routing framework
                  for AI agents, working within its repository validation and
                  review workflow.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
                  <a
                    href="https://github.com/monid-ai/monid/pulls?q=is%3Apr+author%3Aunnkarm+is%3Amerged"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-blue-600 transition-colors hover:text-blue-700 hover:underline"
                  >
                    <span>View merged PR</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href="https://github.com/monid-ai/monid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-neutral-500 transition-colors hover:text-black hover:underline"
                  >
                    <span>Repository</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Campus Leadership Row */}
            <FadeIn delay={0.14} className="grid grid-cols-1 gap-4 sm:grid-cols-2 flex-1">
              <div className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-neutral-50/60 p-5 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-sm">
                <div>
                  <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                    <Users className="h-3.5 w-3.5 text-blue-600" />
                    <span>Leadership</span>
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-black">
                    Leader
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-blue-600">
                    GDG On-Campus · ML Club (TMSL)
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-neutral-600">
                    Leading the Machine Learning club within Google Developer
                    Groups On-Campus at Techno Main Salt Lake — focused on ML
                    foundations, study jams, workshops, and peer-led learning.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-neutral-50/60 p-5 transition-all duration-300 hover:border-neutral-300 hover:bg-white hover:shadow-sm">
                <div>
                  <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                    <Users className="h-3.5 w-3.5 text-neutral-700" />
                    <span>Community</span>
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-black">
                    Tech Member
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-neutral-700">
                    Eclectica Club · TMSL
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-neutral-600">
                    Technical team member for Eclectica, the official
                    student-governed literary committee of Techno Main Salt Lake
                    (est. 2015), supporting web and technical needs for campus
                    events and fests.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Hackathons() {
  const [activeFilter, setActiveFilter] = useState<"all" | "2026" | "2025">("all");
  const [viewMode, setViewMode] = useState<"timeline" | "grid">("timeline");
  const railRef = useRef<HTMLDivElement>(null);

  const filteredHackathons = hackathons.filter((hack) => {
    if (activeFilter === "all") return true;
    return hack.year === activeFilter;
  });

  const scrollRail = (direction: "left" | "right") => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-heading"
      className="relative overflow-hidden bg-neutral-50/40 px-6 py-14 md:px-12 border-y border-neutral-100"
    >
        <div id="hackathons-showcase" className="mx-auto max-w-6xl">
          {/* Compact header & controls */}
          <FadeIn>
            <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-600">
                  <Trophy className="h-3.5 w-3.5" />
                  <span>Hackathons &amp; Certificates · 2025–2026</span>
                </div>
                <h2
                  id="hackathons-heading"
                  className="select-none text-2xl font-bold tracking-tight text-black md:text-3xl"
                >
                  Competitive sprints &amp;{" "}
                  <span className="font-serif font-normal italic text-blue-600">
                    records
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Year Filter */}
                <div className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white p-1 shadow-xs">
                  {(["all", "2026", "2025"] as const).map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                        activeFilter === filter
                          ? "bg-black text-white shadow-xs"
                          : "text-neutral-500 hover:text-black"
                      }`}
                    >
                      {filter === "all" ? `All (${hackathons.length})` : filter}
                    </button>
                  ))}
                </div>

                {/* Layout Toggle: Horizontal Timeline vs Compact Grid */}
                <div className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white p-1 shadow-xs">
                  <button
                    type="button"
                    aria-label="Horizontal timeline view"
                    onClick={() => setViewMode("timeline")}
                    className={`cursor-pointer rounded-full p-1.5 transition-colors ${
                      viewMode === "timeline"
                        ? "bg-neutral-900 text-white"
                        : "text-neutral-500 hover:text-black"
                    }`}
                  >
                    <GitCommitHorizontal className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Compact grid view"
                    onClick={() => setViewMode("grid")}
                    className={`cursor-pointer rounded-full p-1.5 transition-colors ${
                      viewMode === "grid"
                        ? "bg-neutral-900 text-white"
                        : "text-neutral-500 hover:text-black"
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                  </button>
                </div>

                {viewMode === "timeline" && (
                  <div className="hidden sm:flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Scroll hackathons left"
                      onClick={() => scrollRail("left")}
                      className="cursor-pointer rounded-full border border-neutral-200 bg-white p-1.5 text-neutral-600 transition-colors hover:border-neutral-400 hover:text-black"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Scroll hackathons right"
                      onClick={() => scrollRail("right")}
                      className="cursor-pointer rounded-full border border-neutral-200 bg-white p-1.5 text-neutral-600 transition-colors hover:border-neutral-400 hover:text-black"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </FadeIn>

          {/* Compact Horizontal Timeline OR Compact 3-Col Grid */}
          <AnimatePresence mode="wait">
            {viewMode === "timeline" ? (
              <motion.div
                key={`timeline-${activeFilter}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                ref={railRef}
                className="no-scrollbar relative overflow-x-auto pb-2"
              >
                <div className="relative flex w-max min-w-full gap-3.5 pt-2">
                  {/* Subtle horizontal track line echoing original circuit motif */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 top-[1.05rem] h-[2px] bg-neutral-200"
                  >
                    <div className="h-full w-full bg-[repeating-linear-gradient(90deg,#111_0_6px,transparent_6px_12px)] opacity-35" />
                  </div>

                  {filteredHackathons.map((hack) => (
                    <div
                      key={hack.id}
                      className="relative flex w-[235px] shrink-0 flex-col pt-6"
                    >
                      {/* Circuit node marker */}
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-[0.2rem] z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-red-600 shadow-xs"
                      >
                        <span className="h-1 w-1 rounded-full bg-white" />
                      </span>

                      <div className="group flex h-full flex-col justify-between rounded-xl border border-neutral-200/80 bg-white p-4 shadow-xs transition-all duration-200 hover:border-blue-200 hover:shadow-sm">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold leading-snug tracking-tight text-black group-hover:text-blue-600 transition-colors">
                            {hack.name}
                          </h3>
                          <span className="shrink-0 rounded-full bg-blue-50 px-2 py-0.5 font-serif text-[11px] font-bold italic text-blue-600">
                            {hack.year}
                          </span>
                        </div>

                        <div className="mt-3.5 border-t border-neutral-100 pt-2.5">
                          {hack.certificateDriveUrl ? (
                            <a
                              href={hack.certificateDriveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-2.5 py-1.5 text-[10px] font-bold tracking-wide text-white transition-colors hover:bg-blue-600"
                            >
                              <FileText className="h-3 w-3" />
                              <span>Certificate</span>
                              <ExternalLink className="h-2.5 w-2.5 opacity-75" />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-neutral-400">
                              <FileText className="h-3 w-3" />
                              <span>Coming soon</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`grid-${activeFilter}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredHackathons.map((hack) => (
                  <div
                    key={hack.id}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-neutral-200/80 bg-white px-4 py-3 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full bg-red-600"
                        />
                        <h3 className="truncate text-sm font-bold text-black group-hover:text-blue-600 transition-colors">
                          {hack.name}
                        </h3>
                      </div>
                      <span className="ml-4 font-serif text-[11px] font-semibold italic text-neutral-400">
                        {hack.year}
                      </span>
                    </div>

                    {hack.certificateDriveUrl ? (
                      <a
                        href={hack.certificateDriveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-neutral-900 px-2.5 py-1.5 text-[10px] font-bold text-white transition-colors hover:bg-blue-600"
                      >
                        <FileText className="h-3 w-3" />
                        <span>Cert</span>
                      </a>
                    ) : (
                      <span className="shrink-0 text-[10px] font-semibold text-neutral-400">
                        Pending
                      </span>
                    )}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
  );
}
