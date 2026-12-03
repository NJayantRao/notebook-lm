import {
  ArrowUp,
  FileText,
  Globe2,
  Play,
  Sparkles,
  Video,
} from "lucide-react";

import { cn } from "@/lib/utils";

const sources = [
  { icon: FileText, label: "report.pdf", meta: "PDF · 18 pages" },
  { icon: Globe2, label: "research notes", meta: "Website · synced" },
  { icon: Video, label: "launch review", meta: "YouTube · 12:04" },
];

function Waveform() {
  return (
    <div className="flex h-6 items-center gap-0.5">
      {[2, 4, 3, 5, 4, 6, 3, 5, 2, 4, 6, 3].map((height, index) => (
        <span
          key={index}
          className="w-0.5 rounded-full bg-artifact-podcast"
          style={{ height: `${height * 3}px` }}
        />
      ))}
    </div>
  );
}

export function ProductPreview({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto w-full max-w-5xl select-none",
        className
      )}
    >
      <div className="landing-window overflow-hidden rounded-[18px] sm:rounded-[24px]">
        <div className="flex items-center justify-between gap-3 border-b border-border/80 px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-muted-foreground/35" />
              <span className="size-2 rounded-full bg-muted-foreground/25" />
              <span className="size-2 rounded-full bg-muted-foreground/15" />
            </span>
            <span className="text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase sm:text-[11px]">
              Launch research
            </span>
          </div>
          <span className="hidden rounded-full border border-border bg-background/60 px-2.5 py-1 text-[10px] text-muted-foreground sm:inline">
            3 sources
          </span>
        </div>

        <div className="grid sm:grid-cols-[158px_1fr]">
          <aside className="hidden border-r border-border/70 p-3 sm:block">
            <p className="px-1 text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
              Sources
            </p>
            <div className="mt-3 space-y-1.5">
              {sources.map((source) => {
                const Icon = source.icon;
                return (
                  <div
                    key={source.label}
                    className="rounded-lg border border-border/70 bg-background/45 p-2"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="size-3.5 shrink-0 text-brand-cyan" />
                      <span className="truncate text-[11px] font-medium text-foreground">
                        {source.label}
                      </span>
                    </div>
                    <p className="mt-1 pl-5 text-[10px] text-muted-foreground">
                      {source.meta}
                    </p>
                  </div>
                );
              })}
            </div>
          </aside>

          <div className="space-y-4 p-3 sm:p-5">
            <div className="flex justify-end">
              <div className="max-w-[88%] rounded-2xl rounded-br-md bg-secondary px-3.5 py-2.5 text-xs leading-5 text-secondary-foreground sm:text-sm">
                What changed in the Q3 launch plan?
              </div>
            </div>

            <div className="flex gap-2.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan">
                <Sparkles className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                  Cited answer
                </p>
                <p className="mt-1.5 text-xs leading-6 text-foreground sm:text-sm">
                  The plan moves the beta to September and makes onboarding the
                  primary success metric. The timeline depends on finalised
                  pricing and legal review.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full border border-brand-cyan/25 bg-brand-cyan/10 px-2 py-1 text-[10px] font-medium text-brand-blue">
                    <FileText className="size-3" />
                    report.pdf · p.12
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-brand-blue/20 bg-brand-blue/10 px-2 py-1 text-[10px] font-medium text-brand-blue">
                    <Globe2 className="size-3" />
                    arxiv.org
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-background/65 p-2.5">
              <div className="flex items-center gap-2">
                <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
                  Ask a follow-up…
                </span>
                <span className="flex size-7 items-center justify-center rounded-full bg-brand-button text-brand-button-foreground">
                  <ArrowUp className="size-3.5" />
                </span>
              </div>
              <div className="mt-2 flex items-center gap-3 text-[10px] text-muted-foreground">
                <span>3 sources</span>
                <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
                <span>Answers include citations</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="landing-card landing-float absolute top-20 left-2 z-20 hidden w-44 rounded-2xl p-3 md:block lg:-left-4 lg:top-24">
        <div className="flex items-center justify-between text-[10px] font-medium text-muted-foreground">
          <span>Mind map</span>
          <span className="text-artifact-mindmap">●</span>
        </div>
        <svg
          viewBox="0 0 160 86"
          className="mt-2 h-20 w-full text-artifact-mindmap"
          fill="none"
        >
          <path
            d="M80 43H42M80 43H118M42 43V20M42 43V66M118 43V22M118 43V64"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <circle cx="80" cy="43" r="7" fill="currentColor" fillOpacity="0.9" />
          <circle
            cx="42"
            cy="20"
            r="4.5"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <circle
            cx="42"
            cy="66"
            r="4.5"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <circle
            cx="118"
            cy="22"
            r="4.5"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <circle
            cx="118"
            cy="64"
            r="4.5"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <path
            d="M42 20H20M42 66H18M118 22H140M118 64H142"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="landing-card landing-float-slow absolute bottom-5 left-3 z-20 hidden w-56 rounded-2xl p-3 md:block lg:-left-6 lg:bottom-8">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-artifact-podcast/15 text-artifact-podcast">
            <Play className="size-3.5 fill-current" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-medium text-foreground">
              Audio overview
            </p>
            <p className="text-[10px] text-muted-foreground">4:32</p>
          </div>
          <Waveform />
        </div>
      </div>

      <div className="landing-card landing-float absolute right-3 bottom-20 z-20 hidden w-44 rounded-2xl p-3 md:block lg:-right-5">
        <p className="text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
          Flashcard 3 / 12
        </p>
        <p className="mt-2 text-lg leading-snug font-medium text-foreground">
          What is the core claim?
        </p>
        <span className="mt-3 inline-flex rounded-full border border-artifact-flashcards/30 bg-artifact-flashcards/10 px-2.5 py-1 text-[10px] font-medium text-artifact-flashcards">
          Tap to flip
        </span>
      </div>
    </div>
  );
}
