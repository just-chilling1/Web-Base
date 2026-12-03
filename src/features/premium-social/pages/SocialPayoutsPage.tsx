"use client";

import { memo, useCallback, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Megaphone,
  Copy,
  Check,
  ChevronDown,
  ClipboardCopy,
  Clock3,
  Facebook,
  Gift,
  Loader2,
  MessagesSquare,
  ScrollText,
  Shuffle,
  Sparkles,
  Timer,
  Type,
} from "lucide-react";
import { clsx } from "clsx";
import { brand } from "@/config/brand.config";
import { PremiumWorkflowShell } from "@/components/premium/PremiumWorkflowShell";
import { PremiumControlCard } from "@/components/premium/PremiumControlCard";
import { PremiumErrorAlert } from "@/components/premium/PremiumErrorAlert";
import { PremiumStepsSection } from "@/components/premium/PremiumStepsSection";
import { getPremiumTrainingVideoByFeature } from "@/lib/training-content";
import { getPremiumFeatureThumbnail } from "@/lib/video-thumbnails";
import { PremiumBestPracticesSection } from "@/components/premium/PremiumBestPracticesSection";
import { LiveAssetPicker, type LiveAssetSummary } from "@/components/premium/LiveAssetPicker";
import { GenerationProgress, GENERATION_RESULTS_ID } from "@/components/ui/generation-progress";
import { formatThreadVersionDate } from "@/features/publish-kit/lib/thread-batches";
import { FACEBOOK_POST_ANGLES } from "@/features/publish-kit/lib/facebook-post-rules";

interface SavedPost {
  id: string;
  body: string;
  batchId?: string;
  createdAt?: string;
}

interface PostGeneration {
  batchId: string;
  createdAt: string;
  posts: SavedPost[];
}

interface PostCardProps {
  post: SavedPost;
  index: number;
  angleLabel: string;
  copiedId: string | null;
  onCopy: (post: SavedPost) => void;
}

const SITE_STORAGE_KEY = `${brand.storagePrefix}_instant_income_site`;

const URL_SPLIT = /(https?:\/\/[^\s]+)/g;

function estimateReadMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

function PostBodyPreview({ text }: { text: string }) {
  const parts = text.split(URL_SPLIT);

  return (
    <p className="whitespace-pre-wrap text-[15px] leading-[1.65] text-text-primary">
      {parts.map((part, i) =>
        /^https?:\/\//i.test(part) ? (
          <span key={`${part}-${i}`} className="font-medium text-pulse-700 underline decoration-pulse-700/40">
            {part}
          </span>
        ) : (
          <span key={`${part}-${i}`}>{part}</span>
        )
      )}
    </p>
  );
}

const FACEBOOK_BEST_PRACTICES = [
  {
    icon: ScrollText,
    title: "Read each group's rules first",
    desc: "Some groups ban outside links, some only allow them on promo days like \"Self-Promo Saturday\", and some require admin approval. One rule-breaking post can get you muted or banned — check the pinned rules before every post.",
  },
  {
    icon: Gift,
    title: "Lead with value (70/30 rule)",
    desc: "Spend your first 1–2 weeks in a group answering questions and sharing tips before dropping any link. Keep roughly 70% of your activity pure value and only 30% promotional — that's what keeps you welcome.",
  },
  {
    icon: MessagesSquare,
    title: "Put your link in the first comment",
    desc: "Posts with links in the body get their reach limited. Where the group allows it, keep the post itself helpful and drop your money-page link (with ?src=facebook) in the first comment instead.",
  },
  {
    icon: Shuffle,
    title: "Use a different variant per group",
    desc: "Identical text across groups is the clearest spam fingerprint on Facebook. That's exactly why you get 10 variants here — pick a different one for every group you post in.",
  },
  {
    icon: Timer,
    title: "Pace yourself",
    desc: "Space posts at least 1–2 minutes apart and stay under roughly 25–50 groups a day. Blasting the same money page into 30 groups in one minute reads as a bot and tanks your account.",
  },
  {
    icon: Clock3,
    title: "Post at peak times & disclose",
    desc: "Tuesday–Thursday mornings (8–10 AM) and lunch breaks (12–1 PM) tend to perform best — test your niche. And always add a short disclosure like \"I may earn a commission\" at the top of the post.",
  },
];

