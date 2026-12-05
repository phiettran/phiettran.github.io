import { experience } from "@/content/site";
import SectionHead from "./SectionHead";

/**
 * Work history as a commit log: a rail with one node per role, newest at
 * the top. Each entry shows what the work was and why it mattered; the
 * technical detail sits behind a native <details> toggle so the section
 * stays scannable and needs no client JavaScript.
 */
export default function Experience() {
  return (
    <section id="experience" className="relative z-10 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHead
          index={1}
          title="experience"
          command="git log --author=phiet"
          note={`${experience.length} entries`}
        />

        <ol className="relative mt-10 space-y-6 border-l border-ash/40 pl-6 sm:pl-8">
          {experience.map((job, i) => (
            <li key={job.org} className="relative">
              {/* Node on the rail. The newest one is lit. */}
              <span
                aria-hidden="true"
                className={`absolute -left-[calc(1.5rem+4.5px)] top-6 h-2 w-2 rotate-45 border sm:-left-[calc(2rem+4.5px)] ${
                  i === 0
                    ? "border-accent bg-accent shadow-[0_0_10px_rgb(94_234_212/0.7)]"
                    : "border-ash bg-ground"
                }`}
              />

              <article className="frame p-5 shadow-soft sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl sm:text-2xl">{job.org}</h3>
                  <span className="chrome text-xs text-accent">{job.period}</span>
                </div>
                <p className="chrome mt-1 text-xs text-dim">
                  {job.role} <span className="text-ash">·</span> {job.location}
                </p>

                <div className={`mt-5 grid gap-6 ${job.stats?.length ? "lg:grid-cols-[1fr_13rem]" : ""}`}>
                  <div className="space-y-4">
                    <p className="max-w-[68ch] leading-relaxed text-chalk/85">{job.summary}</p>
                    <p className="max-w-[66ch] border-l-2 border-accent/50 pl-4 leading-relaxed text-chalk/75">
                      <span className="chrome mb-1 block text-[0.7rem] text-accent">
                        why it matters
                      </span>
                      {job.impact}
                    </p>
                  </div>

                  {job.stats && job.stats.length > 0 && (
                    <dl className="grid grid-cols-2 gap-3 self-start lg:grid-cols-1">
                      {job.stats.map((s) => (
                        <div key={s.label} className="flex flex-col-reverse rounded-[var(--radius-soft)] border border-hair bg-ground/60 px-4 py-3">
                          <dt className="chrome text-[0.68rem] text-dim">{s.label}</dt>
                          <dd className="chrome text-lg text-chalk">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>

                <details className="group mt-5">
                  <summary className="chrome inline-flex cursor-pointer list-none items-center gap-2 text-xs text-dim transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                    <span className="text-accent transition-transform group-open:rotate-90">▸</span>
                    under the hood
                  </summary>
                  <ul className="mt-3 space-y-2 border-t border-hair pt-4">
                    {job.details.map((d) => (
                      <li key={d} className="flex gap-3 text-[0.95rem] leading-relaxed text-chalk/75">
                        <span className="chrome text-accent/70" aria-hidden="true">›</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {job.stack.map((t) => (
                      <li
                        key={t}
                        className="chrome rounded-[3px] border border-hair bg-veil px-2 py-0.5 text-[0.68rem] text-dim"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  {job.links && job.links.length > 0 && (
                    <ul className="flex flex-wrap gap-4">
                      {job.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="chrome group/link inline-flex items-center gap-1 text-xs text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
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
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
