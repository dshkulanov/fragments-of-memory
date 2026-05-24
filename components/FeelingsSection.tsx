import { SensationPanel } from "@/components/SensationPanel";
import { feelingsIntroText, sensationPanels } from "@/data/feelings";

export function FeelingsSection() {
  return (
    <section
      id="feelings"
      aria-labelledby="feelings-title"
      className="scroll-mt-20 bg-dusk text-cream"
    >
      <div className="relative isolate overflow-hidden border-t border-cream/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[linear-gradient(135deg,rgba(51,72,92,0.98),rgba(111,125,79,0.52)_42%,rgba(74,15,13,0.9)),radial-gradient(circle_at_18%_24%,rgba(245,230,208,0.22),transparent_30%),radial-gradient(circle_at_80%_72%,rgba(216,138,67,0.2),transparent_34%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.16)_54%,rgba(0,0,0,0.46)_100%)]"
        />
        <div className="mx-auto flex min-h-[62vh] max-w-6xl items-center px-6 py-28">
          <div className="max-w-4xl">
            <h1
              id="feelings-title"
              className="font-display text-4xl font-normal leading-tight md:text-6xl"
            >
              Feelings — Childhood Through Sensation
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-beige md:text-xl">
              {feelingsIntroText}
            </p>
          </div>
        </div>
      </div>

      <div>
        {sensationPanels.map((panel, index) => (
          <SensationPanel key={panel.id} panel={panel} index={index} />
        ))}
      </div>
    </section>
  );
}
