"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthSession } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { ModeToggle } from "../ui/mode-toggle";

function initialsFromName(name?: string | null) {
  if (!name) return null;
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
  return initials || null;
}

export function AuthNavActions({ className }: { className?: string }) {
  const { data: session, isPending } = useAuthSession();
  const initials = initialsFromName(session?.user?.name);

  return (
    <div
      className={cn(
        "flex h-8 w-[136px] shrink-0 items-center justify-end gap-2 sm:h-9 sm:w-[176px]",
        className
      )}
    >
      {isPending ? (
        <>
          <span className="sr-only">Checking your session</span>
          <div aria-hidden="true" className="flex w-full items-center gap-2">
            <Skeleton className="h-full w-[56px] rounded-full sm:w-[72px]" />
            <Skeleton className="h-full w-[72px] rounded-full sm:w-[96px]" />
          </div>
        </>
      ) : session ? (
        <Button
          render={<Link href="/dashboard" />}
          aria-label="Open dashboard"
          title="Open dashboard"
          className={cn(
            "btn-gradient-primary h-full rounded-full text-[0.8rem] font-medium shadow-none sm:text-sm",
            "w-8 justify-center px-0 sm:w-full sm:gap-2 sm:px-3"
          )}
        >
          <LayoutDashboard className="size-4" />
          <span className="hidden sm:inline">Dashboard</span>
          {initials ? (
            <span
              aria-hidden="true"
              className="hidden size-6 items-center justify-center rounded-full border border-(--landing-button-border) bg-(--landing-button-avatar) text-[0.65rem] font-semibold sm:inline-flex"
            >
              {initials}
            </span>
          ) : null}
        </Button>
      ) : (
        <>
          <Button
            variant="ghost"
            size="lg"
            render={<Link href="/login" />}
            className="h-full w-[56px] rounded-full px-0 text-xs hover:bg-(--landing-hover) sm:w-[72px] sm:text-sm"
          >
            Log in
          </Button>
          <Button
            render={<Link href="/login" />}
            className="btn-gradient-primary h-full w-[72px] rounded-full px-0 text-xs shadow-none sm:w-[96px] sm:text-sm"
          >
            Get started
          </Button>
        </>
      )}
    </div>
  );
}
