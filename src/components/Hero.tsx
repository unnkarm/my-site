/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Download, Github, Linkedin, FileText } from "lucide-react";
import { WebCorner } from "./WebMotifs";
import ResumeModal, { RESUME_PDF_URL } from "./ResumeModal";

const GITHUB_URL = "https://github.com/unnkarm";
const LINKEDIN_URL = "https://www.linkedin.com/in/unnita-karmakar-b216a9378";
const MINI_ME_GREETINGS = [
  "hey! that's me!",
  "hi, I build cool stuff",
  "welcome to my corner!",
];

export default function Hero() {
  const [time, setTime] = useState("");
  const [miniNote, setMiniNote] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const noteTimeoutRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const webParallaxSlow = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const webParallaxReverse = useTransform(scrollYProgress, [0, 1], [0, -36]);

  useEffect(() => {
    return () => {
      if (noteTimeoutRef.current) window.clearTimeout(noteTimeoutRef.current);
    };
  }, []);

  const handleMiniMeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const next = MINI_ME_GREETINGS[Math.floor(Math.random() * MINI_ME_GREETINGS.length)];
    setMiniNote(next);
    if (noteTimeoutRef.current) window.clearTimeout(noteTimeoutRef.current);
    noteTimeoutRef.current = window.setTimeout(() => setMiniNote(null), 2200);
    window.dispatchEvent(
      new CustomEvent("spidey-burst", {
        detail: {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          text: "HI! 👋",
        },
      }),
    );
  };

  useEffect(() => {
    const updateTime = () => {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());
      setTime(formatted);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-6 md:px-12 relative overflow-hidden bg-white select-none"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,_transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,_transparent_1px)] bg-[length:40px_40px,40px_40px] opacity-120 pointer-events-none" />
      {/* Subtle halftone dot whisper */}
      <div aria-hidden="true" className="bg-halftone-subtle pointer-events-none absolute inset-0 opacity-20" />
      {/* Subtle corner silk geometry with light scroll parallax */}
      <motion.div style={{ y: webParallaxSlow }} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <WebCorner position="top-left" className="text-neutral-900/[0.06]" />
      </motion.div>
      <motion.div style={{ y: webParallaxReverse }} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <WebCorner position="bottom-right" className="text-neutral-900/[0.05]" />
      </motion.div>
      {/* Whisper-soft radial accents (very restrained blue & red) */}
      <motion.div
        style={{ y: webParallaxSlow }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-200/20 blur-3xl"
      />
      <motion.div
        style={{ y: webParallaxReverse }}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-red-200/15 blur-3xl"
      />

      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full">
        <div className="flex flex-col items-center text-center w-full">
          {/* Centered Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 16, mass: 0.85 }}
            className="flex flex-col items-center text-center"
          >
            {/* Subtle discipline eyebrow */}
            <motion.span
              className="text-[10px] tracking-[0.22em] text-blue-600 font-bold uppercase mb-5 bg-blue-50/80 px-3.5 py-1.5 rounded-full border border-blue-100/90 inline-flex items-center gap-2"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              <span>AI / ML &amp; Software Engineering</span>
            </motion.span>

            {/* Commanding Signature Name + Playful Mini-Me Avatar & Bendy Arrows */}
            <div className="relative mb-5 flex flex-col items-center justify-center md:flex-row md:items-center md:gap-5">
              {/* Mini-Me Avatar with hand-drawn bendy arrow annotation */}
              <div className="relative mb-3 flex items-center md:mb-0">
                {/* Handwritten "hi, mini me!" + bendy animated black SVG arrow (desktop left) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none mr-1 hidden flex-col items-end lg:flex -mt-6"
                >
                  <motion.span
                    initial={{ opacity: 0, rotate: -10, y: -4 }}
                    animate={{ opacity: 1, rotate: -8, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.4 }}
                    className="font-hand text-xl font-bold leading-none text-neutral-800 whitespace-nowrap"
                  >
                    this is me!
                  </motion.span>
                  <svg
                    viewBox="0 0 88 52"
                    width="74"
                    height="44"
                    fill="none"
                    className="-mr-2 -mt-0.5 text-black overflow-visible"
                  >
                    {/* Curvy hand-drawn arrow line */}
                    <motion.path
                      d="M8 8 C 12 34, 42 42, 76 28"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* Arrowhead */}
                    <motion.path
                      d="M65 24 L78 27.5 L70 38"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 1.15, ease: "easeOut" }}
                    />
                  </svg>
                </div>

                {/* Circular Avatar Button */}
                <motion.button
                  type="button"
                  onClick={handleMiniMeClick}
                  aria-label="Say hi to mini Unnita"
                  animate={{ y: [0, -4, 0], rotate: [-1.5, 1.5, -1.5] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.1, rotate: -6 }}
                  whileTap={{ scale: 0.94 }}
                  className="group relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 cursor-pointer rounded-full border-2 border-black bg-[#ffd92e] p-0.5 shadow-[3px_3px_0_rgba(0,0,0,0.9)] transition-shadow hover:shadow-[4px_4px_0_rgba(226,17,28,0.65)]"
                  title="Hey, that's me!"
                >
                  <img
                    src="/images/unnita-avatar.jpg"
                    alt="Illustrated mini-me avatar of Unnita Karmakar"
                    className="h-full w-full rounded-full object-cover"
                  />
                  {/* Pop-up greeting bubble */}
                  <AnimatePresence>
                    {miniNote && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.75, y: 6 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-black bg-white px-2.5 py-1 font-hand text-sm font-bold text-black shadow-[2px_2px_0_rgba(226,17,28,0.45)] z-20"
                      >
                        {miniNote}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                {/* Mobile bendy mini label right beside avatar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none ml-2 flex flex-col items-start lg:hidden -mt-4"
                >
                  <motion.span
                    initial={{ opacity: 0, rotate: 6 }}
                    animate={{ opacity: 1, rotate: 6 }}
                    transition={{ delay: 0.45 }}
                    className="font-hand text-lg font-bold leading-none text-neutral-800 whitespace-nowrap"
                  >
                    this is me!
                  </motion.span>
                  <svg
                    viewBox="0 0 56 32"
                    width="46"
                    height="26"
                    fill="none"
                    className="-ml-2 text-black"
                  >
                    <motion.path
                      d="M46 4 C 42 20, 22 24, 6 14"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.65, delay: 0.55 }}
                    />
                    <motion.path
                      d="M14 10 L5 13.5 L11 22"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.25, delay: 1.05 }}
                    />
                  </svg>
                </div>
              </div>

              <motion.h1
                className="spidey-offset-hover font-marker text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] text-black leading-[1.02] uppercase tracking-normal select-none cursor-default"
                whileHover={{ scale: 1.02, rotate: -0.6 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
              >
                <span>Unnita</span>{" "}
                <span className="text-blue-600 inline-block">Karmakar</span>
              </motion.h1>

              {/* Playful looping bendy arrow pointing back to name (wide desktop) */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden xl:flex flex-col items-start -ml-2 -mb-10"
              >
                <svg
                  viewBox="0 0 70 46"
                  width="58"
                  height="38"
                  fill="none"
                  className="text-black overflow-visible"
                >
                  <motion.path
                    d="M60 36 C 46 42, 34 30, 38 20 C 42 10, 26 6, 10 14"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.85 }}
                    transition={{ duration: 0.85, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.path
                    d="M16 6 L9 14.5 L20 18"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.85 }}
                    transition={{ duration: 0.28, delay: 1.5, ease: "easeOut" }}
                  />
                </svg>
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 0.85, y: 0 }}
                  transition={{ delay: 1.65, duration: 0.35 }}
                  className="ml-6 -mt-2 font-hand text-base font-bold text-neutral-700 whitespace-nowrap rotate-[4deg]"
                >
                  say hi!
                </motion.span>
              </div>
            </div>

            {/* Positioning Headline */}
            <p className="font-sans font-bold text-xl sm:text-2xl md:text-[1.85rem] text-neutral-900 leading-[1.2] tracking-tight max-w-2xl mb-4">
              I build{" "}
              <span className="font-serif italic font-normal text-blue-600">
                intelligent systems
              </span>{" "}
              and the software around them.
            </p>

            {/* Supporting description */}
            <p className="text-sm sm:text-base md:text-lg font-medium text-neutral-500 max-w-xl mb-8 leading-relaxed">
              I&apos;m a computer science student interested in applied machine
              learning, software engineering and turning interesting problems
              into useful products.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap gap-3.5 justify-center mb-7">
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("spidey-navigate"));
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="spidey-btn-press group relative inline-flex items-center gap-3 px-7 py-3.5 bg-black text-white rounded-full font-bold text-xs tracking-wider uppercase overflow-hidden transition-all duration-200 cursor-pointer shadow-md hover:bg-neutral-900 hover:shadow-[4px_4px_0_rgba(226,17,28,0.4),-2px_-2px_0_rgba(37,99,235,0.35)]"
              >
                <span>View Selected Work</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                {/* Subtle web filament Easter egg on hover */}
                <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none opacity-0 group-hover:opacity-45 transition-opacity duration-300">
                  <svg viewBox="0 0 32 32" className="w-full h-full text-white" fill="none" stroke="currentColor" strokeWidth="1">
                    <line x1="32" y1="0" x2="0" y2="32" />
                    <path d="M 32 10 C 22 10, 22 22, 10 32" />
                    <path d="M 32 20 C 26 20, 26 26, 20 32" />
                  </svg>
                </div>
              </button>

              <div className="inline-flex items-center overflow-hidden rounded-full border border-black bg-white transition-colors hover:border-red-500">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setResumeOpen(true)}
                  className="group inline-flex items-center gap-2 pl-6 pr-4 py-3.5 font-bold text-xs tracking-wider uppercase hover:bg-neutral-50 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-neutral-600 group-hover:text-red-600 transition-colors" />
                  <span>Resume</span>
                </button>
                <span className="h-5 w-px bg-neutral-200" aria-hidden="true" />
                <a
                  href={RESUME_PDF_URL}
                  download="Unnita_Karmakar_Resume.pdf"
                  aria-label="Download Resume PDF"
                  title="Download Resume PDF"
                  className="group inline-flex items-center justify-center pl-3.5 pr-4 py-3.5 text-neutral-600 hover:bg-neutral-50 hover:text-blue-600 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Direct social links */}
            <div className="flex items-center justify-center gap-5 text-xs font-bold tracking-wider text-neutral-500 uppercase">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-black transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="h-3 w-px bg-neutral-200" aria-hidden="true" />
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-blue-600 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Info Row */}
      <div className="relative z-10 max-w-6xl mx-auto w-full border-t border-neutral-100 pt-7 mt-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-extrabold tracking-widest text-neutral-400 uppercase">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-red-500/75 rounded-full" />
          <span>Built with code, curiosity &amp; caffeine</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-black">Kolkata, IN</span>
          <span className="text-neutral-300">|</span>
          <span className="text-black tabular-nums">{time || "00:00:00"}</span>
        </div>
      </div>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
