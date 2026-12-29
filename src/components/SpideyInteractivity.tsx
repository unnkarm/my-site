import { useEffect, useState, useRef } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "motion/react";

interface Thwip {
  id: number;
  x: number;
  y: number;
  text?: string;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface WebBurst {
  x: number;
  y: number;
  progress: number;
}

const EASTER_EGG_QUOTES = [
  "THWIP! 🕸️",
  "Spidey-Sense tingling!",
  "With great code comes great responsibility!",
  "Friendly neighborhood engineer! 🕷️",
  "Bug caught in the web! 🐞",
  "Did somebody say Spider-Man? 🕸️",
];

const SECTION_CONTEXT_QUOTES: Record<string, string[]> = {
  hero: ["Friendly neighborhood AI/ML engineer.", "Scroll down to inspect the builds!"],
  spotlight: ["GRIT — calm, private, voice-first!", "Try toggling the 3 preview tabs!"],
  projects: ["Click any folder to read the case study!", "Models, APIs, and trade-offs inside."],
  experience: ["Real engineering > buzzwords.", "Check the offer letter link below!"],
  hackathons: ["Built under strict hackathon clocks.", "Certificates tucked right in each stop!"],
  blog: ["Notes in progress — stay tuned!", "Good questions outlive hype cycles."],
  about: ["CS undergrad, data & systems curious.", "Great systems need clean foundations."],
  "off-the-clock": ["Even Spidey clocks out sometimes.", "Movies, music, cricket & books!"],
  skills: ["Tools I've actually shipped with.", "No fake percentage bars here!"],
  footer: ["Say hi — always up for cool problems!", "Back up the web line whenever."],
};

export default function SpideyInteractivity({ activeSection = "hero" }: { activeSection?: string }) {
  const [thwips, setThwips] = useState<Thwip[]>([]);
  const thwipIdRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstsRef = useRef<WebBurst[]>([]);
  const trailRef = useRef<TrailPoint[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // 1. Mouse & Custom Lil Spidey Cursor Coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const cursorX = useSpring(mouseX, { damping: 28, stiffness: 450, mass: 0.05 });
  const cursorY = useSpring(mouseY, { damping: 28, stiffness: 450, mass: 0.05 });
  const [showCursor, setShowCursor] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);

  // 2. Hanging Lil Spidey mouse-following springs
  const spiderSpringX = useSpring(0, { damping: 14, stiffness: 85 });
  const spiderSpringY = useSpring(0, { damping: 14, stiffness: 85 });
  const spiderRotate = useSpring(0, { damping: 14, stiffness: 85 });

  // 3. Lil Spidey click bungee animation state
  const [isSpiderBungee, setIsSpiderBungee] = useState(false);
  const [spiderSpeech, setSpiderSpeech] = useState<string | null>(null);
  const speechTimeoutRef = useRef<number | null>(null);

  // 4. Scroll progress bar & left-edge climbing Lil Spidey
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const spideyY = useTransform(scrollYProgress, [0, 1], ["8vh", "85vh"]);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeout = useRef<number | null>(null);

  // 5. Swinging Lil Spidey transition (triggered on nav jump or rare ambient swing)
  const [swingKey, setSwingKey] = useState(0);
  const [isSwinging, setIsSwinging] = useState(false);
  const swingTimerRef = useRef<number | null>(null);

  // 6. Konami code Easter egg
  const [konamiActive, setKonamiActive] = useState(false);
  const keysRef = useRef<string[]>([]);
  const konamiCode = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

  // Console greeting
  useEffect(() => {
    console.log(
      "%cHey True Believer! Looking for bugs? 🕷️",
      "color: #ffffff; font-size: 15px; font-weight: bold; background-color: #e2111c; padding: 6px 12px; border-radius: 4px; border: 2px solid #000; box-shadow: 3px 3px 0 #1d4ed8;"
    );
  }, []);

  // Konami Code sequence listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current.push(e.key);
      if (keysRef.current.length > konamiCode.length) {
        keysRef.current.shift();
      }
      const isMatch =
        JSON.stringify(keysRef.current.map((k) => k.toLowerCase())) ===
        JSON.stringify(konamiCode.map((k) => k.toLowerCase()));
      if (isMatch) {
        setKonamiActive(true);
        keysRef.current = [];
        setTimeout(() => setKonamiActive(false), 8000);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Trigger a quick graceful web-swing arc across the top of the screen
  const triggerSwing = () => {
    if (prefersReducedMotion) return;
    setSwingKey((k) => k + 1);
    setIsSwinging(true);
    if (swingTimerRef.current) window.clearTimeout(swingTimerRef.current);
    swingTimerRef.current = window.setTimeout(() => setIsSwinging(false), 950);
  };

  // Listen for navigation swings & occasional rare ambient swing Easter egg
  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleNavSwing = () => triggerSwing();
    window.addEventListener("spidey-navigate", handleNavSwing);

    const ambientInterval = window.setInterval(() => {
      if (document.visibilityState === "visible" && Math.random() < 0.65) {
        triggerSwing();
      }
    }, 52000);

    return () => {
      window.removeEventListener("spidey-navigate", handleNavSwing);
      window.clearInterval(ambientInterval);
      if (swingTimerRef.current) window.clearTimeout(swingTimerRef.current);
    };
  }, [prefersReducedMotion]);

