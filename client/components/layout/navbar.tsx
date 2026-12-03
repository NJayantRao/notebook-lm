"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun } from "lucide-react";

import { AuthNavActions } from "@/components/landing/auth-nav-actions";
import { SiteLogo } from "@/components/layout/site-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Studio", href: "#studio" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  return (
    <header
      role="banner"
      className="border-b border-border/70 px-2 py-2 sm:px-4"
    >
      <div className="relative flex h-12 items-center justify-between gap-2">
        <span className="flex min-w-0 items-center">
          <span className="sm:hidden">
            <SiteLogo compact />
          </span>
          <span className="hidden sm:block">
            <SiteLogo />
          </span>
        </span>

        <nav
          aria-label="Primary"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground outline-none transition-colors hover:bg-(--landing-hover) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <AuthNavActions />

          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="h-8 rounded-full px-2 text-muted-foreground hover:bg-(--landing-hover) hover:text-foreground sm:px-3"
          >
            <Sun className="hidden size-4 dark:block" />
            <Moon className="size-4 dark:hidden" />
            <span className="hidden text-xs sm:inline">
              {isDark ? "Light mode" : "Dark mode"}
            </span>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Open menu"
                  className="text-muted-foreground hover:bg-(--landing-hover) hover:text-foreground md:hidden"
                />
              }
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 max-w-[85vw]">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription>Jump to a section of the page.</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-3">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
