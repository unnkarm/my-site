/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight,
  Lock,
  Mic,
  FlaskConical,
  BookOpenCheck,
  ShieldCheck,
  Sparkles,
  Activity,
} from "lucide-react";
import { FadeIn } from "./MotionReveal";
import { WebCorner } from "./WebMotifs";

const GRIT_LIVE_URL = "https://gritx-three.vercel.app/";

type PreviewTab = "daily" | "playbook" | "share";

const PREVIEW_TABS: Array<{
  id: PreviewTab;
  label: string;
  heading: string;
  prompt: string;
  metrics: Array<{ label: string; value: string; sub: string }>;
}> = [
  {
    id: "daily",
    label: "Daily Brief",
    heading: "Calm Daily Brief",
    prompt: "Speak in Hindi, Tamil, Telugu, or English — GRIT handles the rest.",
    metrics: [
      { label: "Sleep", value: "7h 42m", sub: "Above baseline" },
      { label: "Active Test", value: "Day 6 / 14", sub: "No chai after 2 PM" },
      { label: "Pattern", value: "−21 min", sub: "Faster sleep onset" },
      { label: "Privacy", value: "Locked", sub: "Journal stays private" },
    ],
  },
  {
    id: "playbook",
    label: "Playbook",
    heading: "Personal Playbook",
    prompt: "Read what actually worked for my sleep this month.",
    metrics: [
      { label: "Caffeine Cutoff", value: "94% sure", sub: "Sample habit result" },
      { label: "Late Dinner", value: "Day 4", sub: "Still learning" },
      { label: "Labs Saved", value: "6 markers", sub: "Blood report import" },
      { label: "Listen", value: "10 langs", sub: "Spoken weekly brief" },
    ],
  },
  {
    id: "share",
    label: "Share Safely",
    heading: "View-Only Brief",
    prompt: "Make a Tamil summary of my sleep and lab results for my doctor.",
    metrics: [
      { label: "Doctor Brief", value: "Bilingual", sub: "EN + native script" },
      { label: "Access", value: "View only", sub: "Revoke anytime" },
      { label: "Journal", value: "Excluded", sub: "Locked by default" },
      { label: "Compatible", value: "Any AI", sub: "Open read-only link" },
    ],
  },
];

const KEY_FEATURES = [
  {
    icon: Mic,
    title: "Speak in Your Language",
    detail: "Voice logging for sleep, meals, workouts, mood & check-ins across English and 10 Indian languages.",
  },
  {
    icon: Activity,
    title: "Unified Health Memory",
    detail: "Brings sleep, steps, heart rate & lab reports together from Apple Health, Garmin, Oura, WHOOP, or Android.",
  },
  {
    icon: FlaskConical,
    title: "2-Week Body Tests",
    detail: "Single-habit experiments with noisy-day filtering so travel or late dinners don't skew conclusions.",
  },
  {
    icon: BookOpenCheck,
    title: "Personal Playbook",
    detail: "Tracks what actually works for you with a calm daily brief and spoken native-language weekly recaps.",
  },
  {
    icon: ShieldCheck,
    title: "Share Safely",
    detail: "View-only bilingual summary for a doctor, coach, or AI assistant while private journal notes stay locked.",
  },
];

const TECH_STACK = [
  "Next.js",
  "Supabase",
  "PostgreSQL",
  "Gemini AI (optional)",
  "Installable PWA",
  "Vercel",
];

