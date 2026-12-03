import { HeroCta } from "@/components/landing/hero-cta";
import { ProductPreview } from "@/components/landing/product-preview";
import { Navbar } from "@/components/layout/navbar";

export function HeroSection() {
  return (
    <section className="px-2 pt-2 pb-10 sm:px-3 sm:pt-3 sm:pb-14 lg:px-5 lg:pt-5 lg:pb-16">
      <div className="landing-window relative rounded-[20px] sm:rounded-[26px]">
        <Navbar />

        <div className="px-3 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-balance font-heading text-[clamp(1.25rem,5.45vw,5.75rem)] leading-[0.98] font-medium tracking-[-0.045em] text-foreground sm:text-[clamp(2.25rem,5.8vw,5.75rem)] lg:text-[clamp(3.2rem,5.6vw,5.75rem)]">
              <span className="block">Ask your sources.</span>
              <span className="text-gradient-primary block">
                Get answers you can verify.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-pretty text-sm leading-6 text-muted-foreground sm:mt-7 sm:text-base sm:leading-7 lg:text-lg">
              Add PDFs, websites and YouTube videos. Chat with cited answers,
              then turn them into mind maps, podcasts, quizzes and flashcards.
            </p>

            <div className="mt-8 sm:mt-9">
              <HeroCta />
            </div>

            <p className="mt-3 text-xs text-muted-foreground sm:mt-4">
              Free to start. Sign in with Google.
            </p>
          </div>

          <ProductPreview className="mt-12 translate-y-4 sm:mt-16 sm:translate-y-6 lg:mt-20 lg:translate-y-8" />
        </div>
      </div>
    </section>
  );
}
