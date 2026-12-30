import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import logoUrl from '../assets/zero-space-logo.png';
import '../css/preloader.css';

export default function Preloader({ onComplete }) {
  const wrapRef = useRef(null);
  const fillRef = useRef(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(wrapRef.current, {
          yPercent: -100,
          duration: 0.75,
          ease: 'power3.inOut',
          onComplete,
        });
      },
    });

    tl.to(obj, {
      val: 100,
      duration: 0.65,
      ease: 'power2.inOut',
      onUpdate: () => {
        setPct(Math.round(obj.val));
        if (fillRef.current) {
          fillRef.current.style.transform = `scaleX(${obj.val / 100})`;
        }
      },
    });

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div ref={wrapRef} className="preloader">
      <img src={logoUrl} alt="Zero Space" className="preloader-logo" />
      <div className="preloader-bar-wrap">
        <div ref={fillRef} className="preloader-bar-fill" />
      </div>
      <span className="preloader-meta">ZERO SPACE STUDIO • {pct}%</span>
    </div>
  );
}
