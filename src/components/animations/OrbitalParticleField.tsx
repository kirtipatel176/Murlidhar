"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  angle: number;
  baseRadius: number;
  speed: number;
  length: number;
  thickness: number;
  color: string;
  alpha: number;
  offsetX: number;
  offsetY: number;
}

const PALETTE = [
  "#4285F4", // Blue
  "#EA4335", // Red
  "#FBBC05", // Amber
  "#34A853", // Green
  "#8B5CF6", // Violet
  "#b7bfd9", // Soft slate
];

export function OrbitalParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let canvasLeft = 0;
    let canvasTop = 0;
    let dpr = 1;
    let lastTime = performance.now();

    // Normalized cursor position in canvas coordinates
    let pointerActive = false;
    let pointerStrength = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let parallaxX = 0;
    let parallaxY = 0;
    let targetParallaxX = 0;
    let targetParallaxY = 0;

    const particles: Particle[] = [];

    const updateCanvasRect = () => {
      const rect = canvas.getBoundingClientRect();
      canvasLeft = rect.left;
      canvasTop = rect.top;
    };

    const initParticles = () => {
      particles.length = 0;
      const isMobile = width < 768;
      const count = isMobile ? 140 : 260;
      const maxRadius = Math.max(width, height) * (isMobile ? 0.62 : 0.56);
      const minRadius = isMobile ? 105 : 175;

      for (let i = 0; i < count; i++) {
        const radius = minRadius + Math.random() * (maxRadius - minRadius);
        particles.push({
          angle: Math.random() * Math.PI * 2,
          baseRadius: radius,
          speed: (0.025 + Math.random() * 0.045) * (i % 2 === 0 ? 1 : 0.7), // radians per second
          length: 5 + Math.random() * 7,
          thickness: 1.6 + Math.random() * 1.2,
          color: PALETTE[i % PALETTE.length],
          alpha: 0.38 + Math.random() * 0.5,
          offsetX: 0,
          offsetY: 0,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      updateCanvasRect();

      if (!pointerActive) {
        pointerX = width * 0.5;
        pointerY = height * 0.5;
        smoothPointerX = pointerX;
        smoothPointerY = pointerY;
      }

      initParticles();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || width <= 0 || height <= 0) return;
      const nextX = e.clientX - canvasLeft;
      const nextY = e.clientY - canvasTop;

      // Ignore pointer when scrolled well outside the hero section
      if (nextY < -40 || nextY > height + 40) {
        pointerActive = false;
        targetParallaxX = 0;
        targetParallaxY = 0;
        return;
      }

      if (!pointerActive) {
        // Snap smoothed pointer on entry so the repulsion field doesn't sweep from center
        smoothPointerX = nextX;
        smoothPointerY = nextY;
      }

      pointerActive = true;
      pointerX = nextX;
      pointerY = nextY;
      targetParallaxX = (pointerX / width - 0.5) * 24;
      targetParallaxY = (pointerY / height - 0.5) * 18;
    };

    const onPointerLeave = () => {
      pointerActive = false;
      targetParallaxX = 0;
      targetParallaxY = 0;
    };

    const draw = (now: number) => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }

      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;

      // Frame-rate independent exponential smoothing (silky on 60Hz & 120Hz)
      const pointerEase = 1 - Math.exp(-18 * dt);
      const parallaxEase = 1 - Math.exp(-6.5 * dt);
      const strengthEase = 1 - Math.exp(-10 * dt);
      const particleEase = 1 - Math.exp(-10 * dt);

      pointerStrength += ((pointerActive ? 1 : 0) - pointerStrength) * strengthEase;
      parallaxX += (targetParallaxX - parallaxX) * parallaxEase;
      parallaxY += (targetParallaxY - parallaxY) * parallaxEase;
      smoothPointerX += (pointerX - smoothPointerX) * pointerEase;
      smoothPointerY += (pointerY - smoothPointerY) * pointerEase;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";

      const isMobile = width < 768;
      const centerX = width * (isMobile ? 0.5 : 0.53) + parallaxX;
      const centerY = height * (isMobile ? 0.58 : 0.6) + parallaxY;
      const interactionRadius = 160;
      const interactionRadiusSq = interactionRadius * interactionRadius;
      const softeningSq = 144; // 12px softening prevents 180-deg snap right under cursor

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.angle += p.speed * dt;
        }

        const cosA = Math.cos(p.angle);
        const sinA = Math.sin(p.angle);
        const baseX = centerX + cosA * p.baseRadius;
        const baseY = centerY + sinA * p.baseRadius * 0.85;

        // Smooth local cursor repulsion with C1 smoothstep falloff
        let targetOx = 0;
        let targetOy = 0;
        if (pointerStrength > 0.005 && !prefersReducedMotion) {
          const dx = baseX - smoothPointerX;
          const dy = baseY - smoothPointerY;
          const distSq = dx * dx + dy * dy;
          if (distSq < interactionRadiusSq) {
            const rawDist = Math.sqrt(distSq);
            const t = 1 - rawDist / interactionRadius;
            const smoothFalloff = t * t * (3 - 2 * t);
            const force = smoothFalloff * 32 * pointerStrength;
            const softDist = Math.sqrt(distSq + softeningSq);
            targetOx = (dx / softDist) * force;
            targetOy = (dy / softDist) * force;
          }
        }

        p.offsetX += (targetOx - p.offsetX) * particleEase;
        p.offsetY += (targetOy - p.offsetY) * particleEase;

        const x = baseX + p.offsetX;
        const y = baseY + p.offsetY;

        if (x < -24 || x > width + 24 || y < -24 || y > height + 24) continue;

        // Tangent direction for radial dash (no save/restore overhead)
        const tx = -sinA * (p.length * 0.5);
        const ty = cosA * (p.length * 0.5);

        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.thickness;
        ctx.beginPath();
        ctx.moveTo(x - tx, y - ty);
        ctx.lineTo(x + tx, y + ty);
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion && animationFrameId === 0) {
          lastTime = performance.now();
          animationFrameId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    resize();
    animationFrameId = requestAnimationFrame(draw);

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateCanvasRect, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateCanvasRect);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
