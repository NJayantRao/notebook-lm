"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthSession } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

export function HeroCta({ className }: { className?: string }) {
  const { data: session, isPending } = useAuthSession();

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4",
        className
      )}
    >
      {isPending ? (
        <Skeleton
          aria-hidden="true"
          className="h-11 w-[248px] rounded-full sm:w-[264px]"
        />
      ) : session ? (
        <Button
          render={<Link href="/dashboard" />}
          className="btn-gradient-primary h-11 w-[248px] gap-2 rounded-full px-5 text-sm font-medium shadow-none sm:w-[264px]"
        >
          Open dashboard
          <ArrowRight className="size-4" />
        </Button>
      ) : (
        <Button
          render={<Link href="/login" />}
          className="btn-gradient-primary h-11 w-[248px] gap-2 rounded-full px-5 text-sm font-medium shadow-none sm:w-[264px]"
        >
          Get started with Google
          <ArrowRight className="size-4" />
        </Button>
      )}

      {!session ? (
        <a
          href="#how-it-works"
          className="inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          See how it works
        </a>
      ) : null}
    </div>
  );
}
