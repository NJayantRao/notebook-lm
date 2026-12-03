"use client";

import { FileUp, Globe, PlayCircle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DashboardHeader({
  userName,
  onNewWorkspace,
  onAddWebsite,
  onAddYouTube,
  onUploadPdf,
}: {
  userName?: string | null;
  onNewWorkspace: () => void;
  onAddWebsite: () => void;
  onAddYouTube: () => void;
  onUploadPdf: () => void;
}) {
  const firstName = userName?.trim()?.split(/\s+/)[0] || "there";
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1
            suppressHydrationWarning
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            {greeting}, {firstName}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">
            Your knowledge space is ready. What would you like to explore today?
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            variant="outline"
            onClick={onAddWebsite}
            className="h-10 rounded-xl px-4 text-sm font-medium"
          >
            <Globe className="mr-1.5 h-4 w-4" />
            Add Website
          </Button>
          <Button
            variant="outline"
            onClick={onAddYouTube}
            className="h-10 rounded-xl px-4 text-sm font-medium"
          >
            <PlayCircle className="mr-1.5 h-4 w-4" />
            Add YouTube
          </Button>
          <Button
            variant="outline"
            onClick={onUploadPdf}
            className="h-10 rounded-xl px-4 text-sm font-medium"
          >
            <FileUp className="mr-1.5 h-4 w-4" />
            Upload PDF
          </Button>
          <Button
            onClick={onNewWorkspace}
            className="btn-gradient-primary h-10 rounded-xl px-4 text-sm font-medium"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            New Workspace
          </Button>
        </div>
      </div>
  );
}
