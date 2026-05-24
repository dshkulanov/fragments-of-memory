const sources = [
  { label: "Zotov Centre", href: "https://www.zotov.ru" },
  { label: "Freesound", href: "https://freesound.org" },
  { label: "React", href: "https://react.dev" },
  { label: "Framer Motion", href: "https://motion.dev" },
  // TODO: add real audio clip sources here once confirmed
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="scroll-mt-20 border-t border-cream/20 bg-burgundy text-cream"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* About */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/40">
              About
            </p>
            <p className="mt-3 text-sm leading-6 text-cream/70">
              Fragments of Memory is a digital storytelling project inspired by
              Krasnaya Moskva / Red Moscow and the sensory power of childhood
              memory.
            </p>
          </div>

          {/* Credits */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/40">
              Credits
            </p>
            <p className="mt-3 text-sm leading-6 text-cream/70">
              Built by Ekaterina Trubistina.
              <br />
              MMD901, AS2, 2026.
            </p>
          </div>

          {/* Sources */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/40">
              Sources
            </p>
            <ul className="mt-3 space-y-2">
              {sources.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cream/70 underline-offset-2 transition hover:text-cream hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <p className="mt-14 border-t border-cream/10 pt-8 text-center text-xs text-cream/40">
          © 2026 Ekaterina Trubistina. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
