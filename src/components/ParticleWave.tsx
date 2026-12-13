"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const MAX_POINTS = 2500;

// Monochrome particle-wave backdrop. Renders nothing under
// prefers-reduced-motion (checked in the effect, before any canvas exists,
// so server and first client render agree and no loop ever starts).
export default function ParticleWave() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReducedMotion(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const planeHeight = 12;
    let count = 0;
    let baseX = new Float32Array(0);
    let baseY = new Float32Array(0);

    // (Re)builds point positions/base arrays for a given size; used at mount
    // and on resize so plane width follows the current aspect (D3). Count is
    // clamped to MAX_POINTS even at extreme aspect ratios (D4).
    const buildPointData = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      // Count scaled by viewport area vs a 1080p reference, capped; mobile ~40%.
      const areaScaled = Math.round(
        ((w * h) / (1920 * 1080)) * 2400 * (w < 768 ? 0.4 : 1),
      );
      const target = Math.min(MAX_POINTS, Math.max(300, areaScaled));
      let cols = Math.max(12, Math.round(Math.sqrt(target * aspect)));
      let rows = Math.max(8, Math.floor(target / cols));
      if (cols * rows > MAX_POINTS) {
        rows = Math.max(8, Math.floor(MAX_POINTS / cols));
      }
      if (cols * rows > MAX_POINTS) {
        cols = Math.floor(MAX_POINTS / rows);
      }
      const planeWidth = planeHeight * aspect;
      const n = cols * rows;
      const positions = new Float32Array(n * 3);
      const colors = new Float32Array(n * 3);
      const bx = new Float32Array(n);
      const by = new Float32Array(n);

      let i = 0;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x =
            -planeWidth / 2 + (col / Math.max(cols - 1, 1)) * planeWidth;
          const y =
            -planeHeight / 2 + (row / Math.max(rows - 1, 1)) * planeHeight;
          bx[i] = x;
          by[i] = y;
          positions.set([x, y, 0], i * 3);
          // Deterministic grey shade per point (0.45..1.0), no randomness.
          const shade =
            0.45 + 0.55 * Math.abs(Math.sin(i * 12.9898) * 0.5 + 0.5);
          colors.set([shade, shade, shade], i * 3);
          i++;
        }
      }
      return { aspect, count: n, positions, colors, baseX: bx, baseY: by };
    };

    const initial = buildPointData(width, height);
    count = initial.count;
    baseX = initial.baseX;
    baseY = initial.baseY;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, initial.aspect, 0.1, 100);
    camera.position.set(0, 2.2, 10);
    camera.lookAt(0, 0, 0);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(initial.positions, 3),
    );
    geometry.setAttribute(
      "color",
      new THREE.BufferAttribute(initial.colors, 3),
    );

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      vertexColors: true,
      size: 0.06,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    points.rotation.x = -0.32;
    scene.add(points);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    } catch {
      // No canvas appended yet and no listeners registered (they are below),
      // so just dispose geometry/material and bail out (D9).
      console.warn("ParticleWave: WebGL unavailable; backdrop disabled");
      geometry.dispose();
      material.dispose();
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    let positionAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const startTime = performance.now();
    let raf = 0;
    let running = false;

    const tick = (now: number) => {
      const t = (now - startTime) / 1000;
      const arr = positionAttr.array as Float32Array;
      for (let p = 0; p < count; p++) {
        arr[p * 3 + 2] =
          Math.sin(baseX[p] * 0.35 + t * 0.6) * 0.35 +
          Math.cos(baseY[p] * 0.45 + t * 0.4) * 0.3;
      }
      positionAttr.needsUpdate = true;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (!document.hidden) start();

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // Rebuild points for the new aspect so the plane is not stretched (D3).
      const rebuilt = buildPointData(w, h);
      count = rebuilt.count;
      baseX = rebuilt.baseX;
      baseY = rebuilt.baseY;
      positionAttr = new THREE.BufferAttribute(rebuilt.positions, 3);
      geometry.setAttribute("position", positionAttr);
      geometry.setAttribute(
        "color",
        new THREE.BufferAttribute(rebuilt.colors, 3),
      );
      geometry.computeBoundingSphere();
    });
    resizeObserver.observe(container);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.parentNode?.removeChild(renderer.domElement);
    };
  }, []);

  if (reducedMotion) return null;

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