const PostCard = memo(function PostCard({ post, index, angleLabel, copiedId, onCopy }: PostCardProps) {
  const isCopied = copiedId === post.id;
  const charCount = post.body.length;
  const readMinutes = estimateReadMinutes(post.body);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-dim/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-[var(--np-line-pulse)] hover:shadow-[0_12px_40px_rgba(15,23,42,0.08)] [content-visibility:auto] [contain-intrinsic-size:auto_320px]">
      <div className="h-1 bg-gradient-to-r from-pulse-600 via-pulse-500 to-pulse-300" aria-hidden />

      <div className="flex items-start gap-3 border-b border-border-dim/60 px-4 py-3.5 sm:px-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1877F2]/10 text-[#1877F2] ring-1 ring-[#1877F2]/15">
          <Facebook size={18} strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-medium text-text-heading">Variant {index + 1}</p>
            <span className="rounded-full bg-pulse-100 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-pulse-700">
              {angleLabel}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-text-muted">Ready to paste into Facebook groups</p>
        </div>
      </div>

      <div className="flex-1 bg-gradient-to-b from-page/30 to-white px-4 py-4 sm:px-5 sm:py-5">
        <PostBodyPreview text={post.body} />
      </div>

      <div className="flex flex-col gap-3 border-t border-border-dim/60 bg-page/20 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Type size={13} strokeWidth={1.75} aria-hidden />
            {charCount.toLocaleString()} chars
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 size={13} strokeWidth={1.75} aria-hidden />
            ~{readMinutes} min read
          </span>
        </div>
        <button
          type="button"
          onClick={() => onCopy(post)}
          className={clsx(
            "inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.99]",
            isCopied
              ? "bg-success text-white shadow-sm"
              : "bg-grad-pulse text-text-on-accent shadow-pulse hover:brightness-110"
          )}
        >
          {isCopied ? <Check size={16} strokeWidth={2.25} aria-hidden /> : <Copy size={16} strokeWidth={2.25} aria-hidden />}
          {isCopied ? "Copied to clipboard" : "Copy post"}
        </button>
      </div>
    </article>
  );
});

