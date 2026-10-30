"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/content/site";
import Wordmark from "./Wordmark";
import Divider from "./Divider";

/* Where the mark and the photo end up once the stage has played out. */
const GUTTER = 24;
const MARK_END_H = 30; // px cap-height of the docked mark
const PHOTO_END = 44; // px diameter of the avatar

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function Hero() {
  const stageRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLAnchorElement>(null);
  const photoRef = useRef<HTMLAnchorElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const mark = markRef.current;
    const photo = photoRef.current;
    const meta = metaRef.current;
    const rule = ruleRef.current;
    const band = bandRef.current;
    if (!stage || !mark || !photo || !meta || !rule) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let target = 0;
    let current = 0;
    let raf = 0;
    let markW = 0;
    let markH = 0;

    function measure() {
      if (!mark) return;
      // Measure untransformed, so the geometry below is stable.
      mark.style.transform = "none";
      const r = mark.getBoundingClientRect();
      markW = r.width;
      markH = r.height;
    }

    function apply(p: number) {
      if (!mark || !photo || !meta || !rule) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      /* The mark: centred and oversized, shrinking into the top-left.
         Only transform changes, so none of this triggers layout. */
      const endScale = markH ? MARK_END_H / markH : 0.12;
      const s = lerp(1, endScale, p);
      const x0 = (vw - markW) / 2;
      const y0 = vh * 0.15; // clear of the nav, not clipped by the top
      const x = lerp(x0, GUTTER, p);
      const y = lerp(y0, GUTTER * 0.7, p);
      mark.style.transform = `translate(${x}px, ${y}px) scale(${s})`;

      /* The red advances across the name as the mark shrinks, so the small
         header mark ends up almost entirely red. Reverses on the way up. */
      mark.style.setProperty("--mark-break", `${lerp(55, 10, p).toFixed(1)}%`);

      /* The photo: centre plate to a circular avatar, top-right. It starts
         a beat later so the two do not move in lockstep. */
      const pp = Math.max(0, (p - 0.12) / 0.88);
      const bigW = Math.min(vw * 0.42, 380);
      const ps = lerp(1, PHOTO_END / bigW, pp);
      const px0 = (vw - bigW) / 2;
      const py0 = vh * 0.4;
      const px = lerp(px0, vw - GUTTER - PHOTO_END, pp);
      const py = lerp(py0, GUTTER * 0.7, pp);
      photo.style.transform = `translate(${px}px, ${py}px) scale(${ps})`;
      photo.style.borderRadius = `${lerp(4, bigW / 2, pp)}px`;

      // Corner credits release outward as they stop being the headline.
      meta.style.opacity = String(Math.max(0, 1 - p * 2.1));
      meta.style.transform = `translateY(${p * 26}px)`;

      // The rule and band that fix the docked mark as a header.
      const dock = Math.max(0, (p - 0.55) / 0.45);
      rule.style.transform = `translateX(-50%) scaleX(${dock})`;
      rule.style.opacity = String(dock);
      if (band) band.style.opacity = String(dock * 0.96);
    }

    function frame() {
      current += (target - current) * (reduced ? 1 : 0.12);
      if (Math.abs(target - current) < 0.0005) current = target;
      apply(current);
      raf = requestAnimationFrame(frame);
    }

    function onScroll() {
      const travel = stage!.offsetHeight - window.innerHeight;
      target = travel > 0 ? Math.min(1, Math.max(0, window.scrollY / travel)) : 0;
    }

    function onResize() {
      measure();
      onScroll();
      apply(current);
    }

    measure();
    onScroll();
    current = target;
    apply(current);
    raf = requestAnimationFrame(frame);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      {/* The docked layer. Fixed, not sticky, so the mark and the avatar
          stay put for the whole page instead of ending with the stage. */}
      <div className="pointer-events-none fixed inset-0 z-50">
        <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
          <filter id="mark-grain" x="-6%" y="-20%" width="112%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9 0.65"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>

        <div
          ref={bandRef}
          className="absolute inset-x-0 top-0 h-[72px] bg-ground/85 backdrop-blur-sm"
          style={{ opacity: 0 }}
        />

        <a
          ref={markRef}
          href="#top"
          aria-label={`${profile.name} — back to top`}
          className="pointer-events-auto absolute left-0 top-0 origin-top-left will-change-transform"
        >
          <Wordmark text={profile.name} className="text-[17vw] sm:text-[16vw]" />
        </a>

        <a
          ref={photoRef}
          href="#contact"
          data-light="red"
          aria-label="contact"
          className="pointer-events-auto absolute left-0 top-0 w-[min(42vw,380px)] origin-top-left overflow-hidden will-change-transform"
        >
          <img
            src="/headshot.jpg"
            alt={profile.name}
            className="block aspect-square w-full object-cover contrast-[1.06] saturate-[1.05] brightness-[0.97]"
            style={{
              maskImage:
                "radial-gradient(130% 115% at 50% 42%, #000 52%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(130% 115% at 50% 42%, #000 52%, transparent 100%)",
            }}
          />
        </a>

        {/* Centred, and narrow enough that it never reaches the mark or
            the avatar — a full-width rule cut straight through both. */}
        <div
          ref={ruleRef}
          className="absolute left-1/2 top-[52px] hidden w-[min(640px,46vw)] origin-center text-ash sm:block"
          style={{ transform: "translateX(-50%) scaleX(0)", opacity: 0 }}
        >
          <Divider />
        </div>
      </div>

      {/* The stage only supplies the scroll travel now. */}
      <section ref={stageRef} id="top" className="relative h-[220vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <div ref={metaRef} className="absolute inset-0 z-20">
            <span className="chrome absolute bottom-6 left-6 rounded-full border border-hair px-3 py-1.5 text-[0.62rem] text-dim">
              {profile.role}
            </span>
            <div className="chrome absolute bottom-6 right-6 max-w-[42ch] text-right text-[0.62rem] leading-relaxed text-dim">
              {profile.blurb}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
