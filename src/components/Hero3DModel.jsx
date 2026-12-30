import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3DModel() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const getSize = () => ({
      width: Math.max(container.clientWidth, 240),
      height: Math.max(container.clientHeight, 240),
    });

    const { width, height } = getSize();

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.2, width < 400 ? 7.6 : 6.4);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.appendChild(renderer.domElement);

    // Warm Orange & Yellow Studio Lighting
    const ambient = new THREE.AmbientLight(0xfff4e0, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfacc15, 2.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xf97316, 4.6, 18);
    rimLight.position.set(-4.5, -2.5, 3.5);
    scene.add(rimLight);

    const backLight = new THREE.PointLight(0xfde047, 2.5, 16);
    backLight.position.set(0, 3.5, -3.5);
    scene.add(backLight);

    const root = new THREE.Group();
    scene.add(root);

    // Helper: create rounded-ish dark glass panel with glowing border frame
    const createGlassPanel = (w, h, d, borderColor, opacity = 0.88) => {
      const group = new THREE.Group();
      const bodyGeo = new THREE.BoxGeometry(w, h, d);
      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: 0x141312,
        metalness: 0.35,
        roughness: 0.25,
        transparent: true,
        opacity,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      group.add(body);

      const edges = new THREE.EdgesGeometry(bodyGeo);
      const lineMat = new THREE.LineBasicMaterial({
        color: borderColor,
        transparent: true,
        opacity: 0.65,
      });
      const frame = new THREE.LineSegments(edges, lineMat);
      group.add(frame);

      return { group, bodyGeo, bodyMat, edges, lineMat };
    };

    const disposables = [];

    // 1. Main Angled 3D Code Editor Window (Center Slab)
    const editor = createGlassPanel(3.1, 2.05, 0.1, 0xf97316, 0.9);
    disposables.push(editor.bodyGeo, editor.bodyMat, editor.edges, editor.lineMat);
    root.add(editor.group);

    // Window Traffic Dots (Orange, Gold, Cream)
    const dotColors = [0xf97316, 0xfacc15, 0xe7e5e4];
    dotColors.forEach((c, idx) => {
      const dotGeo = new THREE.SphereGeometry(0.055, 16, 16);
      const dotMat = new THREE.MeshStandardMaterial({
        color: c,
        emissive: c,
        emissiveIntensity: 0.6,
      });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.set(-1.28 + idx * 0.17, 0.82, 0.08);
      editor.group.add(dot);
      disposables.push(dotGeo, dotMat);
    });

    // 3D Syntax-Highlighted Code Bars Inside the Editor Slab
    const codeLines = [
      { y: 0.5, x: -0.55, w: 1.5, c: 0xfacc15 },
      { y: 0.28, x: -0.35, w: 1.9, c: 0xf97316 },
      { y: 0.06, x: -0.65, w: 1.25, c: 0xfde047 },
      { y: -0.16, x: -0.2, w: 2.1, c: 0xe7e5e4 },
      { y: -0.38, x: -0.5, w: 1.55, c: 0xf97316 },
      { y: -0.6, x: -0.78, w: 1.0, c: 0xfacc15 },
    ];
    const lineMeshes = [];
    codeLines.forEach((line, i) => {
      const lGeo = new THREE.BoxGeometry(line.w, 0.085, 0.05);
      const lMat = new THREE.MeshStandardMaterial({
        color: line.c,
        emissive: line.c,
        emissiveIntensity: 0.45,
        metalness: 0.4,
        roughness: 0.25,
      });
      const mesh = new THREE.Mesh(lGeo, lMat);
      mesh.position.set(line.x, line.y, 0.08);
      editor.group.add(mesh);
      lineMeshes.push({ mesh, baseX: line.x, phase: i * 0.7 });
      disposables.push(lGeo, lMat);
    });

    // 2. Sculpted 3D "< / >" Code Emblem Floating in Front of the Editor
    const codeTagGroup = new THREE.Group();
    codeTagGroup.position.set(0.75, 0.35, 0.62);
    root.add(codeTagGroup);

    const makeBracket = (dir, color) => {
      const bGroup = new THREE.Group();
      const armGeo = new THREE.BoxGeometry(0.42, 0.09, 0.12);
      const armMat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.45,
        metalness: 0.8,
        roughness: 0.18,
      });
      const topArm = new THREE.Mesh(armGeo, armMat);
      topArm.position.set(0, 0.13, 0);
      topArm.rotation.z = dir * 0.65;

      const botArm = new THREE.Mesh(armGeo, armMat);
      botArm.position.set(0, -0.13, 0);
      botArm.rotation.z = -dir * 0.65;

      bGroup.add(topArm, botArm);
      disposables.push(armGeo, armMat);
      return bGroup;
    };

    const leftBracket = makeBracket(-1, 0xfacc15);
    leftBracket.position.x = -0.36;
    const rightBracket = makeBracket(1, 0xfacc15);
    rightBracket.position.x = 0.36;

    const slashGeo = new THREE.BoxGeometry(0.085, 0.64, 0.12);
    const slashMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xf97316,
      emissiveIntensity: 0.55,
      metalness: 0.8,
      roughness: 0.18,
    });
    const slash = new THREE.Mesh(slashGeo, slashMat);
    slash.rotation.z = -0.26;
    disposables.push(slashGeo, slashMat);

    codeTagGroup.add(leftBracket, slash, rightBracket);

    // 3. Floating Secondary UI Component Card (Left Front Layer)
    const uiCard = createGlassPanel(1.35, 0.92, 0.07, 0xfacc15, 0.86);
    uiCard.group.position.set(-1.15, -0.68, 0.52);
    disposables.push(uiCard.bodyGeo, uiCard.bodyMat, uiCard.edges, uiCard.lineMat);
    root.add(uiCard.group);

    // Mini 3D Analytics Bars inside UI Card
    for (let b = 0; b < 5; b++) {
      const hVal = 0.18 + (b % 3) * 0.14 + (b === 4 ? 0.12 : 0);
      const barGeo = new THREE.BoxGeometry(0.12, hVal, 0.05);
      const barMat = new THREE.MeshStandardMaterial({
        color: b % 2 === 0 ? 0xfacc15 : 0xf97316,
        emissive: b % 2 === 0 ? 0xca8a04 : 0xea580c,
        emissiveIntensity: 0.45,
      });
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(-0.4 + b * 0.2, -0.3 + hVal / 2, 0.06);
      uiCard.group.add(bar);
      disposables.push(barGeo, barMat);
    }

    // 4. Rear Structural Grid / Deployment Plane (Depth Layer)
    const backCard = createGlassPanel(2.6, 1.75, 0.04, 0xfacc15, 0.42);
    backCard.group.position.set(0.35, -0.22, -0.58);
    disposables.push(backCard.bodyGeo, backCard.bodyMat, backCard.edges, backCard.lineMat);
    root.add(backCard.group);

    // 5. Floating Code Node Cubes Orbiting Around Stack
    const cubes = [];
    for (let i = 0; i < 6; i++) {
      const cGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
      const cColor = i % 2 === 0 ? 0xf97316 : 0xfacc15;
      const cMat = new THREE.MeshStandardMaterial({
        color: cColor,
        emissive: cColor,
        emissiveIntensity: 0.5,
        metalness: 0.7,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(cGeo, cMat);
      cubes.push({
        mesh,
        radius: 2.15 + (i % 2) * 0.35,
        speed: 0.42 + i * 0.08,
        angle: (i * Math.PI * 2) / 6,
        yOffset: (i - 2.5) * 0.28,
      });
      root.add(mesh);
      disposables.push(cGeo, cMat);
    }

    // Interactive Drag & Hover Parallax
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotX = 0.12;
    let targetRotY = -0.28;
    let hoverX = 0;
    let hoverY = 0;

    const dom = renderer.domElement;
    dom.style.width = '100%';
    dom.style.height = '100%';
    dom.style.display = 'block';
    dom.style.cursor = 'grab';
    dom.style.touchAction = 'none';

    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      dom.style.cursor = 'grabbing';
    };

    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.55;
      hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        targetRotY += dx * 0.009;
        targetRotX += dy * 0.009;
      }
    };

    const onUp = () => {
      isDragging = false;
      dom.style.cursor = 'grab';
    };

    const updateRendererSize = () => {
      if (!container) return;
      const { width: nw, height: nh } = getSize();
      camera.aspect = nw / nh;
      camera.position.z = nw < 380 ? 7.9 : nw < 480 ? 7.0 : 6.3;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    const ro = new ResizeObserver(updateRendererSize);
    ro.observe(container);

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('resize', updateRendererSize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Gentle idle sway when not dragging
      const idleSwing = isDragging ? 0 : Math.sin(elapsed * 0.7) * 0.22;

      root.rotation.y += (targetRotY + idleSwing + hoverX - root.rotation.y) * 0.07;
      root.rotation.x += (targetRotX + hoverY - root.rotation.x) * 0.07;
      root.position.y = Math.sin(elapsed * 1.25) * 0.1;

      // Floating relative depth layers
      codeTagGroup.position.y = 0.35 + Math.sin(elapsed * 1.8) * 0.08;
      codeTagGroup.rotation.y = Math.sin(elapsed * 1.1) * 0.18;
      uiCard.group.position.y = -0.68 + Math.cos(elapsed * 1.5) * 0.07;
      backCard.group.position.y = -0.22 + Math.sin(elapsed * 1.2 + 1) * 0.05;

      // Subtle typing pulse on code bars
      for (const l of lineMeshes) {
        const s = 0.92 + Math.sin(elapsed * 2.2 + l.phase) * 0.08;
        l.mesh.scale.x = s;
      }

      // Orbiting code cubes
      for (const c of cubes) {
        const a = elapsed * c.speed + c.angle;
        c.mesh.position.x = Math.cos(a) * c.radius;
        c.mesh.position.z = Math.sin(a) * c.radius * 0.65;
        c.mesh.position.y = c.yOffset + Math.sin(a * 1.5) * 0.18;
        c.mesh.rotation.x = elapsed * 0.9;
        c.mesh.rotation.y = elapsed * 1.1;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', updateRendererSize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
      }}
      aria-label="Interactive 3D Coding and UI Architecture Model"
    />
  );
}
