import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  'WEB DEVELOPMENT',
  'WEB MANAGEMENT',
  'UI DESIGN SYSTEMS',
  'BRAND PROMO VIDEOS & ADS',
  'GSAP & INTERACTIVE MOTION',
  'CONVERSION ARCHITECTURE',
];

export default function VelocityMarquee() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let xPercent = 0;
    let direction = -1;
    let velocityBoost = 0;

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const vel = self.getVelocity();
        direction = vel < 0 ? 1 : -1;
        velocityBoost = Math.min(2.6, Math.abs(vel) / 900);
      },
    });

    const tick = () => {
      xPercent += direction * (0.045 + velocityBoost * 0.08);
      velocityBoost *= 0.92;
      if (xPercent <= -50) xPercent = 0;
      if (xPercent > 0) xPercent = -50;
      gsap.set(track, { xPercent });
    };

    gsap.ticker.add(tick);

    return () => {
      st.kill();
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div className="velocity-marquee-wrap">
      <div ref={trackRef} className="velocity-marquee-track">
        {[0, 1].map((loop) => (
          <div key={loop} className="velocity-marquee-group">
            {ITEMS.map((item) => (
              <span key={`${loop}-${item}`} className="velocity-marquee-item">
                <span>{item}</span>
                <span className="velocity-marquee-dot">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
