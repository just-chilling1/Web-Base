const VIMEO_ID_REGEX = /vimeo\.com\/(?:video\/)?(\d+)/;

function normalizeVimeoId(videoId: string): string | null {
  const trimmed = videoId.trim();
  if (!trimmed) return null;
  const match = trimmed.match(VIMEO_ID_REGEX);
  const id = match?.[1] ?? trimmed.replace(/\D/g, "");
  return id || null;
}

export function toEmbedUrl(videoUrl: string, autoplay = true): string {
  const id = normalizeVimeoId(videoUrl);
  if (!id) return videoUrl;
  const params = new URLSearchParams({
    badge: "0",
    byline: "0",
    portrait: "0",
    title: "0",
    autopause: "0",
    player_id: "0",
    app_id: "58479",
    dnt: "1",
    ...(autoplay ? { autoplay: "1" } : {}),
  });
  return `https://player.vimeo.com/video/${id}?${params.toString()}`;
}