export default function ProjectSpotlight() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("daily");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const floatYUp = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const floatYDown = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  const currentTab = PREVIEW_TABS.find((tab) => tab.id === activeTab) ?? PREVIEW_TABS[0];

  return (
    <section
      id="spotlight"
        ref={sectionRef}
        aria-labelledby="spotlight-heading"
        className="relative overflow-hidden border-t border-neutral-100 bg-white px-6 py-24 md:px-12"
      >
        <div
          aria-hidden="true"
          className="bg-halftone-subtle pointer-events-none absolute inset-0 opacity-25"
        />

        {/* Literal golden-yellow stage lamp mounted at top beside GRIT */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-0 z-10 sm:left-10 lg:left-[calc(50%-38rem)] flex flex-col items-start select-none"
        >
          {/* Minimal ceiling lamp housing angled toward GRIT */}
          <div className="relative z-20 ml-4 flex flex-col items-center">
            <div className="h-6 w-1 bg-neutral-800" />
            <div className="relative -mt-0.5 -rotate-[26deg] origin-top">
              <div className="relative z-10 h-6 w-9 rounded-t-md rounded-b-xl bg-neutral-900 border border-neutral-700 shadow-md flex items-end justify-center pb-0.5">
                <span className="h-1.5 w-7 rounded-full bg-amber-300 shadow-[0_0_16px_5px_rgba(250,204,21,0.9)]" />
              </div>

              {/* Projecting angled golden-yellow spotlight beam cone */}
              <motion.div
                animate={{
                  rotate: [-3.5, 4.5, -3.5],
                  opacity: [0.58, 0.78, 0.58],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  transformOrigin: "50% 0%",
                  clipPath: "polygon(42% 0%, 58% 0%, 100% 100%, 0% 100%)",
                }}
                className="pointer-events-none absolute left-1/2 top-[22px] h-[460px] w-[360px] -translate-x-1/2 bg-gradient-to-b from-yellow-300/45 via-amber-200/22 to-transparent blur-[12px] sm:h-[540px] sm:w-[440px]"
              />
            </div>
          </div>
        </div>

        <WebCorner position="top-left" className="text-neutral-900/[0.05]" />
        <WebCorner position="bottom-right" className="text-neutral-900/[0.045]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Editorial Eyebrow Row */}
          <FadeIn className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-900 bg-neutral-950 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-[3px_3px_0_rgba(226,17,28,0.45),-2px_-2px_0_rgba(37,99,235,0.4)]">
                <Sparkles className="h-3 w-3 text-red-400" />
                Project in the Spotlight
              </span>
            </div>

            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Featured Build
            </span>
          </FadeIn>

          {/* Two-Column Editorial Showcase */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Narrative Column */}
            <div className="lg:col-span-5">
              <FadeIn>
                <div className="mb-2">
                  <h2
                    id="spotlight-heading"
                    className="spidey-offset-hover text-5xl font-bold tracking-tight text-black md:text-6xl leading-none"
                  >
                    GRIT
                  </h2>
                </div>

                <p className="mt-2 font-serif text-xl italic text-blue-600 md:text-2xl">
                  &ldquo;Health advice, proven on you.&rdquo;
                </p>

                <p className="mt-4 text-sm font-medium leading-relaxed text-neutral-600 md:text-base">
                  A calm, privacy-first health assistant that speaks your
                  language, brings wearable and lab reports together, runs
                  simple 2-week tests on your habits, and remembers what
                  actually works for you.
                </p>

                {/* Key Verified Features */}
                <ul className="mt-6 space-y-3 border-t border-neutral-200/80 pt-5">
                  {KEY_FEATURES.map((feat) => {
                    const Icon = feat.icon;
                    return (
                      <li key={feat.title} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-800">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-black">
                            {feat.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-neutral-500">
                            {feat.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {TECH_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[10px] font-bold text-neutral-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Primary CTA */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={GRIT_LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="spidey-btn-press group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-black px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-neutral-900 hover:shadow-[4px_4px_0_rgba(226,17,28,0.42),-2px_-2px_0_rgba(37,99,235,0.38)]"
                  >
                    <span>Explore GRIT</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    {/* Subtle web filament corner on hover */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 28 28"
                      fill="none"
                      className="pointer-events-none absolute right-0 top-0 h-7 w-7 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-45"
                    >
                      <line x1="28" y1="0" x2="0" y2="28" stroke="currentColor" strokeWidth="1" />
                      <path d="M28 10 Q19 11 15 19 Q11 23 8 28" stroke="currentColor" strokeWidth="0.9" />
                    </svg>
                  </a>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-400">
                    <Lock className="h-3.5 w-3.5" />
                    <span>No ads · Tracking tool, not medical advice</span>
                  </span>
                </div>
              </FadeIn>
            </div>

            {/* Right Interactive Product Showcase Column */}
            <div className="relative lg:col-span-7">
              <FadeIn delay={0.12}>
                <div className="relative mx-auto max-w-2xl">
                  {/* Floating decorative card — top left (desktop only) */}
                  <motion.div
                    style={{ y: floatYDown }}
                    aria-hidden="true"
                    className="hidden xl:flex pointer-events-none absolute -left-8 -top-6 z-20 items-center gap-2.5 rounded-xl border border-neutral-200 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-600">
                      <Mic className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-400">
                        Voice
                      </p>
                      <p className="text-[11px] font-bold text-black">
                        10 Indian languages
                      </p>
                    </div>
                  </motion.div>

                  {/* Floating decorative card — bottom right (desktop only) */}
                  <motion.div
                    style={{ y: floatYUp }}
                    aria-hidden="true"
                    className="hidden xl:flex pointer-events-none absolute -bottom-5 -right-5 z-20 items-center gap-2.5 rounded-xl border border-neutral-200 bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Lock className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-400">
                        Privacy
                      </p>
                      <p className="text-[11px] font-bold text-black">
                        Journal locked by default
                      </p>
                    </div>
                  </motion.div>

                  {/* Main Editorial Showcase Window with subtle spotlight beam sweep */}
                  <div className="relative overflow-hidden rounded-3xl border border-neutral-900/12 bg-[#fafaf9] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.22),6px_6px_0_-2px_rgba(226,17,28,0.25),-4px_-4px_0_-2px_rgba(37,99,235,0.25)]">
                    {/* Periodic subtle light sweep across preview card */}
                    <motion.div
                      aria-hidden="true"
                      animate={{ x: ["-130%", "230%"] }}
                      transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 4.5, ease: "easeInOut" }}
                      className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                    {/* Top hairline */}
                    <div
                      aria-hidden="true"
                      className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-neutral-900 to-red-600"
                    />

                    {/* Mock Browser / App Header Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200/80 bg-white px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                          <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                          <span className="h-2.5 w-2.5 rounded-full bg-blue-300" />
                        </div>
                        <span className="ml-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-500">
                          GRIT OS · Sample Data
                        </span>
                      </div>

                      <a
                        href={GRIT_LIVE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10px] font-semibold text-neutral-400 transition-colors hover:text-black"
                      >
                        gritx-three.vercel.app ↗
                      </a>
                    </div>

                    {/* Interactive Tab Switcher (mirrors live GRIT OS showcase) */}
                    <div className="px-5 pt-5">
                      <div
                        role="tablist"
                        aria-label="GRIT interactive preview tabs"
                        className="inline-flex flex-wrap items-center gap-1 rounded-full border border-neutral-200 bg-white p-1 shadow-xs"
                      >
                        {PREVIEW_TABS.map((tab) => {
                          const isActive = tab.id === activeTab;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              role="tab"
                              aria-selected={isActive}
                              onClick={() => setActiveTab(tab.id)}
                              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all ${
                                isActive
                                  ? "bg-neutral-950 text-white shadow-xs"
                                  : "text-neutral-500 hover:text-black"
                              }`}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Tab Body */}
                    <div className="p-5 sm:p-6">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentTab.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.22 }}
                        >
                          <div className="mb-4 flex items-center justify-between gap-2">
                            <h3 className="font-serif text-xl font-normal italic text-black sm:text-2xl">
                              {currentTab.heading}
                            </h3>
                            <span className="rounded-full border border-neutral-200 bg-white px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-500">
                              Preview
                            </span>
                          </div>

                          {/* 2x2 Sample Metric Tiles from GRIT's public preview */}
                          <div className="grid grid-cols-2 gap-3">
                            {currentTab.metrics.map((metric) => (
                              <div
                                key={metric.label}
                                className="rounded-2xl border border-neutral-200/80 bg-white p-4 transition-colors hover:border-neutral-300"
                              >
                                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                                  {metric.label}
                                </p>
                                <p className="mt-1.5 text-lg font-bold tracking-tight text-black sm:text-xl">
                                  {metric.value}
                                </p>
                                <p className="mt-0.5 text-[11px] font-medium text-neutral-500">
                                  {metric.sub}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* Sample Voice / Prompt Bar */}
                          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-neutral-200/80 bg-white px-4 py-3">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white">
                              <Mic className="h-3.5 w-3.5" />
                            </span>
                            <p className="text-xs font-medium italic text-neutral-600">
                              &ldquo;{currentTab.prompt}&rdquo;
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>

                      {/* Calm Journey Strip */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200/80 pt-4 font-mono text-[9px] font-bold uppercase tracking-widest text-neutral-400">
                        <span>01 Voice</span>
                        <span>02 Memory</span>
                        <span>03 2-Week Tests</span>
                        <span>04 Playbook</span>
                        <span>05 Share Safely</span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
  );
}