function GenerationCard({
  generation,
  name,
  open,
  onToggle,
  copiedId,
  onCopy,
}: {
  generation: PostGeneration;
  name: string;
  open: boolean;
  onToggle: () => void;
  copiedId: string | null;
  onCopy: (post: SavedPost) => void;
}) {
  const [copiedAll, setCopiedAll] = useState(false);

  const copyAll = async () => {
    try {
      const text = generation.posts
        .map((post, i) => `Variant ${i + 1}\n${post.body}`)
        .join("\n\n---\n\n");
      await navigator.clipboard.writeText(text);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-border-dim/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)]">
      <div className="flex flex-wrap items-center gap-2 border-b border-border-dim/60 bg-page/30 px-3 py-2 sm:px-4">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-white/80"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pulse-100 text-pulse-700">
            <Megaphone size={16} strokeWidth={1.75} aria-hidden />
          </span>
          <ChevronDown
            size={16}
            className={clsx("shrink-0 text-text-muted transition-transform", open && "rotate-180")}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text-primary">{name}</p>
            <p className="text-xs text-text-muted">
              Generated {formatThreadVersionDate(generation.createdAt)} · {generation.posts.length}{" "}
              story-style post{generation.posts.length !== 1 ? "s" : ""}
            </p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => void copyAll()}
          className={clsx(
            "btn-subtle inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium",
            copiedAll && "border-[var(--np-line-pulse)] bg-pulse-100 text-pulse-700"
          )}
        >
          {copiedAll ? <Check size={13} /> : <ClipboardCopy size={13} />}
          {copiedAll ? "Copied!" : "Copy all"}
        </button>
      </div>

      {open ? (
        <div className="grid gap-4 p-4 sm:p-5 xl:grid-cols-2">
          {generation.posts.map((post, i) => (
            <PostCard
              key={post.id}
              post={post}
              index={i}
              angleLabel={FACEBOOK_POST_ANGLES[i]?.label ?? "Story post"}
              copiedId={copiedId}
              onCopy={onCopy}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default function SocialPayoutsPage() {
  const searchParams = useSearchParams();
  const preferredId = searchParams.get("siteId");

  const [selectedSiteId, setSelectedSiteId] = useState("");
  const [selectedAsset, setSelectedAsset] = useState<LiveAssetSummary | null>(null);
  const [postsBySite, setPostsBySite] = useState<Record<string, SavedPost[]>>({});
  const [openBatchId, setOpenBatchId] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const posts = useMemo(
    () => postsBySite[selectedSiteId] ?? [],
    [postsBySite, selectedSiteId]
  );

  const loadPosts = useCallback(async (siteId: string) => {
    if (!siteId) {
      return;
    }

    setLoadingPosts(true);
    try {
      const res = await fetch(`/api/premium/social-payouts?siteId=${encodeURIComponent(siteId)}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (res.ok) {
        const loaded = (data.posts ?? []) as SavedPost[];
        setPostsBySite((prev) => ({ ...prev, [siteId]: loaded }));
      } else {
        setError(typeof data.error === "string" ? data.error : "Failed to load posts");
      }
    } catch {
      setError("Failed to load posts");
    } finally {
      setLoadingPosts(false);
    }
  }, []);

  const handleAssetChange = useCallback(
    (assetId: string, asset: LiveAssetSummary | null) => {
      setSelectedSiteId(assetId);
      setSelectedAsset(asset);
      setOpenBatchId(null);
      setError("");
      if (assetId) {
        void loadPosts(assetId);
      }
    },
    [loadPosts]
  );

  const generations = useMemo<PostGeneration[]>(() => {
    const map = new Map<string, PostGeneration>();
    for (const post of posts) {
      const batchId = post.batchId ?? "legacy";
      let generation = map.get(batchId);
      if (!generation) {
        generation = { batchId, createdAt: post.createdAt ?? "", posts: [] };
        map.set(batchId, generation);
      }
      generation.posts.push(post);
    }
    return [...map.values()];
  }, [posts]);

  const hasExistingPosts = posts.length > 0;

  const handleGenerate = async () => {
    if (!selectedSiteId) {
      setError("Select a money page first.");
      return;
    }
    setGenerating(true);
    setError("");
    try {
      const res = await fetch("/api/premium/social-payouts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ siteId: selectedSiteId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      await loadPosts(selectedSiteId);
      if (typeof data.batchId === "string" && data.batchId) {
        setOpenBatchId(data.batchId);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = useCallback(async (post: SavedPost) => {
    try {
      await navigator.clipboard.writeText(post.body);
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <PremiumWorkflowShell
      title="Instant Income"
      subtitle="Bulk Facebook posts — pick a live money page, generate 10 longer story-style variants with different hooks, then copy and paste into groups."
      training={{
        ...(getPremiumTrainingVideoByFeature("premium-social") ?? {
          vimeoId: "",
          title: "Instant Income Training",
          description:
            "Watch how to turn one money page into 10+ scroll-stopping Facebook posts with different hooks and angles — then copy, paste, and post.",
          iframeTitle: "Instant Income training video",
          thumbnailSrc: getPremiumFeatureThumbnail("premium-social"),
        }),
        title: "Instant Income Training",
        description:
          "Watch how to turn one money page into 10+ scroll-stopping Facebook posts with different hooks and angles — then copy, paste, and post.",
        iframeTitle: "Instant Income training video",
      }}
      tip={
        <>
          Tip: Each generation is saved as its own post set. Visits from these posts show in Results with{" "}
          <span className="text-text-primary">?src=facebook</span>.
        </>
      }
    >
      <PremiumStepsSection
        steps={[
          {
            num: "1",
            title: "Select a money page",
            desc: "Pick any live money page — its tracking link gets baked into every post automatically.",
          },
          {
            num: "2",
            title: "Generate post variants",
            desc: "One click creates 10 longer Facebook posts — mini-stories with different hooks so you never sound repetitive.",
          },
          {
            num: "3",
            title: "Copy and post",
            desc: "Copy your favorites and paste them into Facebook groups and pages. Every generation is saved as its own set.",
          },
        ]}
      />

      <PremiumBestPracticesSection
        title="Facebook Posting Best Practices"
        subtitle="Follow these and your posts keep reaching people instead of getting flagged."
        items={FACEBOOK_BEST_PRACTICES}
      />

      <PremiumControlCard
        icon={Megaphone}
        title="Bulk post generator"
        description="One money page → ten longer, story-driven posts with your tracked link baked in."
      >
        <LiveAssetPicker
          value={selectedSiteId}
          preferredId={preferredId}
          storageKey={SITE_STORAGE_KEY}
          onChange={handleAssetChange}
          label="Live money page"
          disabled={generating}
        />

        {selectedAsset ? (
          <p className="text-xs text-text-muted">
            {selectedAsset.niche ? `Niche: ${selectedAsset.niche} · ` : ""}
            Published
            {posts.length > 0 ? ` · ${posts.length} saved posts` : ""}
          </p>
        ) : selectedSiteId ? null : (
          <p className="text-xs text-text-muted">
            Pick a live money page to see its saved post sets and generate new ones.
          </p>
        )}

        {error ? <PremiumErrorAlert message={error} /> : null}

        {selectedSiteId ? (
          <div className="space-y-2">
            <button
              type="button"
              disabled={generating || !selectedSiteId}
              onClick={() => void handleGenerate()}
              className="btn-primary inline-flex items-center gap-2 disabled:opacity-50"
            >
              {generating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
              {generating
                ? "Generating 10 story posts…"
                : hasExistingPosts
                  ? "Generate new posts"
                  : "Generate posts"}
            </button>
            {hasExistingPosts && !generating ? (
              <p className="text-xs text-text-muted">
                Each generation is saved as a new post set — your older sets stay below.
              </p>
            ) : null}
          </div>
        ) : null}
      </PremiumControlCard>

      <GenerationProgress
        active={generating}
        label="Writing 10 longer Facebook post variants with unique hooks..."
      />

      {selectedSiteId && (loadingPosts || generations.length > 0) ? (
        <section id={GENERATION_RESULTS_ID} className="scroll-mt-24 space-y-3">
          <h2 className="text-lg font-medium text-text-primary">
            {loadingPosts && generations.length === 0
              ? "Loading saved posts…"
              : `Saved post sets (${generations.length})`}
          </h2>

          {loadingPosts && generations.length === 0 ? (
            <div className="flex items-center gap-2 rounded-xl border border-divider bg-canvas px-4 py-6 text-sm text-text-muted">
              <Loader2 size={16} className="animate-spin" />
              Loading saved posts…
            </div>
          ) : (
            generations.map((generation, i) => (
              <GenerationCard
                key={generation.batchId}
                generation={generation}
                name={`Post set #${generations.length - i}`}
                open={openBatchId === generation.batchId}
                onToggle={() =>
                  setOpenBatchId((prev) =>
                    prev === generation.batchId ? null : generation.batchId
                  )
                }
                copiedId={copiedId}
                onCopy={handleCopy}
              />
            ))
          )}
        </section>
      ) : null}
    </PremiumWorkflowShell>
  );
}
