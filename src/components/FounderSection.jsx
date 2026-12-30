import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Send, Copy } from 'lucide-react';
import logoUrl from '../assets/zero-space-logo.png';
import '../css/founder.css';

gsap.registerPlugin(ScrollTrigger);

const TEAM_MEMBERS = [
  {
    num: '01',
    name: 'Karthikeyan',
    role: 'Full Stack and Mobile App Developer',
    caption:
      'Engineering scalable web platforms and seamless mobile apps built for speed, reliability, and effortless user journeys across every screen.',
  },
  {
    num: '02',
    name: 'Suriya',
    role: 'Full Stack Developer',
    caption:
      'Transforming complex product concepts into fast, resilient full-stack applications—from interactive interfaces to clean APIs and cloud deployments.',
  },
  {
    num: '03',
    name: 'Yuvanesh',
    role: 'Full Stack Developer and Motion Graphics Designer',
    caption:
      'Shaping modern website interfaces, bold brand visuals, and high-converting design systems that make every digital product stand out.',
  },
];

export default function FounderSection() {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  const careersEmail = 'zerospaceprojects@gmail.com';
  const resumeMailto = `mailto:${careersEmail}?subject=${encodeURIComponent(
    'Resume Application — Joining Zero Space Crew'
  )}&body=${encodeURIComponent(
    `Hi Zero Space Team,\n\nI would like to join the Zero Space crew!\n\n- Name:\n- Role (Full Stack / Mobile / UI & Visual Design / Video & Brand Ads):\n- Portfolio / GitHub / Reel Link:\n\n(Resume attached)\n`
  )}`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.team-anim', {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleTilt = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: nx * 6,
      rotateX: -ny * 6,
      transformPerspective: 950,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const resetTilt = (e) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.65,
      ease: 'elastic.out(1, 0.45)',
    });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(careersEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="founder" ref={ref} className="section-pad">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">04 / Team &amp; Crew</span>
            <h2 className="section-title">Meet Our Team &amp; Join Our Crew.</h2>
          </div>
          <p className="section-subtitle">
            The builders and visual architects driving every Zero Space web, mobile, UI, and brand
            campaign forward.
          </p>
        </div>

        {/* 3 Team Members Grid (Clean 2–3 Line Captions, No Bullet Points) */}
        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
              className="team-card team-anim"
            >
              <div>
                <div className="team-card-top">
                  <div className="team-avatar">
                    <img src={logoUrl} alt={`${member.name} — Zero Space`} />
                  </div>
                  <span className="team-member-num">{member.num}</span>
                </div>

                <h3 className="team-name" style={{ marginTop: '1.25rem' }}>
                  {member.name}
                </h3>
                <p className="team-role">{member.role}</p>
              </div>

              <p className="team-caption">{member.caption}</p>
            </article>
          ))}
        </div>

        {/* Join Our Crew — Animated Resume Email Banner */}
        <div id="careers" className="careers-banner team-anim">
          <div>
            <span className="careers-pill">
              <span className="careers-pulse-dot" />
              Join Our Crew
            </span>

            <h3 className="careers-title">Want to Build with the Zero Space Team?</h3>

            <p className="careers-desc">
              We’re always excited to meet talented developers, UI/visual designers, and brand
              video creators. Send your resume and portfolio straight to our crew inbox.
            </p>
          </div>

          <div className="careers-cta-col">
            <a href={resumeMailto} className="resume-btn-animated">
              <Send size={16} />
              <span>Send Resume via Email</span>
            </a>

            <button type="button" onClick={copyEmail} className="copy-email-btn">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? `Copied ${careersEmail}` : careersEmail}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
