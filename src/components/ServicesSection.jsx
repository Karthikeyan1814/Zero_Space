import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, ShieldCheck, Layers, Clapperboard, ArrowUpRight, Check } from 'lucide-react';
import '../css/services.css';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    id: 'web-dev',
    num: '01',
    icon: Code2,
    title: 'Web Development',
    desc: 'Custom React, Vite, and Next.js websites engineered with smooth GSAP motion, clean architecture, and sub-second load speeds.',
    items: [
      'Custom React / Next.js Builds',
      'GSAP & Smooth Scroll Motion',
      'Full-Stack APIs & CMS',
      '99+ Lighthouse Speed',
    ],
  },
  {
    id: 'web-mgmt',
    num: '02',
    icon: ShieldCheck,
    title: 'Web Management',
    desc: 'Dedicated end-to-end site operations—24/7 uptime monitoring, cloud deployments, security patching, and continuous updates.',
    items: [
      '24/7 Uptime Monitoring',
      'Security & SSL Hardening',
      'Performance & SEO Care',
      'Weekly Content Updates',
    ],
  },
  {
    id: 'ui-design',
    num: '03',
    icon: Layers,
    title: 'UI Design',
    desc: 'High-clarity website interfaces, scalable Figma design systems, and interactive user journeys crafted for trust and conversion.',
    items: [
      'Flagship Website UI',
      'Figma Design Systems',
      'Interactive Prototypes',
      'Conversion UX Audits',
    ],
  },
  {
    id: 'digital-marketing',
    num: '04',
    icon: Clapperboard,
    title: 'Digital Marketing & Ads',
    desc: 'Commercial-grade brand promotion videos, launch reels, and performance ad creatives engineered to stop the scroll and scale ROI.',
    items: [
      'Brand Promotion Videos',
      'Meta & YouTube Ad Reels',
      'Motion Graphics & Edits',
      'Campaign Funnel Strategy',
    ],
  },
];

export default function ServicesSection({ onSelectService }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    gsap.to(card, {
      '--mx': `${x}px`,
      '--my': `${y}px`,
      rotateY: nx * 5,
      rotateX: -ny * 5,
      transformPerspective: 950,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleCardLeave = (e) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  return (
    <section id="services" ref={ref} className="section-pad">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">01 / Services</span>
            <h2 className="section-title">Everything Your Brand Needs to Launch &amp; Grow.</h2>
          </div>
          <p className="section-subtitle">
            Four specialized capabilities under one roof—click any card to pre-fill your project
            inquiry.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className="service-card"
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                onClick={() => onSelectService(s.title)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onSelectService(s.title);
                }}
              >
                <div>
                  <div className="service-card-top">
                    <div className="service-icon-box">
                      <Icon size={22} />
                    </div>
                    <span className="service-index">{s.num}</span>
                  </div>

                  <h3 className="service-name">
                    <span>{s.title}</span>
                    <ArrowUpRight size={20} className="service-arrow" />
                  </h3>

                  <p className="service-desc">{s.desc}</p>
                </div>

                <ul className="service-list">
                  {s.items.map((item) => (
                    <li key={item}>
                      <Check size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
