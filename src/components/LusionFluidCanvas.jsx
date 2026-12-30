import React, { useEffect, useRef } from 'react';

export default function LusionFluidCanvas({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const simCanvas = document.createElement('canvas');
    const simCtx = simCanvas.getContext('2d');
    if (!simCtx) return;

    const CELL = 8;
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let cols = Math.max(40, Math.ceil(viewW / CELL));
    let rows = Math.max(30, Math.ceil(viewH / CELL));

    let buf1 = new Float32Array(cols * rows);
    let buf2 = new Float32Array(cols * rows);
    let imgData = simCtx.createImageData(cols, rows);

    const resize = () => {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = viewW;
      canvas.height = viewH;

      cols = Math.max(40, Math.ceil(viewW / CELL));
      rows = Math.max(30, Math.ceil(viewH / CELL));
      simCanvas.width = cols;
      simCanvas.height = rows;

      buf1 = new Float32Array(cols * rows);
      buf2 = new Float32Array(cols * rows);
      imgData = simCtx.createImageData(cols, rows);
    };

    const disturbWater = (clientX, clientY, radiusCells, strength) => {
      const cx = Math.floor(clientX / CELL);
      const cy = Math.floor(clientY / CELL);
      const rSq = radiusCells * radiusCells;

      const minY = Math.max(1, cy - radiusCells);
      const maxY = Math.min(rows - 2, cy + radiusCells);
      const minX = Math.max(1, cx - radiusCells);
      const maxX = Math.min(cols - 2, cx + radiusCells);

      for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
          const dx = x - cx;
          const dy = y - cy;
          const dSq = dx * dx + dy * dy;
          if (dSq < rSq) {
            const falloff = 1 - Math.sqrt(dSq) / radiusCells;
            buf1[y * cols + x] += strength * falloff * falloff;
          }
        }
      }
    };

    let lastX = null;
    let lastY = null;

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      if (lastX === null || lastY === null) {
        disturbWater(x, y, 4, 130);
      } else {
        const dist = Math.hypot(x - lastX, y - lastY);
        const steps = Math.max(1, Math.min(10, Math.ceil(dist / 12)));
        const speedBoost = Math.min(1.6, 0.65 + dist * 0.022);
        for (let s = 1; s <= steps; s++) {
          const ix = lastX + ((x - lastX) * s) / steps;
          const iy = lastY + ((y - lastY) * s) / steps;
          disturbWater(ix, iy, 4, 85 * speedBoost);
        }
      }
      lastX = x;
      lastY = y;
    };

    const onDown = (e) => {
      disturbWater(e.clientX, e.clientY, 7, 260);
    };

    const onLeave = () => {
      lastX = null;
      lastY = null;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let raf = 0;
    let t = 0;
    let ambientTick = 0;

    const render = () => {
      t += 0.016;
      ambientTick++;

      if (ambientTick % 100 === 0) {
        disturbWater(
          viewW * (0.2 + Math.random() * 0.6),
          viewH * (0.15 + Math.random() * 0.7),
          4,
          95
        );
      }

      const isDark = themeRef.current === 'dark';
      const damping = 0.968;
      const data = imgData.data;

      for (let y = 1; y < rows - 1; y++) {
        const rowOffset = y * cols;
        for (let x = 1; x < cols - 1; x++) {
          const idx = rowOffset + x;
          const nextH =
            ((buf1[idx - 1] +
              buf1[idx + 1] +
              buf1[idx - cols] +
              buf1[idx + cols]) *
              0.5 -
              buf2[idx]) *
            damping;

          buf2[idx] = nextH;

          const sx = buf1[idx + 1] - buf1[idx - 1];
          const sy = buf1[idx + cols] - buf1[idx - cols];
          const slope = Math.min(255, Math.hypot(sx, sy) * 0.75);

          const p = idx * 4;
          if (slope > 2.2) {
            const crest = Math.max(0, sx * 0.5 + sy * 0.7);
            if (isDark) {
              // Soft, low-opacity Orange & Yellow water shimmer
              data[p] = 249;
              data[p + 1] = Math.min(230, 125 + crest * 0.55);
              data[p + 2] = 22;
              data[p + 3] = Math.min(54, slope * 0.34);
            } else {
              // Soft subtle amber-gold water shimmer for White Theme
              data[p] = 234;
              data[p + 1] = Math.min(200, 105 + crest * 0.45);
              data[p + 2] = 12;
              data[p + 3] = Math.min(46, slope * 0.28);
            }
          } else {
            data[p + 3] = 0;
          }
        }
      }

      const tmp = buf1;
      buf1 = buf2;
      buf2 = tmp;

      simCtx.putImageData(imgData, 0, 0);

      ctx.clearRect(0, 0, viewW, viewH);

      // Subtle corner warmth
      const bgGlow = ctx.createRadialGradient(
        viewW * 0.75,
        viewH * 0.25,
        0,
        viewW * 0.75,
        viewH * 0.25,
        Math.max(viewW, viewH) * 0.5
      );
      if (isDark) {
        bgGlow.addColorStop(0, 'rgba(249, 115, 22, 0.055)');
        bgGlow.addColorStop(0.5, 'rgba(250, 204, 21, 0.02)');
        bgGlow.addColorStop(1, 'rgba(9, 9, 11, 0)');
      } else {
        bgGlow.addColorStop(0, 'rgba(234, 88, 12, 0.045)');
        bgGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, viewW, viewH);

      // Draw smoothed low-opacity water surface
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(simCanvas, 0, 0, viewW, viewH);
      ctx.restore();

      // Whisper-subtle flowing water lines disturbed by cursor ripples
      for (let wIdx = 0; wIdx < 3; wIdx++) {
        ctx.beginPath();
        const baseY = viewH * (0.28 + wIdx * 0.22);
        for (let x = 0; x <= viewW; x += 20) {
          const cx = Math.min(cols - 2, Math.max(1, Math.floor(x / CELL)));
          const cy = Math.min(rows - 2, Math.max(1, Math.floor(baseY / CELL)));
          const waveDisplacement = buf1[cy * cols + cx] * 0.22;
          const y =
            baseY +
            Math.sin(x * 0.0025 + t * (1.2 + wIdx * 0.25) + wIdx) * 24 +
            waveDisplacement;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineWidth = 1;
        ctx.strokeStyle =
          wIdx % 2 === 0
            ? isDark
              ? 'rgba(249, 115, 22, 0.07)'
              : 'rgba(234, 88, 12, 0.06)'
            : isDark
            ? 'rgba(250, 204, 21, 0.06)'
            : 'rgba(234, 179, 8, 0.06)';
        ctx.stroke();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
