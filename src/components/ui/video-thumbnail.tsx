"use client";

import { Clock, Play } from "lucide-react";
import { clsx } from "clsx";

interface VideoThumbnailProps {
  videoId?: string;
  title: string;
  onPlay: () => void;
  caption?: string;
  className?: string;
  eager?: boolean;
  thumbnailSrc?: string | null;
}

export function VideoThumbnail({
  videoId = "",
  title,
  onPlay,
  caption,
  className,
}: VideoThumbnailProps) {
  const hasVideo = Boolean(videoId.trim());

  return (
    <button
      type="button"
      onClick={onPlay}
      disabled={!hasVideo}
      aria-label={hasVideo ? `Play ${title}` : `${title} — video coming soon`}
      className={clsx(
        "inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-border-dim/60 bg-surface/70 px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:border-[var(--np-line-pulse)] hover:bg-surface disabled:cursor-default disabled:opacity-65",
        className
      )}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-grad-pulse text-white">
        {hasVideo ? <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden /> : <Clock className="h-4 w-4" aria-hidden />}
      </span>
      <span>{caption ?? (hasVideo ? `Play ${title}` : "Video coming soon")}</span>
    </button>
  );
}
