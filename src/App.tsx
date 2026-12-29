import { useState, useEffect } from "react";
import { MotionConfig } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectSpotlight from "./components/ProjectSpotlight";
import Projects from "./components/Projects";
import Hackathons, { ExperienceSection } from "./components/Hackathons";
import Blog from "./components/Blog";
import About from "./components/About";
import OffTheClock from "./components/OffTheClock";
import Skills from "./components/Skills";
import GithubStats from "./components/GithubStats";
import Footer from "./components/Footer";
import SpideyInteractivity from "./components/SpideyInteractivity";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sectionIds = [
      "hero",
      "spotlight",
      "projects",
      "experience",
      "hackathons",
      "hackathons-showcase",
      "blog",
      "about",
      "skills",
      "off-the-clock",
      "footer",
    ];

    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id === "hackathons-showcase" ? "hackathons" : id);
          }
        },
        {
          threshold: 0.2,
          rootMargin: "-12% 0px -30% 0px",
        }
      );

      observer.observe(el);
      return { el, observer };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.el);
        }
      });
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-black font-sans selection:bg-blue-600 selection:text-white relative">
        {/* Lil Spidey interactive controls */}
        <SpideyInteractivity activeSection={activeSection} />

        {/* Navigation Header */}
        <Header activeSection={activeSection} />

        {/* Main Sections (A. Hero -> B. Selected Work -> C. Experience -> D. Hackathons -> E. Notes -> F. About -> Technical Capabilities -> GitHub -> G. Contact) */}
        <main className="relative z-10">
          <Hero />
          <ProjectSpotlight />
          <Projects />
          <ExperienceSection />
          <Hackathons />
          <Blog />
          <About />
          <Skills />
          <OffTheClock />
          <GithubStats username="unnkarm" />
        </main>

        {/* Footer and Contacts */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
