/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import {
  Database,
  Code2,
  Cpu,
  Brain,
  Smile,
  Eye,
  Scan,
  Crosshair,
  GitBranch,
  Terminal,
  Table,
  FlaskConical,
  BarChart3,
  Layers,
  Server,
  Webhook,
  CheckCircle2,
  Github,
} from "lucide-react";
import { FadeIn } from "./MotionReveal";

interface SkillGroup {
  title: string;
  accent: string;
  dotColor: string;
  barColor: string;
  hoverPill: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Machine Learning & Data",
    accent: "hover:border-red-300/80 hover:shadow-[0_14px_34px_-18px_rgba(226,17,28,0.25)]",
    dotColor: "bg-red-500",
    barColor: "bg-red-500",
    hoverPill: "hover:border-red-300 hover:bg-red-50/70 hover:text-red-950",
    skills: [
      "Python",
      "PyTorch",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "OpenCV",
      "YOLO",
      "Multi-Object Tracking",
      "Model evaluation",
      "Experimentation",
    ],
  },
  {
    title: "Software Engineering",
    accent: "hover:border-blue-300/80 hover:shadow-[0_14px_34px_-18px_rgba(37,99,235,0.28)]",
    dotColor: "bg-blue-600",
    barColor: "bg-blue-600",
    hoverPill: "hover:border-blue-300 hover:bg-blue-50/70 hover:text-blue-950",
    skills: [
      "C++",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Backend development",
      "REST APIs",
      "SQL",
      "PostgreSQL",
      "Testing",
    ],
  },
  {
    title: "Tools & Systems",
    accent: "hover:border-neutral-400 hover:shadow-[0_14px_34px_-18px_rgba(15,23,42,0.25)]",
    dotColor: "bg-neutral-900",
    barColor: "bg-neutral-900",
    hoverPill: "hover:border-neutral-400 hover:bg-neutral-100 hover:text-black",
    skills: [
      "Git",
      "GitHub",
      "Linux",
      "Docker",
      "FastAPI",
      "Hugging Face",
    ],
  },
];

