type SectionShellProps = {
  id: string;
  title: string;
  tone: "primary" | "home" | "feelings" | "traditions" | "memory" | "footer";
};

const toneClasses: Record<SectionShellProps["tone"], string> = {
  primary: "bg-burgundy",
  home: "bg-burgundy-alt",
  feelings: "bg-grass",
  traditions: "bg-brown",
  memory: "bg-dusk",
  footer: "bg-burgundy",
};

export function SectionShell({ id, title, tone }: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`min-h-screen scroll-mt-20 ${toneClasses[tone]}`}
    >
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-24">
        <div
          aria-label={`${title} placeholder visual`}
          className="flex min-h-80 w-full items-center justify-center rounded border border-cream/20 bg-cream/10 px-6 text-center shadow-2xl shadow-black/20"
        >
          <h1
            id={`${id}-title`}
            className="font-display text-4xl font-normal text-cream md:text-6xl"
          >
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
