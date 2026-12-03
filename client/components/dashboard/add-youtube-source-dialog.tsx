"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, PlayCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/api";
import type { WorkspaceListItem } from "@/lib/types";
import { importYouTubeSource } from "@/services/source.service";

export function AddYouTubeSourceDialog({
  open,
  onOpenChange,
  workspaces,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workspaces: WorkspaceListItem[];
}) {
  const queryClient = useQueryClient();
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState("");
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const workspaceId =
    workspaces.find((workspace) => workspace.id === selectedWorkspaceId)?.id ??
    workspaces[0]?.id ??
    "";

  const mutation = useMutation({
    mutationFn: async () => {
      const trimmedTitle = title.trim();
      return importYouTubeSource(workspaceId, {
        url: url.trim(),
        ...(trimmedTitle ? { title: trimmedTitle } : {}),
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["recent-sources"] });
      await queryClient.invalidateQueries({ queryKey: ["sources"] });
      setUrl("");
      setTitle("");
      setError(null);
      onOpenChange(false);
    },
    onError: (cause) => setError(getErrorMessage(cause)),
  });

  const handleOpenChange = (next: boolean) => {
    if (mutation.isPending && !next) return;
    if (!next) {
      setUrl("");
      setTitle("");
      setError(null);
    }
    onOpenChange(next);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    if (!workspaceId) {
      setError("Create a workspace before adding a YouTube video.");
      return;
    }
    mutation.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="border-white/10 bg-[#1f1e1c] text-foreground sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg font-semibold">
            <PlayCircle className="h-4 w-4 text-[#fb923c]" />
            Add a YouTube video
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Get the video transcript and save it to a workspace.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {workspaces.length === 0 ? (
            <p className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-muted-foreground">
              Create a workspace before adding a YouTube video.
            </p>
          ) : (
            <>
              <div className="space-y-2">
                <Label htmlFor="youtube-workspace">Workspace</Label>
                <select
                  id="youtube-workspace"
                  value={workspaceId}
                  onChange={(event) =>
                    setSelectedWorkspaceId(event.target.value)
                  }
                  disabled={mutation.isPending}
                  className="h-10 w-full rounded-xl border border-white/10 bg-[#1f1e1c] px-3 text-sm text-foreground outline-none focus-visible:border-[#ea580c]/50 focus-visible:ring-3 focus-visible:ring-[#ea580c]/30 disabled:opacity-50"
                  required
                >
                  <option value="" disabled>
                    Choose a workspace
                  </option>
                  {workspaces.map((workspace) => (
                    <option key={workspace.id} value={workspace.id}>
                      {workspace.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="youtube-url">YouTube URL</Label>
                <Input
                  id="youtube-url"
                  type="url"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  disabled={mutation.isPending}
                  required
                  className="h-10 rounded-xl border-white/10 bg-white/[0.03]"
                />
                <p className="text-xs text-muted-foreground">
                  Works with videos that have English or Hindi captions.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="youtube-title">
                  Title{" "}
                  <span className="text-muted-foreground">(optional)</span>
                </Label>
                <Input
                  id="youtube-title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Use the video ID"
                  disabled={mutation.isPending}
                  className="h-10 rounded-xl border-white/10 bg-white/[0.03]"
                />
              </div>
            </>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-200"
            >
              {error}
            </div>
          )}

          <DialogFooter className="border-white/10 bg-white/[0.02]">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={mutation.isPending}
              className="border-white/10 bg-transparent hover:bg-white/[0.05]"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={mutation.isPending || workspaces.length === 0}
              className="btn-gradient-primary"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Getting transcript...
                </>
              ) : (
                "Get transcript"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}