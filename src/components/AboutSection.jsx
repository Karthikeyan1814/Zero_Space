import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../css/about.css';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO = [
  { t: 'Zero', a: true },
  { t: 'Space', a: true },
  { t: 'is', a: false },
  { t: 'an', a: false },
  { t: 'independent', a: false },
  { t: 'digital', a: false },
  { t: 'studio', a: false },
  { t: 'uniting', a: false },
  { t: 'custom', a: false },
  { t: 'web', a: true },
  { t: 'engineering,', a: true },
  { t: 'conversion', a: false },
  { t: 'UI', a: true },
  { t: 'design,', a: true },
  { t: 'always-on', a: false },
  { t: 'web', a: false },
  { t: 'management,', a: false },
  { t: 'and', a: false },
  { t: 'brand', a: false },
  { t: 'promotion', a: true },
  { t: 'videos', a: true },
  { t: 'under', a: false },
  { t: 'one', a: false },
  { t: 'roof.', a: false },
];

const PROCESS = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    deliverable: 'ROADMAP • FUNNEL AUDIT • SCOPE',
    text: 'We align on your business goals, target audience, and conversion roadmap before opening Figma or code.',
  },
  {
    step: '02',
    title: 'UI Design & Storyboard',
    deliverable: 'FIGMA SYSTEM • INTERACTIVE PROTOTYPE',
    text: 'High-clarity web interface systems and visual scripts for both product pages and brand video ads.',
  },
  {
    step: '03',
    title: 'Build & Motion Craft',
    deliverable: 'REACT + GSAP • 4K PROMO FILMS',
    text: 'Production-grade React engineering with refined GSAP transitions and fast-paced promotional video edits.',
  },
  {
    step: '04',
    title: 'Launch, Ads & Care',
    deliverable: '99.9% UPTIME • PAID AD LAUNCH',
    text: 'We deploy cleanly, roll out your ad creatives, and stay on board for continuous web management.',
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const stageRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [counts, setCounts] = useState({ projects: 0, uptime: 0, roas: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-Illuminated Manifesto Words
      gsap.to('.about-word', {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-manifesto',
          start: 'top 80%',
          end: 'bottom 45%',
          scrub: 0.5,
        },
      });

      // Animated Counters
      const counterObj = { projects: 0, uptime: 0, roas: 0 };
      gsap.to(counterObj, {
        projects: 38,
        uptime: 99.9,
        roas: 4.6,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-telemetry-strip',
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          setCounts({
            projects: Math.round(counterObj.projects),
            uptime: Number(counterObj.uptime.toFixed(1)),
            roas: Number(counterObj.roas.toFixed(1)),
          });
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  // Subtle morph animation on right orbital stage when switching steps
  useEffect(() => {
    if (!stageRef.current) return;
    gsap.fromTo(
      stageRef.current.querySelectorAll('.stage-morph'),
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out' }
    );
  }, [activeStep]);

  const current = PROCESS[activeStep];
  const progressPct = ((activeStep + 1) / PROCESS.length) * 100;

  return (
    <section id="about" ref={ref} className="section-pad">
      <div className="container">
        <span className="section-eyebrow">03 / About Zero Space</span>

        <div className="about-manifesto-wrap">
          <p className="about-manifesto">
            {MANIFESTO.map((w, i) => (
              <span key={i} className={`about-word ${w.a ? 'is-accent' : ''}`}>
                {w.t}
              </span>
            ))}
          </p>
        </div>

      

        {/* Interactive Cardless Workflow Timeline Spine + Frameless Orbital Stage */}
        <div className="workflow-split">
          <div className="workflow-spine">
            <div className="workflow-track">
              <div
                className="workflow-track-fill"
                style={{ height: `${progressPct}%` }}
              />
            </div>

            {PROCESS.map((p, idx) => {
              const active = idx === activeStep;
              return (
                <div
                  key={p.step}
                  className={`workflow-item ${active ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveStep(idx);
                  }}
                >
                  <span className="workflow-dot" />
                  <div className="workflow-item-head">
                    <span className="workflow-num">{p.step}</span>
                    <h3 className="workflow-title">{p.title}</h3>
                  </div>
                  {active && <p className="workflow-desc">{p.text}</p>}
                </div>
              );
            })}
          </div>

          {/* Right Frameless Orbital Stage */}
          <div ref={stageRef} className="workflow-stage">
            <div className="workflow-orbit-ring" />
            <div className="workflow-orbit-ring-inner" />
            <div className="workflow-watermark stage-morph">{current.step}</div>
            <div className="workflow-stage-label stage-morph">{current.title}</div>
            <div className="workflow-stage-deliverable stage-morph">
              {current.deliverable}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
