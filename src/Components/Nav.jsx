const links = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label : "Contact", href: "#contact" },
];

function Nav() {
  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-4 left-1/2 z-20 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-1 rounded-2xl border border-line bg-surface/80 p-1.5 shadow-2xl backdrop-blur"
    >
      <a
        href="#top"
        aria-label="Back to top"
        className="rounded-xl bg-surface-2 px-3.5 py-2 font-display text-xl font-black"
      >
        S<span className="text-accent">.</span>
      </a>

      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:text-fg sm:px-4 sm:text-base"
        >
          {link.label}
        </a>
      ))}

      <a
        href="#contact"
        className="ml-1 hidden rounded-xl bg-accent px-4 py-2.5 font-semibold text-bg transition-colors hover:bg-fg sm:block"
      >
        Let&apos;s talk
      </a>
    </nav>
  );
}

export default Nav;