import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LusionFluidCanvas from './components/LusionFluidCanvas';
import VelocityMarquee from './components/VelocityMarquee';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import FounderSection from './components/FounderSection';
import ProjectFormSection from './components/ProjectFormSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [ready, setReady] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);

  const lenisRef = useRef(null);
  const curtainRef = useRef(null);
  const progressRef = useRef(null);

  // Force scroll to top Hero section on page reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  // Apply Dark or White Theme class to root <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
  }, [theme]);

  // Lenis inertial smooth scrolling synced with GSAP ScrollTrigger + progress bar
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });
    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      if (progressRef.current && e.limit > 0) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, e.scroll / e.limit)})`;
      }
    });

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    requestAnimationFrame(() => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, [ready]);

  // Track active section in viewport for smooth navbar indicator
  useEffect(() => {
    const ids = ['hero', 'services', 'projects', 'about', 'founder', 'careers', 'contact'];
    const onScrollSpy = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPos >= top) current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScrollSpy, { passive: true });
    onScrollSpy();
    return () => window.removeEventListener('scroll', onScrollSpy);
  }, []);

  const handleToggleTheme = () => {
    const curtain = curtainRef.current;
    if (!curtain) {
      setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
      return;
    }

    gsap
      .timeline()
      .to(curtain, {
        opacity: 0.45,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
      })
      .to(curtain, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
      });
  };

  const scrollTo = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    setActiveSection(id);
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 78);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(top, {
        duration: 1.35,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        force: true,
      });
    } else {
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleSelectService = (title) => {
    setSelectedService(title);
    setProjectModalOpen(true);
  };

  const handleBuildSimilar = (category, title) => {
    setSelectedService(category);
    setSelectedNote(`Interested in a project similar to "${title}" (${category}).`);
    setProjectModalOpen(true);
  };

  return (
    <>
      {!ready && <Preloader onComplete={() => setReady(true)} />}

      {/* Lusion Interactive Silk/Fluid Wave Background (Normal Mouse Cursor Always Visible) */}
      <LusionFluidCanvas theme={theme} />
      <div className="studio-grain" aria-hidden="true" />
      <div ref={progressRef} className="scroll-progress-bar" aria-hidden="true" />
      <div ref={curtainRef} className="theme-curtain" aria-hidden="true" />

      <Navbar
        theme={theme}
        activeSection={activeSection}
        onToggleTheme={handleToggleTheme}
        onNavigate={scrollTo}
      />

      <main>
        <Hero ready={ready} onNavigate={scrollTo} />
        <VelocityMarquee />
        <ServicesSection onSelectService={handleSelectService} />
        <ProjectsSection onBuildSimilar={handleBuildSimilar} />
        <AboutSection />
        <FounderSection />
        <ProjectFormSection
          modalOpen={projectModalOpen}
          onOpenModal={() => setProjectModalOpen(true)}
          onCloseModal={() => setProjectModalOpen(false)}
          preselectedService={selectedService}
          preselectedNote={selectedNote}
        />
      </main>

      <Footer onNavigate={scrollTo} />
    </>
  );
}
