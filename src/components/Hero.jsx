import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Play } from 'lucide-react';
import '../css/hero.css';

const Hero3DModel = lazy(() => import('./Hero3DModel'));

export default function Hero({ ready, onNavigate }) {
  const heroRef = useRef(null);
  const maskTextRef = useRef(null);

  useEffect(() => {
    if (!ready || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 110,
        opacity: 0,
        duration: 1.0,
        stagger: 0.11,
        ease: 'expo.out',
      });

      gsap.from('.hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2,
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  const handleHeadlineMove = (e) => {
    const el = maskTextRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    gsap.to(el, {
      '--hx': `${e.clientX - rect.left}px`,
      '--hy': `${e.clientY - rect.top}px`,
      '--hr': '155px',
      duration: 0.25,
      ease: 'power2.out',
    });
  };

  const handleHeadlineLeave = () => {
    const el = maskTextRef.current;
    if (!el) return;
    gsap.to(el, {
      '--hr': '0px',
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  return (
    <section id="hero" ref={heroRef} className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Left Executive Pitch + Interactive Spotlight Headline */}
          <div>
            <div
              className="hero-headline-wrap"
              onMouseMove={handleHeadlineMove}
              onMouseLeave={handleHeadlineLeave}
            >
              <h1 className="hero-title">
                <span className="hero-line-clip">
                  <span className="hero-line-inner" style={{ display: 'block' }}>
                    We Design, Build &amp;
                  </span>
                </span>
                <span className="hero-line-clip">
                  <span className="hero-line-inner hero-title-accent" style={{ display: 'block' }}>
                    Scale Digital
                  </span>
                </span>
                <span className="hero-line-clip">
                  <span className="hero-line-inner" style={{ display: 'block' }}>
                    Flagships.
                  </span>
                </span>
              </h1>

              <div ref={maskTextRef} className="hero-title hero-title-mask" aria-hidden="true">
                <span className="hero-line-clip">We Design, Build &amp;</span>
                <span className="hero-line-clip">Scale Digital</span>
                <span className="hero-line-clip">Flagships.</span>
              </div>
            </div>

            <p className="hero-desc hero-anim">
              Zero Space is a high-craft freelancing studio delivering{' '}
              <strong>Web Development</strong>, reliable <strong>Web Management</strong>,
              conversion-focused <strong>UI Design</strong>, and{' '}
              <strong>Brand Promotion Videos &amp; Ads</strong> with studio-grade motion.
            </p>

            <div className="hero-cta-row hero-anim">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="btn-primary"
              >
                <span>Start Your Project</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="btn-secondary"
              >
                <Play size={14} fill="currentColor" />
                <span>Explore Work</span>
              </button>
            </div>

            <div className="hero-proof hero-anim">
              <div>
                <div className="hero-proof-val">
                  5<span>+</span>
                </div>
                <div className="hero-proof-label">Projects Shipped</div>
              </div>
              <div>
                <div className="hero-proof-val">
                  99.9<span>%</span>
                </div>
                <div className="hero-proof-label">Managed Uptime</div>
              </div>
              <div>
                <div className="hero-proof-val">
                  4.6<span>x</span>
                </div>
                <div className="hero-proof-label">Avg. Ad ROAS</div>
              </div>
            </div>
          </div>

          {/* Right Frameless Interactive 3D Model Merged Directly with Background */}
          <div className="hero-visual-stage hero-anim">
            <Suspense fallback={null}>
              <Hero3DModel />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
