import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function SiteLogo({
  href = "/",
  className,
  compact = false,
}: {
  href?: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 rounded-lg font-semibold tracking-tight text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
        className
      )}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-linear-to-br from-brand-blue/30 to-brand-cyan/20 shadow-[0_0_30px_var(--landing-glow-soft)]">
        <Sparkles className="h-4 w-4 text-brand-cyan" />
      </span>
      {!compact && <span className="text-sm sm:text-base">NotebookLM</span>}
    </Link>
  );
}
