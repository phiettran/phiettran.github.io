"use client";

import { useEffect, useRef } from "react";

/**
 * One light source, and the air it moves through.
 *
 * The cursor is a small ring that trails the pointer; the mist is a
 * canvas of slow-drifting dark blobs that thin out near it. They are the
 * same idea, so they live in one component and share a frame loop.
 */
export default function Atmosphere() {
  const lightRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // No pointer, no light. Touch devices get the drifting mist only.
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const light = lightRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // Hiding the real cursor is only safe once ours is actually running.
    if (fine) document.documentElement.classList.add("has-light");

    const pointer = { x: innerWidth / 2, y: innerHeight / 2 };
    const eased = { x: pointer.x, y: pointer.y };
    let raf = 0;
    let t = 0;

    /* The mist renders at a quarter scale and is stretched back up, which
       costs a quarter of the pixels and blurs itself for free. */
    const SCALE = 0.25;
    function size() {
      if (!canvas) return;
      canvas.width = Math.ceil(innerWidth * SCALE);
      canvas.height = Math.ceil(innerHeight * SCALE);
    }
    size();

    const blobs = Array.from({ length: 7 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.28 + Math.random() * 0.3,
      drift: 0.00004 + Math.random() * 0.00006,
      phase: i * 1.7,
    }));

    function frame() {
      if (!canvas || !ctx) return;
      t += 1;

      eased.x += (pointer.x - eased.x) * (reduced ? 1 : 0.14);
      eased.y += (pointer.y - eased.y) * (reduced ? 1 : 0.14);
      if (light) light.style.transform = `translate(${eased.x}px, ${eased.y}px)`;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const b of blobs) {
        const dx = reduced ? 0 : Math.sin(t * b.drift * 60 + b.phase) * 0.06;
        const dy = reduced ? 0 : Math.cos(t * b.drift * 44 + b.phase) * 0.05;
        const cx = (b.x + dx) * w;
        const cy = (b.y + dy) * h;
        const r = b.r * Math.min(w, h);

        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, "rgba(151,149,142,0.26)");
        g.addColorStop(1, "rgba(151,149,142,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // The clearing the light carries: punch the mist back out around it.
      if (fine) {
        const cx = eased.x * SCALE;
        const cy = eased.y * SCALE;
        const r = 150 * SCALE;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
      }

      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    function onMove(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!light) return;
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest("a, button, [role='button'], input, textarea");
      const accent = el?.closest("[data-light='accent']");
      light.dataset.over = accent ? "accent" : interactive ? "link" : "";
      light.style.opacity = "1";
    }
    function onLeave() {
      if (light) light.style.opacity = "0";
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", size);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", size);
      document.documentElement.classList.remove("has-light");
    };
  }, []);

  return (
    <>
      <div className="grid-field" aria-hidden="true" />
      <canvas ref={canvasRef} className="mist" aria-hidden="true" />
      <div ref={lightRef} className="light" aria-hidden="true" style={{ opacity: 0 }} />
    </>
  );
}
