import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Globe2,
  MessageSquareText,
  Video,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const artifacts = [
  {
    label: "Roadmap",
    note: "Ordered steps",
    chipClassName: "border-artifact-roadmap/30 bg-artifact-roadmap/10",
    dotClassName: "bg-artifact-roadmap",
  },
  {
    label: "Mind map",
    note: "Connected ideas",
    chipClassName: "border-artifact-mindmap/30 bg-artifact-mindmap/10",
    dotClassName: "bg-artifact-mindmap",
  },
  {
    label: "Audio overview",
    note: "Up to 5 minutes",
    chipClassName: "border-artifact-podcast/30 bg-artifact-podcast/10",
    dotClassName: "bg-artifact-podcast",
  },
  {
    label: "Quiz",
    note: "Check recall",
    chipClassName: "border-artifact-quiz/30 bg-artifact-quiz/10",
    dotClassName: "bg-artifact-quiz",
  },
  {
    label: "Flashcards",
    note: "Tap to flip",
    chipClassName: "border-artifact-flashcards/30 bg-artifact-flashcards/10",
    dotClassName: "bg-artifact-flashcards",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.2em] text-brand-cyan uppercase">
            Features
          </p>
          <h2
            id="features-heading"
            className="mt-3 font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            Grounded answers, organised sources, a study studio.
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            A focused workspace that keeps every answer connected to the
            material it came from.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-6">
          <Card className="landing-card gap-0 rounded-2xl p-5 sm:p-6 lg:col-span-3">
            <div className="flex size-10 items-center justify-center rounded-xl border border-brand-cyan/25 bg-brand-cyan/10 text-brand-cyan">
              <MessageSquareText className="size-5" />
            </div>
            <h3 className="mt-5 font-heading text-2xl font-medium tracking-tight text-foreground">
              Cited answers
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Every response points back to the page or site it came from, so
              you can check the claim before you use it.
            </p>

            <div className="mt-6 rounded-xl border border-border bg-background/50 p-4">
              <p className="text-xs leading-6 text-foreground sm:text-sm">
                The beta moves to September and onboarding becomes the primary
                success metric.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href="#how-it-works"
                  aria-label="See how sources are added and cited"
                  className="inline-flex items-center gap-1 rounded-full border border-brand-cyan/25 bg-brand-cyan/10 px-2.5 py-1 text-[11px] font-medium text-brand-blue outline-none transition-colors hover:bg-brand-cyan/20 focus-visible:ring-2 focus-visible:ring-ring/60"
                >
                  <FileText className="size-3" />
                  report.pdf · p.12
                  <ArrowUpRight className="size-3" />
                </Link>
                <Link
                  href="#how-it-works"
                  aria-label="See how web sources are cited"
                  className="inline-flex items-center gap-1 rounded-full border border-brand-blue/20 bg-brand-blue/10 px-2.5 py-1 text-[11px] font-medium text-brand-blue outline-none transition-colors hover:bg-brand-blue/20 focus-visible:ring-2 focus-visible:ring-ring/60"
                >
                  <Globe2 className="size-3" />
                  arxiv.org
                </Link>
              </div>
            </div>
          </Card>

          <Card className="landing-card gap-0 rounded-2xl p-5 sm:p-6 lg:col-span-3">
            <div className="flex size-10 items-center justify-center rounded-xl border border-brand-blue/25 bg-brand-blue/10 text-brand-blue">
              <BookOpen className="size-5" />
            </div>
            <h3 className="mt-5 font-heading text-2xl font-medium tracking-tight text-foreground">
              Sources organised
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Keep PDFs, web pages and YouTube videos together in one workspace
              with a clear view of what is ready.
            </p>

            <div className="mt-6 space-y-2">
              {[
                {
                  icon: FileText,
                  label: "report.pdf",
                  meta: "PDF · 18 pages",
                  status: "Ready",
                },
                {
                  icon: Globe2,
                  label: "research notes",
                  meta: "Website · synced",
                  status: "Indexed",
                },
                {
                  icon: Video,
                  label: "launch review",
                  meta: "YouTube · 12:04",
                  status: "Added",
                },
              ].map((source) => {
                const Icon = source.icon;
                return (
                  <div
                    key={source.label}
                    className="flex items-center gap-3 rounded-lg border border-border/70 bg-background/45 px-3 py-2.5"
                  >
                    <Icon className="size-4 shrink-0 text-brand-cyan" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-foreground">
                        {source.label}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {source.meta}
                      </p>
                    </div>
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <CheckCircle2 className="size-3 text-success" />
                      {source.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card
            id="studio"
            className="landing-card scroll-mt-24 gap-0 rounded-2xl p-5 sm:p-6 lg:col-span-6"
          >
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <div className="flex size-10 items-center justify-center rounded-xl border border-artifact-mindmap/25 bg-artifact-mindmap/10 text-artifact-mindmap">
                  <BookOpen className="size-5" />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-medium tracking-tight text-foreground">
                  Study Studio
                </h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  Turn the same sources into different ways to study, review
                  and share what you learned.
                </p>
              </div>

              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {artifacts.map((artifact) => (
                  <li
                    key={artifact.label}
                    className={`rounded-xl border px-3 py-3 ${artifact.chipClassName}`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={`size-1.5 rounded-full ${artifact.dotClassName}`}
                      />
                      <span className="block text-xs font-medium text-foreground">
                        {artifact.label}
                      </span>
                    </span>
                    <span className="mt-1 block text-[10px] text-muted-foreground">
                      {artifact.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
