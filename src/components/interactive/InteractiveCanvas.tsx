"use client";

import { useEffect, useRef } from "react";

interface InteractiveCanvasProps {
  enabled: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isSignal: boolean;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export function InteractiveCanvas({ enabled }: InteractiveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;
    let isRunning = false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastWidth = 0;
    let lastHeight = 0;
    let lastTime = performance.now();
    let particles: Particle[] = [];
    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    function initParticles() {
      const count = width < 768 ? 26 : 48;
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: 1.3 + Math.random() * 1.4,
        isSignal: index % 7 === 0,
      }));
    }

    function applySize(reinit: boolean) {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastWidth = width;
      lastHeight = height;

      if (reinit) {
        initParticles();
      } else {
        for (const p of particles) {
          p.x = Math.min(p.x, width);
          p.y = Math.min(p.y, height);
        }
      }
    }

    function onResize() {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      // Ignore small height shifts from mobile browser address bars
      if (
        nextWidth === lastWidth &&
        Math.abs(nextHeight - lastHeight) < 160
      ) {
        return;
      }
      const widthChanged = nextWidth !== lastWidth;
      width = nextWidth;
      height = nextHeight;
      applySize(widthChanged);
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function onPointerInactive() {
      pointer.active = false;
    }

    function onPointerDown(event: PointerEvent) {
      if (motionQuery.matches) return;
      if (
        event.target instanceof Element &&
        event.target.closest("button, a, input, [role='tab'], [role='dialog']")
      ) {
        return;
      }
      if (ripples.length >= 10) {
        ripples.shift();
      }
      ripples.push({
        x: event.clientX,
        y: event.clientY,
        radius: 6,
        maxRadius: width < 768 ? 88 : 128,
        alpha: 0.4,
      });
    }

    function drawFrame(now: number) {
      if (!ctx || motionQuery.matches || document.visibilityState === "hidden") {
        isRunning = false;
        return;
      }

      const dt = Math.min((now - lastTime) / 16.667, 2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const linkDist = width < 768 ? 96 : 124;
      const linkDistSq = linkDist * linkDist;
      const pointerDistSq = 150 * 150;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 4 && distSq < pointerDistSq) {
            const dist = Math.sqrt(distSq);
            const force = ((150 - dist) / 150) * 0.045 * dt;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        const damp = Math.pow(0.992, dt);
        p.vx *= damp;
        p.vy *= damp;
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 1.2) {
          p.vx = (p.vx / speed) * 1.2;
          p.vy = (p.vy / speed) * 1.2;
        } else if (speed < 0.14) {
          p.vx += (Math.random() - 0.5) * 0.03;
          p.vy += (Math.random() - 0.5) * 0.03;
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        else if (p.y > height) p.y = 0;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / linkDist) * 0.14;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = p.isSignal
          ? "rgba(16, 185, 129, 0.52)"
          : "rgba(56, 189, 248, 0.44)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.6 * dt;
        r.alpha *= Math.pow(0.94, dt);
        if (r.alpha < 0.02 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(56, 189, 248, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    }

    function startLoop() {
      if (isRunning || motionQuery.matches || document.visibilityState === "hidden") {
        return;
      }
      isRunning = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(drawFrame);
    }

    function stopLoop() {
      if (isRunning) {
        window.cancelAnimationFrame(rafId);
        isRunning = false;
      }
    }

    function onMotionChange() {
      if (motionQuery.matches) {
        stopLoop();
        ripples.length = 0;
        ctx?.clearRect(0, 0, width, height);
      } else {
        if (particles.length === 0) applySize(true);
        startLoop();
      }
    }

    function onVisibilityChange() {
      if (document.visibilityState === "hidden") {
        stopLoop();
      } else {
        startLoop();
      }
    }

    if (!motionQuery.matches) {
      applySize(true);
      startLoop();
    }

    const rootEl = document.documentElement;
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rootEl.addEventListener("pointerleave", onPointerInactive);
    window.addEventListener("blur", onPointerInactive);
    window.addEventListener("pointerup", onPointerInactive);
    window.addEventListener("pointercancel", onPointerInactive);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      rootEl.removeEventListener("pointerleave", onPointerInactive);
      window.removeEventListener("blur", onPointerInactive);
      window.removeEventListener("pointerup", onPointerInactive);
      window.removeEventListener("pointercancel", onPointerInactive);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
