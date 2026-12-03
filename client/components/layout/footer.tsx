import Link from "next/link";

import { SiteLogo } from "@/components/layout/site-logo";

export async function Footer() {
  "use cache";

  const year = new Date().getUTCFullYear();

  return (
    <footer className="border-t border-border/70 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm space-y-3">
          <SiteLogo />
          <p className="text-sm leading-6 text-muted-foreground">
            A personal AI knowledge space for asking better questions of your
            own sources.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          <div className="space-y-3">
            <p className="text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
              Product
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="#how-it-works"
                className="text-muted-foreground underline-offset-4 outline-none transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                How it works
              </a>
              <a
                href="#features"
                className="text-muted-foreground underline-offset-4 outline-none transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                Features
              </a>
              <a
                href="#studio"
                className="text-muted-foreground underline-offset-4 outline-none transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                Studio
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
              Legal
            </p>
            <div className="flex flex-col gap-2">
              <Link
                href="/terms"
                className="text-muted-foreground underline-offset-4 outline-none transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="text-muted-foreground underline-offset-4 outline-none transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-border/60 pt-4">
        <p className="text-xs text-muted-foreground">
          © {year} NotebookLM. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
