/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { FadeIn } from "./MotionReveal";
import { Mail, Linkedin, Github, FileText, ArrowUp } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/unnkarm",
      handle: "@unnkarm",
      icon: <Github className="w-4 h-4 text-slate-200" />,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/unnita-karmakar-b216a9378",
      handle: "Unnita Karmakar",
      icon: <Linkedin className="w-4 h-4 text-blue-400" />,
    },
    {
      name: "Resume",
      href: "https://drive.google.com/file/d/1uJ0ngCiKVFoCN3MQLctnShk4kgBuFAlv/view?usp=sharing",
      handle: "Drive Link",
      icon: <FileText className="w-4 h-4 text-cyan-400" />,
    },
    {
      name: "Gmail",
      href: "mailto:unnitakarmakar2005@gmail.com",
      handle: "Email Me",
      icon: <Mail className="w-4 h-4 text-rose-400" />,
    },
    {
      name: "X / Twitter",
      href: "https://x.com/unnkarm",
      handle: "@unnkarm",
      icon: <span className="font-bold text-xs">𝕏</span>,
    },
    {
      name: "Medium",
      href: "https://medium.com/@unnkarm",
      handle: "@unnkarm",
      icon: <span className="flex h-4 w-4 items-center justify-center rounded-full bg-neutral-200 text-[10px] font-black text-black">M</span>,
    },
  ];

  const handleScrollTop = () => {
    window.dispatchEvent(new CustomEvent("spidey-navigate"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFooterNav = (id: string) => {
    window.dispatchEvent(new CustomEvent("spidey-navigate"));
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="bg-black text-white py-20 px-6 md:px-12 relative overflow-hidden select-none"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col">
        {/* Top footer row with CTA and nav links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-neutral-850 pb-16 items-start">
          {/* CTA Col */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <FadeIn>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-2 select-none">
                Let's talk
              </h3>
              <p className="text-neutral-400 font-medium text-sm md:text-base max-w-sm leading-relaxed mb-4">
                Have a machine learning idea or position you'd like to collaborate on? Let's connect!
              </p>

            </FadeIn>
          </div>

          {/* Nav & Contact Links Row */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-8 lg:justify-items-end w-full">
            {/* Nav links */}
            <div className="flex flex-col gap-3 font-bold text-xs tracking-widest text-neutral-400 uppercase select-none">
              <span className="text-[9px] text-neutral-600 font-extrabold tracking-widest block mb-1">
                SECTIONS
              </span>
              <button
                type="button"
                onClick={() => handleFooterNav("hero")}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                HOME
              </button>
              <button
                type="button"
                onClick={() => handleFooterNav("spotlight")}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                SPOTLIGHT · GRIT
              </button>
              <button
                type="button"
                onClick={() => handleFooterNav("projects")}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                WORK
              </button>
              <button
                type="button"
                onClick={() => handleFooterNav("experience")}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                EXPERIENCE
              </button>
              <button
                type="button"
                onClick={() => handleFooterNav("hackathons")}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                HACKATHONS
              </button>
              <button
                type="button"
                onClick={() => handleFooterNav("blog")}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                NOTES
              </button>
              <button
                type="button"
                onClick={() => handleFooterNav("about")}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                ABOUT
              </button>
              <button
                type="button"
                onClick={() => handleFooterNav("skills")}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                SKILLS
              </button>
              <button
                type="button"
                onClick={() => handleFooterNav("off-the-clock")}
                className="hover:text-white transition-colors cursor-pointer text-left"
              >
                OFF THE CLOCK
              </button>
            </div>

            {/* Direct Contact/Social Link grid */}
            <div className="flex flex-col gap-3 font-bold text-xs tracking-widest text-neutral-400 uppercase select-none">
              <span className="text-[9px] text-neutral-600 font-extrabold tracking-widest block mb-1">
                GET IN TOUCH
              </span>
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors text-left"
                >
                  {link.icon}
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Huge visual signature brand text with floating movement and hover reactivity */}
        <FadeIn delay={0.1}>
          <div className="w-full overflow-visible flex justify-center my-16 md:my-20">
            <motion.div
              className="text-[9vw] font-bold text-center tracking-tighter leading-none select-none text-white/20 whitespace-nowrap cursor-default inline-block"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 0.5, -0.5, 0],
              }}
              whileHover={{
                scale: 1.05,
                color: "rgba(255, 255, 255, 0.28)",
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              transition={{
                y: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotate: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            >
              UNNITA <span className="font-serif italic font-normal text-rose-400/60">Karmakar</span>
            </motion.div>
          </div>
        </FadeIn>

        {/* Bottom bar with Copyright, Quote, and Back-to-Top Button */}
        <div className="relative flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] font-extrabold tracking-widest text-neutral-500 uppercase select-none border-t border-neutral-900 pt-8">
          <div>© {currentYear} Unnita Karmakar</div>

          <p className="font-serif italic normal-case tracking-wide text-sm sm:text-[15px] text-white/75 font-normal">
            &ldquo;be your own superhero&rdquo;
          </p>

          <button
            onClick={handleScrollTop}
            className="group flex items-center gap-2 text-neutral-400 hover:text-white transition-colors uppercase font-extrabold tracking-widest cursor-pointer"
          >
            <span>Back to top</span>
            <div className="p-1.5 rounded-full border border-neutral-800 group-hover:border-red-500/70 group-hover:translate-y-[-2px] transition-all">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