const getSkillIcon = (name: string) => {
  switch (name) {
    case "Python":
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
          <path
            d="M11.91 2c-5.18 0-4.85 2.25-4.85 2.25l.01 2.33h4.92v.7H5.11S2 6.92 2 12.16c0 5.24 2.7 5.06 2.7 5.06h1.61v-2.31s-.09-2.76 2.72-2.76h4.69s2.58.04 2.58-2.51V4.57S17.09 2 11.91 2zM9.42 3.63a.85.85 0 110 1.7.85.85 0 010-1.7z"
            fill="#3776AB"
          />
          <path
            d="M12.09 22c5.18 0 4.85-2.25 4.85-2.25l-.01-2.33h-4.92v-.7h6.88s3.11.36 3.11-4.88c0-5.24-2.7-5.06-2.7-5.06h-1.61v2.31s.09 2.76-2.72 2.76h-4.69s-2.58-.04-2.58 2.51v4.99S6.91 22 12.09 22zm2.49-1.63a.85.85 0 110-1.7.85.85 0 010 1.7z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "SQL":
      return <Database className="w-5 h-5 shrink-0 text-blue-600" />;
    case "C++":
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="#00599C">
          <path d="M22.38 10.98h-1.8v-1.8h-1.2v1.8h-1.8v1.2h1.8v1.8h1.2v-1.8h1.8v-1.2zm-5.4 0h-1.8v-1.8h-1.2v1.8h-1.8v1.2h1.8v1.8h1.2v-1.8h1.8v-1.2zM8.36 5.5A7.49 7.49 0 0 0 1 12.04a7.5 7.5 0 0 0 7.36 6.46c2.8 0 5.2-1.54 6.4-3.8h-2.5A5.02 5.02 0 0 1 8.36 16c-2.2 0-4-1.8-4-4s1.8-4 4-4c1.67 0 3.1.98 3.76 2.46h2.5a7.48 7.48 0 0 0-6.26-4.96z" />
        </svg>
      );
    case "PyTorch":
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="#EE4C2C">
          <path d="M15.42 2.641a8.319 8.319 0 0 0-3.328 1.944 8.243 8.243 0 0 0-2.316 4.316l-3.328 3.328a6.388 6.388 0 1 0 9.033 9.034l3.18-3.18a.333.333 0 0 0 0-.472l-.744-.744a.333.333 0 0 0-.472 0l-3.18 3.18a4.838 4.838 0 1 1-6.843-6.843l3.328-3.328a8.297 8.297 0 0 0 4.148-1.564c.264-.176.326-.534.144-.783l-.707-.96a.544.544 0 0 0-.435-.228z" />
          <circle cx="16.5" cy="5.5" r="1.25" />
        </svg>
      );
    case "NumPy":
      return <Cpu className="w-5 h-5 shrink-0 text-sky-600" />;
    case "Scikit-learn":
      return <Brain className="w-5 h-5 shrink-0 text-amber-500" />;
    case "Hugging Face":
      return <Smile className="w-5 h-5 shrink-0 text-amber-400" />;
    case "OpenCV":
      return <Eye className="w-5 h-5 shrink-0 text-emerald-600" />;
    case "YOLO":
      return <Scan className="w-5 h-5 shrink-0 text-rose-500" />;
    case "Multi-Object Tracking":
      return <Crosshair className="w-5 h-5 shrink-0 text-purple-600" />;
    case "Model evaluation":
      return <BarChart3 className="w-5 h-5 shrink-0 text-red-500" />;
    case "Experimentation":
      return <FlaskConical className="w-5 h-5 shrink-0 text-violet-500" />;
    case "FastAPI":
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="#009688">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5l-5.5-6h4V7l5.5 6h-4v3.5z" />
        </svg>
      );
    case "PostgreSQL":
      return <Database className="w-5 h-5 shrink-0 text-indigo-600" />;
    case "Backend development":
      return <Server className="w-5 h-5 shrink-0 text-slate-700" />;
    case "REST APIs":
      return <Webhook className="w-5 h-5 shrink-0 text-blue-500" />;
    case "Object-Oriented Programming":
      return <Layers className="w-5 h-5 shrink-0 text-indigo-500" />;
    case "Testing":
      return <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />;
    case "Docker":
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="#2496ED">
          <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954-2.258h2.12a.186.186 0 00.186-.186V6.748a.186.186 0 00-.186-.186h-2.12a.185.185 0 00-.185.186v1.886c0 .103.083.186.185.186zm0 4.516h2.12a.186.186 0 00.186-.185V11.26a.186.186 0 00-.186-.186h-2.12a.185.185 0 00-.185.186v1.886c0 .103.083.185.185.185zm-2.954-4.516h2.119a.186.186 0 00.186-.186V6.748a.186.186 0 00-.186-.186H8.075a.185.185 0 00-.185.186v1.886c0 .103.083.186.185.186zm0 4.516h2.119a.186.186 0 00.186-.185V11.26a.186.186 0 00-.186-.186H8.075a.185.185 0 00-.185.186v1.886c0 .103.083.185.185.185zm-2.955 0h2.119a.186.186 0 00.186-.185V11.26a.186.186 0 00-.186-.186H5.12a.186.186 0 00-.185.186v1.886c0 .103.083.185.185.185zm-2.954 0h2.119a.186.186 0 00.186-.185V11.26a.186.186 0 00-.186-.186H2.166a.185.185 0 00-.185.186v1.886c0 .103.083.185.185.185zm8.863-6.774h2.12a.186.186 0 00.186-.186V4.49a.186.186 0 00-.186-.186h-2.12a.185.185 0 00-.185.186v1.886c0 .103.083.186.185.186zM.001 13.784c0 3.322 2.37 5.716 6.07 5.716 5.211 0 9.076-2.583 11.205-6.602 1.096.064 2.21-.186 2.924-.766.192-.156.126-.464-.117-.527a4.996 4.996 0 01-1.393-.57 5.772 5.772 0 00.865-2.036c.038-.17-.13-.311-.295-.246-.867.34-1.84.444-2.825.334a11.196 11.196 0 00-2.457-3.084.288.288 0 00-.395.021l-.736.837a.288.288 0 00.016.4 8.784 8.784 0 011.666 2.458H.18a.18.18 0 00-.179.181v3.86z" />
        </svg>
      );
    case "Git":
      return <GitBranch className="w-5 h-5 shrink-0 text-orange-600" />;
    case "GitHub":
      return <Github className="w-5 h-5 shrink-0 text-slate-900" />;
    case "Linux":
      return <Terminal className="w-5 h-5 shrink-0 text-slate-800" />;
    case "Pandas":
      return <Table className="w-5 h-5 shrink-0 text-purple-700" />;
    default:
      return <Code2 className="w-5 h-5 shrink-0 text-blue-600" />;
  }
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 md:px-12 bg-neutral-50/50 border-t border-neutral-100 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="mb-12 select-none">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-600">
              Technical Capabilities
            </p>
            <h2 className="spidey-offset-hover text-3xl md:text-5xl font-bold tracking-tight text-black">
              Tools &amp;{" "}
              <span className="font-serif italic font-normal text-blue-600">
                foundations
              </span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: groupIdx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className={`group/card relative h-full overflow-hidden rounded-3xl border border-neutral-200/80 bg-white p-6 md:p-7 shadow-xs transition-all duration-300 ${group.accent}`}
            >
              {/* Animated top accent hairline drawing left-to-right */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: 0.15 + groupIdx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "0% 50%" }}
                className={`absolute inset-x-0 top-0 h-[3px] ${group.barColor}`}
              />

              <div className="mb-5 flex items-center gap-2.5 border-b border-neutral-100 pb-4">
                <span className="relative flex h-2.5 w-2.5">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full opacity-40 group-hover/card:animate-ping ${group.dotColor}`}
                  />
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full ${group.dotColor}`}
                  />
                </span>
                <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-neutral-800">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, scale: 0.88, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      delay: 0.15 + groupIdx * 0.08 + idx * 0.035,
                      type: "spring",
                      stiffness: 320,
                      damping: 22,
                    }}
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    className={`group/pill inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-neutral-50/80 px-4 py-2 text-xs sm:text-[13.5px] font-semibold text-slate-700 shadow-xs transition-colors cursor-default ${group.hoverPill}`}
                  >
                    <span className="flex items-center justify-center shrink-0 w-5 h-5 transition-transform duration-200 group-hover/pill:rotate-6 group-hover/pill:scale-110">
                      {getSkillIcon(item)}
                    </span>
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
