"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { projects, type Project } from "@/content/site";
import SectionHead from "./SectionHead";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/* Subscribes to the OS motion setting without setting state in an effect,
   and reports false on the server so markup matches on hydration. */
function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(MOTION_QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(MOTION_QUERY).matches,
    () => false,
  );
}

const VIDEO_EXT = /\.(mp4|webm|mov)$/i;

/**
 * Project media can be a still or a clip. Videos autoplay silently and loop
 * so a card reads like an animated preview, but anyone who has asked for
 * reduced motion gets a paused player with controls instead.
 */
function Media({
  src,
  alt,
  fill = false,
  className = "",
}: {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (VIDEO_EXT.test(src)) {
    return (
      <video
        src={src}
        aria-label={alt}
        autoPlay={!reduced}
        loop={!reduced}
        muted
        playsInline
        controls={reduced}
        preload="metadata"
        className={fill ? `absolute inset-0 h-full w-full ${className}` : className}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, 50vw"
        className={className}
      />
    );
  }

  return (
    <Image src={src} alt={alt} width={800} height={600} className={className} />
  );
}

/** Card art for a project with no screenshot: a terminal panel that
 *  prints the project's headline numbers instead of a stock image. */
function TermCover({ project }: { project: Project }) {
  const lines = project.stats ?? [];
  return (
    <div className="absolute inset-0 overflow-hidden bg-ground p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-hair) 1px, transparent 1px), linear-gradient(to bottom, var(--color-hair) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(90% 80% at 70% 30%, #000 20%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(90% 80% at 70% 30%, #000 20%, transparent 100%)",
        }}
      />
      <div className="chrome relative space-y-1.5 text-[0.78rem] leading-relaxed">
        <p className="text-dim">
          <span className="text-accent">~</span>
          <span className="text-ash"> $ </span>./{project.slug} --summary
        </p>
        <p className="text-ash">{"// "}{project.blurb}</p>
        {lines.map((s) => (
          <p key={s.label} className="pt-2">
            <span className="block text-[clamp(1.25rem,3.2vw,1.75rem)] leading-tight text-accent">
              {s.value}
            </span>
            <span className="text-dim">{s.label}</span>
          </p>
        ))}
        {lines.length === 0 && (
          <p className="pt-2 text-chalk">
            {project.tags.slice(0, 4).join(" · ")}
          </p>
        )}
        <p className="pt-2 text-dim">
          <span className="caret" aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}

/** Window title bar used on cards and in the detail view. */
function TitleBar({ name, right }: { name: string; right: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-hair bg-veil/70 px-4 py-2.5">
      <span className="flex gap-1.5" aria-hidden="true">
        <i className="h-2 w-2 rounded-full bg-ash/60" />
        <i className="h-2 w-2 rounded-full bg-ash/40" />
        <i className="h-2 w-2 rounded-full bg-ash/25" />
      </span>
      <span className="chrome min-w-0 flex-1 truncate text-[0.7rem] text-dim">{name}</span>
      {right}
    </div>
  );
}

