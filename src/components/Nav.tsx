const links = [
  { label: "experience", href: "#experience" },
  { label: "work", href: "#work" },
  { label: "about", href: "#about" },
  { label: "contact", href: "#contact" },
];

/** Kept quiet and centred, so it clears the mark on the left and the
 *  avatar on the right once the hero has played out. */
export default function Nav() {
  return (
    <nav className="fixed left-1/2 top-[20px] z-[55] hidden -translate-x-1/2 sm:block">
      <ul className="flex items-center gap-6">
        {links.map((link, i) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="chrome group text-[0.7rem] text-dim transition-colors hover:text-chalk"
            >
              <span className="text-accent/70 group-hover:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-ash">.</span>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
