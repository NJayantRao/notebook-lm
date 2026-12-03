import { FileText, Globe2, Video } from "lucide-react";

const sources = [
  { label: "PDF", icon: FileText },
  { label: "Websites", icon: Globe2 },
  { label: "YouTube", icon: Video },
];

export function WorksWithRow() {
  return (
    <section
      aria-labelledby="works-with-heading"
      className="scroll-mt-24 px-4 py-10 sm:px-6 sm:py-12 lg:px-10"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-8">
        <h2
          id="works-with-heading"
          className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase"
        >
          Works with
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {sources.map((source) => {
            const Icon = source.icon;
            return (
              <li
                key={source.label}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <span className="flex size-7 items-center justify-center rounded-lg border border-border bg-surface/70 text-brand-cyan">
                  <Icon className="size-3.5" />
                </span>
                {source.label}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
