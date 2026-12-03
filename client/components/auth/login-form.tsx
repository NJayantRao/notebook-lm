"use client";

import { useState } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { SiteLogo } from "@/components/layout/site-logo";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div className="notebook-theme flex h-dvh min-h-0 items-center justify-center bg-background p-4 sm:p-6">
      <div className="grid h-full max-h-[680px] w-full max-w-[1180px] overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_24px_80px_color-mix(in_oklch,var(--foreground)_14%,transparent)] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative hidden overflow-hidden bg-[#171718] text-white lg:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(251,146,60,0.24),transparent_24%),radial-gradient(circle_at_20%_82%,rgba(255,255,255,0.09),transparent_30%)]" />
          <div className="relative flex h-full flex-col px-10 py-8 xl:px-12">
            <SiteLogo
              href="/"
              className="text-white [&_span:first-child]:border-orange-300/20 [&_span:first-child]:bg-orange-500/20 [&_span:first-child]:shadow-none"
            />
            <div className="my-auto max-w-[480px]">
              <p className="mb-7 text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
                Personal AI knowledge space
              </p>
              <h1 className="text-[58px] font-semibold leading-[1.02] tracking-[-0.04em]">
                Understand
                <br />
                <span className="text-orange-400">everything.</span>
              </h1>
              <p className="mt-7 max-w-[420px] text-lg leading-7 text-white/60">
                Bring your documents, notes, websites and videos together.
                Ask grounded questions and discover insights across all of
                your knowledge.
              </p>
            </div>
            <span className="text-xs text-white/35">© 2026 NotebookLM</span>
          </div>
        </div>

        <div className="flex h-full flex-col bg-card px-6 py-7 text-card-foreground sm:px-10 lg:px-12">
          <div className="flex items-center justify-between lg:justify-end lg:gap-2">
            <SiteLogo
              href="/"
              className="text-foreground lg:hidden [&_span:first-child]:border-border [&_span:first-child]:bg-muted [&_span:first-child]:shadow-none"
            />
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="h-4 w-4 dark:hidden" />
            </button>
            <Link
              href="/"
              className="rounded-full border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              ← Home
            </Link>
          </div>

          <div className="mx-auto flex w-full max-w-[390px] flex-1 flex-col justify-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Welcome
            </p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em]">Sign in</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Continue with Google to open your personal knowledge workspace.
            </p>

            <div className="mt-8 space-y-4">
              <GoogleSignInButton
                onError={setError}
                className="h-12 rounded-xl border-border bg-card text-card-foreground shadow-[0_8px_24px_color-mix(in_oklch,var(--foreground)_6%,transparent)] hover:bg-muted"
              />
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-destructive/20 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                >
                  {error}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>© 2026 NotebookLM</span>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
              <Link href="/terms" className="hover:text-foreground">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
