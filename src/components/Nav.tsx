const links = [
  { label: "work", href: "#work" },
  { label: "about", href: "#about" },
  { label: "contact", href: "#contact" },
];

/** Kept quiet and centred, so it clears the mark on the left and the
 *  avatar on the right once the hero has played out. */
export default function Nav() {
  return (
    <nav className="fixed left-1/2 top-[22px] z-[55] -translate-x-1/2">
      <ul className="flex items-center gap-7">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="chrome text-[0.6rem] text-dim transition-colors hover:text-chalk"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
