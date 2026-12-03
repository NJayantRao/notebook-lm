import type { Metadata } from "next";

import { FeaturesSection } from "@/components/landing/features-section";
import { HeroCta } from "@/components/landing/hero-cta";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { WorksWithRow } from "@/components/landing/works-with-row";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "NotebookLM — Ask your sources, verify the answers",
  description:
    "Add PDFs, websites and YouTube videos. Chat with cited answers, then turn them into mind maps, podcasts, quizzes and flashcards.",
  openGraph: {
    title: "NotebookLM — Ask your sources, verify the answers",
    description:
      "Add PDFs, websites and YouTube videos. Chat with cited answers, then turn them into mind maps, podcasts, quizzes and flashcards.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="landing-scope min-h-dvh bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:outline-none focus:ring-2 focus:ring-ring/60"
      >
        Skip to content
      </a>

      <div className="mx-auto w-full max-w-[1560px] p-3 sm:p-5 lg:p-8">
        <div className="landing-frame relative overflow-hidden rounded-[22px] p-2 sm:rounded-[30px] sm:p-3 lg:p-5">
          <main id="main-content" tabIndex={-1} className="outline-none">
            <HeroSection />
            <WorksWithRow />
            <FeaturesSection />
            <HowItWorksSection />

            <section
              aria-labelledby="final-cta-heading"
              className="px-3 pt-4 pb-8 sm:px-6 sm:pb-12 lg:px-10"
            >
              <div className="landing-card mx-auto max-w-4xl rounded-[22px] px-5 py-10 text-center sm:rounded-[28px] sm:px-10 sm:py-14">
                <h2
                  id="final-cta-heading"
                  className="font-heading text-4xl font-medium tracking-tight text-foreground sm:text-5xl"
                >
                  Start with one document.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                  Add a source, ask your first question and follow the citations
                  wherever they lead.
                </p>
                <HeroCta className="mt-8" />
              </div>
            </section>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}