function Tags({ tags, small = false }: { tags: string[]; small?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className={`chrome rounded-[3px] border border-hair bg-veil px-2 py-0.5 text-dim ${
            small ? "text-[0.66rem]" : "text-[0.7rem]"
          }`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active, close]);

  return (
    <section id="work" className="relative z-10 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHead
          index={2}
          title="projects"
          command="ls ~/projects"
          note={`${projects.length} items`}
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => setActive(project)}
              aria-label={`${project.title} — open details`}
              aria-haspopup="dialog"
              className="frame group flex cursor-pointer flex-col overflow-hidden text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift focus:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
            >
              <TitleBar
                name={`~/projects/${project.slug}`}
                right={<span className="chrome text-[0.7rem] text-ash">{project.year}</span>}
              />

              <div className="relative aspect-[4/3] overflow-hidden border-b border-hair bg-veil/50">
                {project.cover ? (
                  <Media
                    src={project.cover}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover object-top opacity-90 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                ) : (
                  <TermCover project={project} />
                )}
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-2xl">{project.title}</h3>
                  <span className="chrome shrink-0 text-[0.7rem] text-dim">{project.role}</span>
                </div>

                <p className="mt-2 leading-relaxed text-chalk/75">{project.blurb}</p>

                {project.cover && project.stats && project.stats.length > 0 && (
                  <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {project.stats.slice(0, 2).map((s) => (
                      <div key={s.label} className="flex flex-col-reverse">
                        <dt className="chrome text-[0.66rem] text-dim">{s.label}</dt>
                        <dd className="chrome text-base text-accent">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-auto pt-5">
                  <Tags tags={project.tags} small />
                </div>

                <span className="chrome mt-4 text-xs text-ash transition-colors duration-300 group-hover:text-accent">
                  $ open {project.slug} →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Portalled to <body>: the section is its own stacking context, which
          would otherwise trap the dialog under the docked header. */}
      {active &&
        createPortal(
          <Detail project={active} onClose={close} closeRef={closeRef} />,
          document.body,
        )}
    </section>
  );
}

function Detail({
  project,
  onClose,
  closeRef,
}: {
  project: Project;
  onClose: () => void;
  closeRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const shots = project.shots ?? [];
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ground/75 p-3 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="frame animate-rise w-full max-w-3xl overflow-hidden shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 backdrop-blur-sm">
          <TitleBar
            name={`~/projects/${project.slug}/README.md`}
            right={
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="chrome rounded-[3px] px-2 py-0.5 text-xs text-dim transition-colors hover:bg-veil hover:text-accent focus:outline-none focus-visible:text-accent"
              >
                [esc] close
              </button>
            }
          />
        </div>

        <div className="p-6 sm:p-8">
          <p className="chrome text-xs text-accent">
            {project.role} · {project.year}
          </p>
          <h2 className="mt-2 text-[clamp(1.9rem,6vw,3rem)] leading-none">{project.title}</h2>

          <div className="mt-5">
            <Tags tags={project.tags} />
          </div>

          {project.stats && project.stats.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {project.stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse rounded-[var(--radius-soft)] border border-hair bg-ground/60 px-4 py-3"
                >
                  <dt className="chrome text-[0.68rem] text-dim">{s.label}</dt>
                  <dd className="chrome text-lg text-accent">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_auto]">
            <div className="space-y-6">
              <div>
                <p className="chrome text-[0.7rem] text-accent">## what it is</p>
                <p className="mt-2 leading-relaxed text-chalk/85">{project.summary}</p>
              </div>
              <div>
                <p className="chrome text-[0.7rem] text-accent">## why it matters</p>
                <p className="mt-2 leading-relaxed text-chalk/80">{project.impact}</p>
              </div>
              <div>
                <p className="chrome text-[0.7rem] text-accent">## under the hood</p>
                <ul className="mt-3 space-y-2.5">
                  {project.details.map((d) => (
                    <li key={d} className="flex gap-3 text-[0.95rem] leading-relaxed text-chalk/75">
                      <span className="chrome text-accent/70" aria-hidden="true">›</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {project.links && project.links.length > 0 && (
              <div className="sm:w-36 sm:shrink-0 sm:border-l sm:border-hair sm:pl-6">
                <p className="chrome text-[0.7rem] text-dim">links</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 sm:flex-col sm:gap-2">
                  {project.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="chrome group/link inline-flex items-center gap-1 text-sm text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        {link.label}
                        <span
                          aria-hidden="true"
                          className="transition-transform group-hover/link:translate-x-0.5"
                        >
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {shots.length > 0 && (
            <div className="mt-10 space-y-4">
              {shots.map((shot, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-[calc(var(--radius-soft)-0.1rem)] border border-hair"
                >
                  <Media
                    src={shot}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="block h-auto w-full"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
