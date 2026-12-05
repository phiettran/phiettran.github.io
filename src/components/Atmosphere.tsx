"use client";

import { useEffect, useRef } from "react";

/**
 * One light source, and the air it moves through.
 *
 * The cursor is a small ring that trails the pointer; the mist is a
 * canvas of slow-drifting faint haze, with a glow that travels with it. They are the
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
        g.addColorStop(0, "rgba(94,234,212,0.045)");
        g.addColorStop(1, "rgba(94,234,212,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // The light itself: a soft phosphor pool that travels with the cursor.
      if (fine) {
        const cx = eased.x * SCALE;
        const cy = eased.y * SCALE;
        const r = 170 * SCALE;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, "rgba(94,234,212,0.09)");
        g.addColorStop(1, "rgba(94,234,212,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    /* What the cursor is over decides its hover state. */
    function retarget(el: Element | null) {
      if (!light) return;
      const interactive = el?.closest("a, button, [role='button'], input, textarea, summary");
      const accent = el?.closest("[data-light='accent']");
      light.dataset.over = accent ? "accent" : interactive ? "link" : "";
    }
    function onMove(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      /* The crosshair sits exactly on the pointer, with no easing: a cursor
         that trails behind makes small targets miss. Only the glow lags. */
      /* `translate`, not `transform`: the hover growth uses `scale`, and the
         browser applies `scale` before `transform`, so a position in
         `transform` would be scaled too and the cross would jump away. */
      if (light) light.style.translate = `${e.clientX}px ${e.clientY}px`;
      retarget(e.target as Element | null);
      if (light) light.style.opacity = "1";
    }
    /* Scrolling moves the page under a still cursor, so re-check what is
       under it; otherwise the hover state sticks to whatever was there
       when the mouse last moved. */
    let scrollQueued = false;
    function onScroll() {
      if (!fine || scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        retarget(document.elementFromPoint(pointer.x, pointer.y));
      });
    }
    function onLeave() {
      if (light) light.style.opacity = "0";
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", size);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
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
