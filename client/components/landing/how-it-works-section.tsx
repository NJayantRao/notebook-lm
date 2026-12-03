import { FilePlus2, MessageSquareText, Sparkles } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Add sources",
    description:
      "Start with a PDF, a website or a YouTube video. Add more whenever the question needs it.",
    icon: FilePlus2,
  },
  {
    step: "02",
    title: "Ask questions",
    description:
      "Chat with your material and get answers that point back to the exact passage.",
    icon: MessageSquareText,
  },
  {
    step: "03",
    title: "Study with artifacts",
    description:
      "Turn the conversation into a roadmap, mind map, audio overview, quiz or flashcards.",
    icon: Sparkles,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.2em] text-brand-cyan uppercase">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            From one source to something you can study.
          </h2>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="relative rounded-2xl border border-border bg-surface/60 p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-8 items-center rounded-full border border-brand-cyan/25 bg-brand-cyan/10 px-3 text-[11px] font-medium tracking-[0.14em] text-brand-cyan">
                    {item.step}
                  </span>
                  <Icon className="size-4 text-muted-foreground" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
