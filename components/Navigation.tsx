const navItems = [
  { href: "#intro", label: "Intro" },
  { href: "#home", label: "Home" },
  { href: "#feelings", label: "Feelings" },
  { href: "#traditions", label: "Traditions" },
  { href: "#memory-box", label: "Memory Box" },
  { href: "#footer", label: "Footer" },
];

export function Navigation() {
  return (
    <nav
      aria-label="Section navigation"
      className="fixed left-0 right-0 top-0 z-40 border-b border-cream/10 bg-burgundy/85 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <a
          href="#intro"
          className="font-display text-lg font-semibold text-cream"
          aria-label="Fragments of Memory intro"
        >
          Fragments of Memory
        </a>
        <div className="flex gap-3 overflow-x-auto text-sm text-beige">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded px-2 py-1 transition hover:bg-cream/10 hover:text-cream"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
