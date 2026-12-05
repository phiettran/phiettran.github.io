import { profile } from "@/content/site";

export default function Footer() {
  return (
    <footer id="contact" className="relative z-10 px-5 pb-16 pt-8 sm:px-8 sm:pb-24">
      <div className="mx-auto max-w-5xl">
        <div className="frame px-6 py-8 sm:px-10 sm:py-10">
          <p className="chrome text-xs text-dim">
            <span className="text-accent">~</span>
            <span className="text-ash"> $ </span>ping phiet
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,5vw,2.75rem)] leading-none">say hi</h2>

          <a
            href={`mailto:${profile.email}`}
            className="chrome mt-7 inline-flex items-center gap-2 break-all rounded-[var(--radius-soft)] border border-accent/50 bg-accent/10 px-5 py-3 text-sm text-accent transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-ground"
          >
            <span aria-hidden="true">→</span>
            {profile.email}
          </a>

          <ul className="mt-8 flex flex-wrap gap-5">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="chrome text-sm text-dim transition-colors hover:text-accent"
                >
                  <span className="text-ash">[</span>
                  {social.label}
                  <span className="text-ash">]</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="chrome mt-8 text-center text-xs text-ash">
          © {new Date().getFullYear()} {profile.name} · built with next.js
        </p>
      </div>
    </footer>
  );
}
