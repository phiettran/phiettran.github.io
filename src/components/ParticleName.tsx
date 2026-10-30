"use client";

import { useEffect, useRef, type RefObject } from "react";

type Particle = { hx: number; hy: number; x: number; y: number; vx: number; vy: number };

const GAP = 3; // sampling stride in device pixels — lower is denser
const DOT = 1.5;
const RADIUS = 92; // cursor influence, in CSS pixels
const PUSH = 0.6;
const SPRING = 0.05;
const FRICTION = 0.86;

/**
 * The wordmark, rasterised and broken into particles that scatter away from
 * the cursor and spring back. It samples `sourceRef` — the real DOM mark —
 * so the letterforms and metrics are exactly the display face, not an
 * approximation of it.
 */
export default function ParticleName({
  sourceRef,
  className = "",
}: {
  sourceRef: RefObject<HTMLElement | null>;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const source = sourceRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !source || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let particles: Particle[] = [];
    let raf = 0;
    let dpr = 1;
    let bleed = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const css = getComputedStyle(document.documentElement);
    const rest = css.getPropertyValue("--color-chalk").trim() || "#1a1b1f";
    const moved = css.getPropertyValue("--color-accent").trim() || "#2b4c7e";

    function build() {
      if (!canvas || !source || !ctx) return;
      const s = getComputedStyle(source);
      /* Layout size, not getBoundingClientRect: the hero scales this mark,
         and a transformed rect would size the bitmap smaller than the text
         drawn into it, clipping the last letter. */
      const w = source.offsetWidth;
      const h = source.offsetHeight;
      if (w < 2) return;

      /* Glyphs overhang the layout box — the descender on "p" below it, and
         tracking differences at the right edge — so the bitmap gets bleed
         on every side and is offset back over the mark. */
      const size = parseFloat(s.fontSize);
      bleed = Math.ceil(size * 0.2);

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil((w + bleed * 2) * dpr);
      canvas.height = Math.ceil((h + bleed * 2) * dpr);
      canvas.style.width = `${w + bleed * 2}px`;
      canvas.style.height = `${h + bleed * 2}px`;
      canvas.style.left = `${-bleed}px`;
      canvas.style.top = `${-bleed}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${s.fontWeight} ${size * dpr}px ${s.fontFamily}`;
      /* Canvas ignores CSS tracking unless told; without this the word is
         drawn wider than the element and the last letter is cut off. */
      if ("letterSpacing" in ctx) {
        (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          `${parseFloat(s.letterSpacing || "0") * dpr}px`;
      }
      ctx.textBaseline = "top";
      ctx.fillStyle = "#000";
      ctx.fillText(source.textContent ?? "", bleed * dpr, bleed * dpr);

      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const next: Particle[] = [];
      for (let y = 0; y < canvas.height; y += GAP) {
        for (let x = 0; x < canvas.width; x += GAP) {
          if (data[(y * canvas.width + x) * 4 + 3] > 128) {
            next.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
          }
        }
      }
      particles = next;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const r = RADIUS * dpr;
      const rSq = r * r;

      for (const p of particles) {
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < rSq && dSq > 0.01) {
            const d = Math.sqrt(dSq);
            const f = ((r - d) / r) * PUSH;
            p.vx += (dx / d) * f * 15;
            p.vy += (dy / d) * f * 15;
          }
        }
        p.vx += (p.hx - p.x) * SPRING;
        p.vy += (p.hy - p.y) * SPRING;
        p.vx *= FRICTION;
        p.vy *= FRICTION;
        p.x += p.vx;
        p.y += p.vy;

        const off = Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy);
        ctx.fillStyle = off > 2 ? moved : rest;
        ctx.fillRect(p.x, p.y, DOT * dpr, DOT * dpr);
      }
      raf = requestAnimationFrame(draw);
    }

    function drawStill() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = rest;
      for (const p of particles) ctx.fillRect(p.hx, p.hy, DOT * dpr, DOT * dpr);
    }

    /* The canvas is scaled by the hero's scrub transform, so page
       coordinates have to be mapped back through its own rect. */
    function onMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const sx = rect.width ? canvas.width / rect.width : 1;
      const sy = rect.height ? canvas.height / rect.height : 1;
      pointer.x = (e.clientX - rect.left) * sx;
      pointer.y = (e.clientY - rect.top) * sy;
      pointer.active = true;
    }
    function onLeave() {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }

    let cancelled = false;
    function start() {
      if (cancelled) return;
      build();
      if (reduced) {
        drawStill();
        return;
      }
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    }
    document.fonts.ready.then(start);

    const ro = new ResizeObserver(() => {
      if (cancelled) return;
      build();
      if (reduced) drawStill();
    });
    ro.observe(source);

    if (fine && !reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("blur", onLeave);
      document.addEventListener("visibilitychange", onLeave);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("visibilitychange", onLeave);
    };
  }, [sourceRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
