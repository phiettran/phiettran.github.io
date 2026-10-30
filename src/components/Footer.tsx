import { profile } from "@/content/site";

export default function Footer() {
  return (
    <footer id="contact" className="px-5 pb-16 pt-8 sm:px-8 sm:pb-24">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[var(--radius-soft)]">
          <h2 className="text-[clamp(1.9rem,5vw,2.75rem)]">say hi</h2>


          <a
            href={`mailto:${profile.email}`}
            className="chrome mt-7 inline-block break-all rounded-full bg-accent px-7 py-3.5 text-panel shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
          >
            {profile.email}
          </a>

          <ul className="mt-8 flex flex-wrap justify-center gap-5">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="chrome text-sm text-dim underline decoration-hair decoration-2 underline-offset-4 transition-colors hover:text-accent"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="chrome mt-8 text-center text-sm text-dim">
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