  // Scroll crawler wiggles
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimeout.current) window.clearTimeout(scrollTimeout.current);
      scrollTimeout.current = window.setTimeout(() => setIsScrolling(false), 200);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout.current) window.clearTimeout(scrollTimeout.current);
    };
  }, []);

  // Mouse move listener: updates cursor tracking, silk trail buffer, & hanging Spidey springs
  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isFinePointer) return;

      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!showCursor) setShowCursor(true);

      const target = e.target as HTMLElement | null;
      const isClickable = !!target?.closest('a, button, input, select, textarea, [role="button"], .cursor-pointer');
      setIsHovering(isClickable);

      if (prefersReducedMotion) return;

      // Record subtle red/blue silk cursor trail point (capped for crisp 60fps performance)
      const trail = trailRef.current;
      const last = trail[trail.length - 1];
      if (!last || Math.hypot(e.clientX - last.x, e.clientY - last.y) > 8) {
        trail.push({ x: e.clientX, y: e.clientY, age: 0 });
        if (trail.length > 14) trail.shift();
      }

      const anchorX = window.innerWidth - 70;
      const anchorY = 0;
      const dx = e.clientX - anchorX;
      const dy = e.clientY - anchorY;

      const targetX = Math.max(-40, Math.min(30, dx * 0.035));
      const targetY = Math.max(0, Math.min(25, dy * 0.02));
      const targetRotate = Math.max(-25, Math.min(25, dx * 0.05));

      spiderSpringX.set(targetX);
      spiderSpringY.set(targetY);
      spiderRotate.set(targetRotate);
    };

    const handleMouseLeave = () => setShowCursor(false);
    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [mouseX, mouseY, showCursor, spiderSpringX, spiderSpringY, spiderRotate, prefersReducedMotion]);

  // Handle external burst triggers (header icon, Off the Clock, Footer peeking Spidey)
  useEffect(() => {
    const handleCustomBurst = (e: Event) => {
      if (prefersReducedMotion) return;
      const detail = (e as CustomEvent).detail;
      const x = detail?.x ?? 50;
      const y = detail?.y ?? 50;

      const id = thwipIdRef.current++;
      setThwips((prev) => [...prev, { id, x, y, text: detail?.text || "THWIP! 🕸️" }]);
      setTimeout(() => {
        setThwips((prev) => prev.filter((t) => t.id !== id));
      }, 720);

      burstsRef.current.push({ x, y, progress: 0 });
    };

    window.addEventListener("spidey-burst", handleCustomBurst);
    return () => window.removeEventListener("spidey-burst", handleCustomBurst);
  }, [prefersReducedMotion]);

  // Unified high-efficiency Canvas loop: delicate silk trail + classic red/blue web bursts
  useEffect(() => {
    if (prefersReducedMotion) return;
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }

      const trail = trailRef.current;
      const bursts = burstsRef.current;

      if (trail.length > 0 || bursts.length > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 1. Delicate silk web-shooting cursor trail
        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i++) {
            const prev = trail[i - 1];
            const curr = trail[i];
            const life = Math.max(0, 1 - curr.age / 16);
            if (life <= 0) continue;

            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.strokeStyle =
              i % 2 === 0
                ? `rgba(226, 17, 28, ${life * 0.24})`
                : `rgba(37, 99, 235, ${life * 0.22})`;
            ctx.lineWidth = life * 1.15;
            ctx.lineCap = "round";
            ctx.stroke();
          }
        }
        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].age += 1;
          if (trail[i].age >= 16) trail.splice(i, 1);
        }

        // 2. Classic Red/Blue Web Bursts
        for (let b = bursts.length - 1; b >= 0; b--) {
          const burst = bursts[b];
          burst.progress += 0.04;
          if (burst.progress > 1) {
            bursts.splice(b, 1);
            continue;
          }

          const { x, y, progress } = burst;
          const alpha = 0.78 - progress * 0.68;
          ctx.strokeStyle = `rgba(226, 17, 28, ${alpha})`;
          ctx.lineWidth = 1.45;
          ctx.shadowColor = "rgba(37, 99, 235, 0.3)";
          ctx.shadowBlur = 4;

          const numRays = 8;
          const maxRadius = 60 * progress;

          for (let i = 0; i < numRays; i++) {
            const angle = (i * 2 * Math.PI) / numRays;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + Math.cos(angle) * maxRadius, y + Math.sin(angle) * maxRadius);
            ctx.stroke();
          }

          ctx.lineWidth = 0.85;
          ctx.strokeStyle = `rgba(37, 99, 235, ${0.65 - progress * 0.6})`;
          const numRings = 2;
          for (let r = 1; r <= numRings; r++) {
            const ringRadius = maxRadius * (r / numRings);
            ctx.beginPath();
            for (let i = 0; i <= numRays; i++) {
              const angle = (i * 2 * Math.PI) / numRays;
              const startX = x + Math.cos(angle) * ringRadius;
              const startY = y + Math.sin(angle) * ringRadius;
              if (i === 0) ctx.moveTo(startX, startY);
              else ctx.lineTo(startX, startY);
            }
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
        }
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [prefersReducedMotion]);

  // Lil Spidey click: bungee animation + contextual speech popup
  const handleSpiderClick = () => {
    if (isSpiderBungee) return;
    setIsSpiderBungee(true);

    const sectionQuotes = SECTION_CONTEXT_QUOTES[activeSection] ?? [];
    const pool = Math.random() < 0.7 && sectionQuotes.length > 0 ? sectionQuotes : EASTER_EGG_QUOTES;
    const quote = pool[Math.floor(Math.random() * pool.length)];
    setSpiderSpeech(quote);

    if (speechTimeoutRef.current) window.clearTimeout(speechTimeoutRef.current);
    speechTimeoutRef.current = window.setTimeout(() => {
      setSpiderSpeech(null);
    }, 2400);

    if (!prefersReducedMotion) {
      const anchorX = window.innerWidth - 70;
      burstsRef.current.push({ x: anchorX, y: 120, progress: 0 });
    }

    setTimeout(() => {
      setIsSpiderBungee(false);
    }, prefersReducedMotion ? 100 : 1200);
  };

  return (
    <>
      {/* Subtle top silk scroll progress bar (classic blue -> black -> red) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-gradient-to-r from-blue-600 via-neutral-800 to-red-600"
      />

      {/* Classic Lil Spidey Mask Custom Cursor (desktop fine pointers only) */}
      {showCursor && (
        <>
          <style>{`
            @media (pointer: fine) {
              *, html, body, a, button, input, select, textarea, [role="button"] {
                cursor: none !important;
              }
            }
          `}</style>

          <motion.div
            style={{
              x: cursorX,
              y: cursorY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            animate={{
              scale: isMouseDown ? 0.8 : isHovering ? 1.24 : 1,
              rotate: isHovering ? -8 : 0,
            }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
            className="fixed pointer-events-none z-[110] overflow-visible hidden md:block"
          >
            <svg
              width="22"
              height="26"
              viewBox="0 0 24 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.32)]"
            >
              {/* Mask Base (Spidey Red) */}
              <path
                d="M12 2C6.48 2 2 6.48 2 12C2 16.5 6 22 12 26C18 22 22 16.5 22 12C22 6.48 17.52 2 12 2Z"
                fill="#e2111c"
                stroke="black"
                strokeWidth="1.5"
              />
              {/* Left Eye */}
              <path
                d="M11.5 13.5C8 13.5 5 11 4 9C6.5 7 10 9 11.5 13.5Z"
                fill="white"
                stroke={isHovering ? "#1d4ed8" : "black"}
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              {/* Right Eye */}
              <path
                d="M12.5 13.5C16 13.5 19 11 20 9C17.5 7 14 9 12.5 13.5Z"
                fill="white"
                stroke={isHovering ? "#1d4ed8" : "black"}
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              {/* Web lines on mask */}
              <path d="M12 2V26M2 12H22" stroke="rgba(0,0,0,0.25)" strokeWidth="0.9" />
            </svg>
          </motion.div>
        </>
      )}

      {/* Brief graceful Lil Spidey swing-by on nav jumps & rare ambient Easter egg */}
      <AnimatePresence>
        {isSwinging && !prefersReducedMotion && (
          <motion.div
            key={swingKey}
            aria-hidden="true"
            initial={{ x: "-12vw", y: 24, rotate: -22, opacity: 0 }}
            animate={{
              x: ["-12vw", "45vw", "112vw"],
              y: [28, 72, 22],
              rotate: [-22, 6, 26],
              opacity: [0, 0.9, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 z-[55] pointer-events-none select-none flex flex-col items-center"
          >
            {/* Thin silk tether */}
            <div className="h-14 w-px bg-gradient-to-b from-blue-500/60 to-red-500/65" />
            <svg viewBox="0 0 24 28" width="20" height="23" fill="none" className="-mt-1 drop-shadow-xs">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 16.5 6 22 12 26C18 22 22 16.5 22 12C22 6.48 17.52 2 12 2Z" fill="#e2111c" stroke="#000" strokeWidth="1.5" />
              <path d="M11.5 13.5C8 13.5 5 11 4 9C6.5 7 10 9 11.5 13.5Z" fill="white" stroke="#000" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M12.5 13.5C16 13.5 19 11 20 9C17.5 7 14 9 12.5 13.5Z" fill="white" stroke="#000" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Hanging Lil Spidey Badge (top right) with gentle idle sway */}
      <div className="fixed top-0 right-6 md:right-16 z-40 select-none hidden sm:block">
        <motion.div
          style={{
            x: spiderSpringX,
            y: spiderSpringY,
            rotate: spiderRotate,
            transformOrigin: "top center",
          }}
          animate={
            prefersReducedMotion || isSpiderBungee
              ? {}
              : { rotateZ: [-1.8, 1.8, -1.8] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          {/* Hanging Silk Thread */}
          <motion.div
            animate={isSpiderBungee ? { height: [50, 120, 40, 55, 50] } : { height: 50 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="w-[1.5px] bg-neutral-300/80 shadow-xs border-dashed border-l border-neutral-400"
          />

          {/* Interactive Lil Spidey Badge */}
          <motion.div
            whileHover={{ scale: 1.18, rotate: [0, -10, 10, 0] }}
            whileTap={{ scale: 0.92 }}
            animate={
              isSpiderBungee
                ? {
                    y: [0, 70, -10, 5, 0],
                    rotate: [0, 360, 360, 0],
                  }
                : {}
            }
            transition={{ duration: 0.9, ease: "easeInOut" }}
            onClick={handleSpiderClick}
            className="group relative w-8 h-8 rounded-full bg-red-600 border border-black flex items-center justify-center cursor-pointer shadow-md hover:bg-red-700 active:scale-95"
            title="Tap Lil Spidey!"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="white"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-xs group-hover:rotate-6 transition-transform"
            >
              <circle cx="12" cy="14" r="3" fill="white" />
              <circle cx="12" cy="8" r="1.5" fill="white" />
              <path d="M9 13 C 6 12, 5 9, 6 6" />
              <path d="M9 14 C 5 14, 4 12, 5 9" />
              <path d="M9 15 C 5 16, 4 18, 5 21" />
              <path d="M15 13 C 18 12, 19 9, 18 6" />
              <path d="M15 14 C 19 14, 20 12, 19 9" />
              <path d="M15 15 C 19 16, 20 18, 19 21" />
            </svg>

            {!spiderSpeech && (
              <span className="absolute -bottom-6 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none text-[8px] font-bold uppercase bg-black text-white px-1.5 py-0.5 rounded shadow whitespace-nowrap">
                Tap Spidey
              </span>
            )}

            {spiderSpeech && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.7 }}
                className="absolute right-9 top-1/2 -translate-y-1/2 bg-white text-black border border-black font-sans font-bold text-[10px] px-2.5 py-1.5 rounded-md shadow-[3px_3px_0_rgba(226,17,28,0.45),-2px_-2px_0_rgba(37,99,235,0.35)] whitespace-nowrap z-50 tracking-tight pointer-events-none"
              >
                {spiderSpeech}
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Unified silk trail + web burst overlay canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-50"
      />

      {/* Comic Book THWIP Text Popups */}
      {thwips.map((t) => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0, scale: 0.5, rotate: -14 }}
          animate={{ opacity: 1, scale: 1.1, rotate: -8 }}
          exit={{ opacity: 0 }}
          style={{ left: t.x, top: t.y, translateX: "-50%", translateY: "-120%" }}
          className="fixed pointer-events-none z-50 text-[10px] md:text-xs font-marker bg-white text-black border border-black shadow-[3px_3px_0_rgba(226,17,28,0.55),-2px_-2px_0_rgba(37,99,235,0.45)] px-2.5 py-0.5 rounded uppercase select-none"
        >
          {t.text || "THWIP!"}
        </motion.div>
      ))}

      {/* 2. Scroll-Climbing Lil Spidey on Left Edge */}
      <div className="fixed left-2 md:left-4 top-0 bottom-0 z-40 w-6 pointer-events-none select-none flex justify-center">
        <div className="absolute top-0 bottom-0 w-[1.5px] bg-neutral-200/80 shadow-xs border-dashed border-l border-neutral-300" />

        <motion.div
          style={{ y: spideyY }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  rotate: isScrolling ? [0, -4, 4, 0] : 0,
                  scale: isScrolling ? 1.08 : 1,
                }
          }
          transition={{
            rotate: { duration: 0.15, repeat: Infinity, ease: "linear" },
          }}
          className="absolute w-8 h-8 flex items-center justify-center pointer-events-auto cursor-pointer"
          whileHover={{ scale: 1.24, rotate: 12 }}
          onClick={() => {
            const id = thwipIdRef.current++;
            setThwips((prev) => [
              ...prev,
              { id, x: 64, y: window.innerHeight * 0.5, text: "WALL CRAWLER! 🕷️" },
            ]);
            setTimeout(() => setThwips((prev) => prev.filter((t) => t.id !== id)), 750);
          }}
          title="Lil Spidey climbing your progress!"
        >
          <svg
            viewBox="0 0 24 24"
            width="26"
            height="26"
            fill="none"
            className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
          >
            <circle cx="12" cy="12" r="4.5" fill="#e2111c" stroke="black" strokeWidth="1" />
            <path d="M12 7.5L12 16.5M7.5 12H16.5" stroke="rgba(0,0,0,0.3)" strokeWidth="0.8" />
            <path d="M8.5 10C6 9.5, 4.5 7.5, 5 5" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M8.5 12C5 12.5, 4 11.5, 3.5 9" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M8.5 14C5.5 15.5, 4.5 17.5, 5 20" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M15.5 10C18 9.5, 19.5 7.5, 19 5" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M15.5 12C19 12.5, 20 11.5, 20.5 9" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M15.5 14C18.5 15.5, 19.5 17.5, 19 20" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </div>

      {/* 3. Konami Code Surprise — Spider-Dance! */}
      {konamiActive && (
        <div className="fixed inset-0 pointer-events-none z-50 flex justify-center">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "45vh" }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="w-[1.5px] bg-neutral-300 relative"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{
                scale: 1,
                rotate: [0, -15, 15, -15, 15, 0],
                y: [0, -10, 5, -5, 0],
              }}
              transition={{
                scale: { duration: 0.3 },
                rotate: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute bottom-[-45px] left-[-22px] w-12 h-12 flex flex-col items-center"
            >
              <svg viewBox="0 0 24 24" width="48" height="48">
                <rect x="10" y="2" width="4" height="4" fill="#e2111c" rx="1" />
                <rect x="8" y="6" width="8" height="8" fill="#1d4ed8" rx="2" />
                <rect x="9" y="8" width="6" height="4" fill="#e2111c" />
                <rect x="9" y="5" width="2" height="1.5" fill="white" />
                <rect x="13" y="5" width="2" height="1.5" fill="white" />
                <path d="M6 8 L8 10 M18 8 L16 10" stroke="#e2111c" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M9 14 L7 18 M15 14 L17 18" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <span className="text-[8px] bg-black text-white px-1.5 py-0.5 rounded border border-red-500 font-bold uppercase whitespace-nowrap mt-1">
                Spider-Dance!
              </span>
            </motion.div>
          </motion.div>
        </div>
      )}
    </>
  );
}
