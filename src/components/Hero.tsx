/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  const [time, setTime] = useState("");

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
      className="min-h-screen flex flex-col justify-between pt-32 pb-12 px-6 md:px-12 relative overflow-hidden bg-white select-none"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,_transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,_transparent_1px)] bg-[length:40px_40px,40px_40px] opacity-120 pointer-events-none" />
      <div className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full">
        <div className="flex flex-col items-center text-center w-full">
          {/* Centered Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: -250, rotate: -6, transformOrigin: "top center" }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 12, mass: 0.9 }}
            className="flex flex-col items-center text-center"
          >
            {/* Elegant Sub-Tag that floats constantly */}
            <motion.span 
              className="text-[10px] tracking-widest text-blue-600 font-bold uppercase mb-6 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100 inline-block"
              animate={{
                y: [0, -4, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Welcome to my space
            </motion.span>

            {/* Title with Permanent Marker font style that floats constantly and reacts to hover */}
            <motion.h1 
              className="font-marker text-4xl sm:text-5xl md:text-6xl lg:text-[4.75rem] text-black leading-[1.08] uppercase tracking-normal mb-8 sm:mb-10 select-none cursor-default inline-block origin-center"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 0.4, -0.4, 0]
              }}
              whileHover={{
                scale: 1.03,
                rotate: 1,
                transition: { type: "spring", stiffness: 400, damping: 15 }
              }}
              transition={{
                y: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotate: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              <span>Unnita</span>
              <br />
              <motion.span 
                className="text-blue-600 inline-block"
                animate={{
                  y: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Karmakar
              </motion.span>
            </motion.h1>

            {/* Description with breathing room and updated technical impact */}
            <motion.p 
              className="text-base sm:text-lg md:text-xl font-medium text-neutral-600 max-w-2xl mb-10 leading-relaxed"
              animate={{
                y: [0, 4, 0],
                x: [0, 2, 0]
              }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              CS Undergrad exploring AI, intelligent systems, and technology built for real-world impact.
            </motion.p>

            {/* Differentiated CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full font-bold text-xs tracking-wider uppercase overflow-hidden active:scale-95 transition-all duration-200 cursor-pointer shadow-md hover:bg-neutral-900 hover:shadow-lg"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                {/* Subtle web filament Easter egg on hover */}
                <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none opacity-0 group-hover:opacity-40 transition-opacity duration-300">
                  <svg viewBox="0 0 32 32" className="w-full h-full text-white" fill="none" stroke="currentColor" strokeWidth="1">
                    <line x1="32" y1="0" x2="0" y2="32" />
                    <path d="M 32 10 C 22 10, 22 22, 10 32" />
                    <path d="M 32 20 C 26 20, 26 26, 20 32" />
                  </svg>
                </div>
              </button>
              
              <button
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-8 py-4 border-1.5 border-black rounded-full font-bold text-xs tracking-wider uppercase hover:bg-neutral-50 active:scale-95 transition-all duration-200 cursor-pointer bg-white"
              >
                More About Me
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Info Row */}
      <div className="max-w-6xl mx-auto w-full border-t border-neutral-100 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-extrabold tracking-widest text-neutral-400 uppercase">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-neutral-300 rounded-full" />
          <span>Built with code, curiosity &amp; caffeine</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-black">Kolkata, IN</span>
          <span className="text-neutral-300">|</span>
          <span className="text-black tabular-nums">{time || "00:00:00"}</span>
        </div>
      </div>
    </section>
  );
}
