import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Play,
  X,
  Check,
} from 'lucide-react';
import projectWebImg from '../assets/project-web.jpg';
import sivaPhotographyImg from '../assets/siva-photography.jpg';
import '../css/projects.css';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: 'sri-kathiravan-co',
    status: 'Live Project',
    isLive: true,
    title: 'Sri Kathiravan & Co.',
    subtitle: 'Tax, GST, Audit & Business Advisory',
    developerBadge: 'Developed by Karthikeyan',
    category: 'Web Development & Portal',
    year: '2026',
    image: projectWebImg,
    liveUrl: 'https://www.srikathiravanandco.in/',
    demoUrl: 'https://www.srikathiravanandco.in/',
    summary:
      'Official advisory web platform and Client Management Portal for Sri Kathiravan & Co.—built to streamline GST notice replies (Sec 73/74, ASMT-10, DRC-01), APL-01 appeal filings, income tax returns, statutory audits, and client document workflows.',
    features: [
      'Client Management Portal',
      'GST Notice & Appeal Workflows',
      'Tax, Audit & Advisory',
      'Direct WhatsApp & Desk Support',
    ],
    challenge:
      'Tax and GST advisory clients needed a clear, trustworthy digital presence paired with structured workflows for submitting notices, GSTIN records, and compliance documents.',
    solution:
      'Karthikeyan engineered a fast, authoritative advisory website integrated with a client management portal and direct consultation channels for tax, audit, and business compliance.',
    impact: [
      'Live client management portal',
      'Streamlined GST & audit intake',
      'Fast multi-device performance',
    ],
  },
  {
    id: 'siva-photography',
    status: 'Developing',
    isLive: false,
    title: 'Siva Photography',
    subtitle: 'Solo Function & Event Photography',
    developerBadge: 'Developing • Zero Space',
    category: 'Web Development & UI Design',
    year: '2026',
    image: sivaPhotographyImg,
    liveUrl: '',
    demoUrl: '',
    summary:
      'Bespoke portfolio and booking platform for Siva Photography—a solo function and event photography brand crafted to showcase candid wedding moments, milestone celebrations, curated album reels, and instant event inquiries.',
    features: [
      'Solo Function Photography',
      'Curated Event Galleries',
      'Package & Date Inquiry Flow',
      'High-Speed Visual Showcase',
    ],
    challenge:
      'Solo event photographers often rely on slow social links that compress photo quality and miss direct client bookings.',
    solution:
      'Currently building an ultra-clean, image-first gallery experience with smooth motion transitions, category showcases for solo events, and an instant availability booking form.',
    impact: [
      'Lossless gallery presentation',
      'Mobile-first client booking',
      'Custom Zero Space motion UI',
    ],
  },
];

// Clean paper-stack poses behind the front wide card
const STACK_POSES = [
  { x: 0, y: 0, rot: -0.6, scale: 1, opacity: 1 },
  { x: 18, y: 18, rot: 1.6, scale: 0.96, opacity: 0.72 },
];

