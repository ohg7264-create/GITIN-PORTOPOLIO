import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { PortfolioProject } from './data/portfolioData';
import { extractSectionId } from './utils/portfolioHelpers';
import { ParallaxBackdrop } from './components/ParallaxBackdrop';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorksSection } from './components/WorksSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  const handleNavigate = useCallback((targetIdOrHref: string) => {
    const targetId = extractSectionId(targetIdOrHref);
    const targetEl = document.getElementById(targetId);

    if (lenisRef.current) {
      if (targetId === 'top') {
        lenisRef.current.scrollTo(0);
      } else if (targetEl) {
        lenisRef.current.scrollTo(targetEl, { offset: -24 });
      }
    } else if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FF5500] text-[#111111]">
      <ParallaxBackdrop />

      <Navbar onNavigate={handleNavigate} />

      <main className="relative z-10">
        <HeroSection onNavigate={handleNavigate} />
        <WorksSection onSelectProject={setSelectedProject} />
        <AboutSection />
      </main>

      <ContactFooter />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContact={() => handleNavigate('kontak')}
      />
    </div>
  );
}
