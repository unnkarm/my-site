/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "HOME" },
    { id: "about", label: "ABOUT" },
    { id: "skills", label: "SKILLS" },
    { id: "projects", label: "PROJECTS" },
    { id: "blog", label: "WRITING" },
    { id: "hackathons", label: "EXPERIENCE" },
    { id: "footer", label: "CONTACT" },
  ];

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-12 py-5 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-neutral-100"
          : "bg-transparent"
      }`}
      id="portfolio-header"
    >
      {/* Small Spider-Man Icon Easter Egg */}
      <motion.div
        className="relative group select-none cursor-pointer hidden md:flex items-center"
        whileHover={{ scale: 1.15, rotate: -6 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          window.dispatchEvent(new CustomEvent("spidey-burst", { detail: { x: 45, y: 35 } }));
        }}
        title="Spidey-Sense Active!"
      >
        <div className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 border border-red-200 flex items-center justify-center transition-colors shadow-xs">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            className="transition-transform duration-300 group-hover:scale-105"
          >
            {/* Mask Base */}
            <path
              d="M12 2C6.48 2 2 6.48 2 12C2 16.5 6 22 12 26C18 22 22 16.5 22 12C22 6.48 17.52 2 12 2Z"
              fill="#e2111c"
              stroke="#000"
              strokeWidth="1.5"
            />
            {/* Left Eye Lens (Squints on hover) */}
            <path
              d="M11.5 13.5C8 13.5 5 11 4 9C6.5 7 10 9 11.5 13.5Z"
              fill="white"
              stroke="#000"
              strokeWidth="1.8"
              strokeLinejoin="round"
              className="transition-all duration-200 group-hover:scale-y-75 origin-center"
            />
            {/* Right Eye Lens (Squints on hover) */}
            <path
              d="M12.5 13.5C16 13.5 19 11 20 9C17.5 7 14 9 12.5 13.5Z"
              fill="white"
              stroke="#000"
              strokeWidth="1.8"
              strokeLinejoin="round"
              className="transition-all duration-200 group-hover:scale-y-75 origin-center"
            />
            {/* Web lines on mask */}
            <path d="M12 2V26M2 12H22" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" />
          </svg>
        </div>

        {/* Hover Tooltip */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap bg-black text-white text-[9px] font-bold px-2 py-1 rounded shadow-md border border-neutral-700">
          🕷️ Spidey-Sense Active!
        </div>
      </motion.div>

      {/* Navigation center bar */}
      <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest text-neutral-500">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative py-1 cursor-pointer hover:text-black transition-colors ${
                isActive ? "text-black" : ""
              }`}
            >
              {item.label}
              {isActive && (
                <motion.div
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-600 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Status pill button */}
      <div className="flex items-center gap-3">
        <div className="inline-flex items-center gap-2 px-4 py-2 border-1.5 border-black rounded-full font-bold text-[10px] tracking-wider uppercase bg-white hover:bg-neutral-50 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Open to Opportunities
        </div>
      </div>

      {/* Subtle web thread line across header */}
      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent pointer-events-none" />
    </motion.header>
  );
}