export default function ProjectsSection({ onBuildSimilar }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [demoProject, setDemoProject] = useState(null);

  useEffect(() => {
    if (!demoProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setDemoProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [demoProject]);

  const total = PROJECTS.length;

  // Normal scroll entrance + subtle scroll-reactive depth (never traps cards)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.projects-entrance', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.to(stageRef.current, {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Back-to-back stacked card animation with tween cleanup so nothing ever gets stuck
  useEffect(() => {
    cardRefs.current.forEach((cardEl, idx) => {
      if (!cardEl) return;
      gsap.killTweensOf(cardEl);

      const offset = (idx - currentIdx + total) % total;
      const pose = STACK_POSES[Math.min(offset, STACK_POSES.length - 1)];

      gsap.to(cardEl, {
        x: pose.x,
        y: pose.y,
        rotation: pose.rot,
        rotateX: 0,
        rotateY: 0,
        scale: pose.scale,
        opacity: pose.opacity,
        zIndex: 30 - offset * 10,
        duration: 0.65,
        ease: offset === 0 ? 'back.out(1.15)' : 'power3.out',
      });

      if (offset === 0) {
        const inner = cardEl.querySelectorAll('.deck-stagger');
        gsap.killTweensOf(inner);
        gsap.fromTo(
          inner,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: 'power3.out',
            delay: 0.1,
          }
        );
      }
    });
  }, [currentIdx, total]);

  const goNext = () => setCurrentIdx((i) => (i + 1) % total);
  const goPrev = () => setCurrentIdx((i) => (i - 1 + total) % total);

  // Subtle interactive mouse spotlight & gentle 3D tilt on active front card
  const handleFrontMove = (e, idx) => {
    if (idx !== currentIdx) return;
    const card = cardRefs.current[idx];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    gsap.to(card, {
      '--mx': `${x}px`,
      '--my': `${y}px`,
      rotateY: nx * 3.5,
      rotateX: -ny * 3,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleFrontLeave = (idx) => {
    if (idx !== currentIdx) return;
    const card = cardRefs.current[idx];
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'power3.out',
    });
  };

  return (
    <section id="projects" ref={sectionRef} className="section-pad">
      <div className="container">
        <div className="projects-deck-header projects-entrance">
          <div>
            <div className="hero-badge" style={{ marginBottom: '1rem' }}>
              <span className="hero-badge-dot" />
              <span>Available for Q1 / Q2 Projects</span>
            </div>
            <div>
              <span className="section-eyebrow">02 / Projects Done So Far</span>
            </div>
            <h2 className="section-title">Selected Client Work &amp; Builds.</h2>
          </div>

          <span className="projects-deck-hint">
            Click arrows or back card to switch projects
          </span>
        </div>

        {/* Wide 25% Image / 75% Details Back-to-Back Card Deck */}
        <div ref={stageRef} className="deck-stage projects-entrance">
          {PROJECTS.map((project, idx) => {
            const isFront = idx === currentIdx;

            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`deck-card ${isFront ? 'is-front' : 'is-behind'}`}
                onMouseMove={(e) => handleFrontMove(e, idx)}
                onMouseLeave={() => handleFrontLeave(idx)}
                onClick={() => {
                  if (!isFront) setCurrentIdx(idx);
                }}
              >
                {/* Left ~25-27% Project Visual Panel */}
                <div className="deck-card-media">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="deck-card-bg"
                  />
                  <div className="deck-card-tint" />

                  <div className="deck-media-badge deck-stagger">
                    <span className="status-badge">
                      <span
                        className={`status-dot ${
                          project.isLive ? 'is-live' : 'is-working'
                        }`}
                      />
                      <span>{project.status}</span>
                    </span>
                  </div>
                </div>

                {/* Right ~73-75% Interactive Project Details */}
                <div className="deck-card-body">
                  <div>
                    <div className="deck-meta-row deck-stagger">
                      <span className="deck-client-line">
                        {project.subtitle} • {project.year}
                      </span>
                      <span className="deck-dev-pill">{project.developerBadge}</span>
                    </div>

                    <h3 className="deck-card-title deck-stagger">{project.title}</h3>
                    <p className="deck-card-desc deck-stagger">{project.summary}</p>
                  </div>

                  <div className="deck-feature-row deck-stagger">
                    {project.features.map((feat) => (
                      <span key={feat} className="deck-feature-chip">
                        {feat}
                      </span>
                    ))}
                  </div>

                  <div className="deck-actions-row deck-stagger">
                    <div className="deck-btn-group">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="deck-btn-live"
                        >
                          <span>Live Site</span>
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDemoProject(project);
                          }}
                          className="deck-btn-live"
                        >
                          <span>In Development</span>
                          <ArrowUpRight size={14} />
                        </button>
                      )}

                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="deck-btn-demo"
                        >
                          <Play size={13} fill="currentColor" />
                          <span>See Demo Site</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDemoProject(project);
                          }}
                          className="deck-btn-demo"
                        >
                          <Play size={13} fill="currentColor" />
                          <span>See Demo Site</span>
                        </button>
                      )}
                    </div>

                    <span className="deck-card-index">
                      {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Circular Prev / Next Controls & Dots */}
        <div className="deck-bottom-controls projects-entrance">
          <div className="projects-deck-controls">
            <button
              type="button"
              onClick={goPrev}
              className="deck-nav-btn"
              aria-label="Previous project"
            >
              <ArrowLeft size={18} />
            </button>
            <span className="deck-counter">
              <strong>{String(currentIdx + 1).padStart(2, '0')}</strong> /{' '}
              {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={goNext}
              className="deck-nav-btn"
              aria-label="Next project"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="deck-dots-bar">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                aria-label={`View ${p.title}`}
                className={`deck-dot-btn ${idx === currentIdx ? 'is-active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Wide 30/70 Interactive Demo & Case Study Modal (data-lenis-prevent enables native wheel scroll) */}
      {demoProject && (
        <div
          className="case-backdrop"
          data-lenis-prevent
          onClick={() => setDemoProject(null)}
        >
          <div
            className="case-modal"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDemoProject(null)}
              className="case-close"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="case-modal-media">
              <img
                src={demoProject.image}
                alt={demoProject.title}
                className="case-hero-img"
              />
              <div className="case-modal-media-overlay" />
              <div className="deck-media-badge">
                <span className="status-badge">
                  <span
                    className={`status-dot ${
                      demoProject.isLive ? 'is-live' : 'is-working'
                    }`}
                  />
                  <span>{demoProject.status}</span>
                </span>
              </div>
            </div>

            <div className="case-modal-body">
              <div>
                <span
                  className="section-eyebrow"
                  style={{ marginBottom: '0.35rem', color: 'var(--accent-orange)' }}
                >
                  {demoProject.subtitle} • {demoProject.year}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {demoProject.title}
                </h3>
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    marginTop: '0.45rem',
                    lineHeight: 1.6,
                  }}
                >
                  {demoProject.summary}
                </p>
              </div>

              <div className="case-two-col">
                <div className="case-detail-box">
                  <h4>Project Scope</h4>
                  <p>{demoProject.challenge}</p>
                </div>
                <div className="case-detail-box">
                  <h4>Zero Space Build</h4>
                  <p>{demoProject.solution}</p>
                </div>
              </div>

              <div className="case-impacts">
                {demoProject.impact.map((imp) => (
                  <div key={imp} className="case-impact-chip">
                    <Check
                      size={14}
                      style={{
                        display: 'inline',
                        marginRight: 6,
                        color: 'var(--accent-orange)',
                      }}
                    />
                    {imp}
                  </div>
                ))}
              </div>

              <div className="case-footer">
                <div className="project-tags">
                  {demoProject.features.map((t) => (
                    <span key={t} className="project-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const { category, title } = demoProject;
                    setDemoProject(null);
                    onBuildSimilar(category, title);
                  }}
                  className="btn-primary"
                >
                  <span>Request Similar Project</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
