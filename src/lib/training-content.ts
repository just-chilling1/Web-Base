import type { LucideIcon } from "lucide-react";
import { Rocket } from "lucide-react";
import { trainingContent } from "@/config/training.config";
import {
  trainingCta,
  trainingProTips,
  trainingQuickStartChecklist,
  trainingWorkflowSteps,
} from "@/config/training-content.config";
import { isFeatureEnabled, type FeatureId } from "@/config/features.config";
import { faqSections } from "@/config/faq.config";
import { toEmbedUrl } from "@/lib/video-embed";
import { academyCompletionKey } from "@/features/training/lib/training-completions";

export type AcademyMindsetVideo = {
  id: string;
  title: string;
  thumbnailSrc: string | null;
  completionKey: string;
};

export type AcademyVideo = {
  id: string;
  title: string;
  description: string;
  duration?: string;
  badge?: string;
  thumbnailSrc: string | null;
  /** Stable key for user_training_completions.video_id */
  completionKey: string;
  /** Companion mindset lesson shown under the walkthrough on Academy cards */
  mindset?: AcademyMindsetVideo | null;
};

function withThumbnailAndKey<
  T extends {
    id: string;
    title: string;
    description: string;
    duration?: string;
    badge?: string;
    mindsetId?: string;
  },
>(video: T, kind: "platform" | "premium", index: number): AcademyVideo {
  const { mindsetId } = video;
  const mindsetTrimmed = mindsetId?.trim() ?? "";

  return {
    id: video.id,
    title: video.title,
    description: video.description,
    duration: video.duration,
    badge: video.badge,
    thumbnailSrc: null,
    completionKey: academyCompletionKey(kind, video),
    mindset: mindsetTrimmed
      ? {
          id: mindsetTrimmed,
          title: `${video.title} Mindset`,
          thumbnailSrc: null,
          completionKey: academyCompletionKey(kind, video, "mindset"),
        }
      : null,
  };
}

export function getPlatformTutorialVideos(): AcademyVideo[] {
  return trainingContent.videos.map((video, index) =>
    withThumbnailAndKey(video, "platform", index)
  );
}

export function getPremiumTutorialVideos(): AcademyVideo[] {
  return [];
}

/** Premium feature page training block — reads Vimeo id from trainingPremiumVideos. */
export function getPremiumTrainingVideoByFeature(_feature: FeatureId): null {
  return null;
}

export function getTrainingStartCta(): {
  href: string;
  label: string;
  icon: LucideIcon;
} {
  if (isFeatureEnabled("asset-activator")) {
    return {
      href: trainingCta.href,
      label: trainingCta.buttonLabel,
      icon: Rocket,
    };
  }
  if (isFeatureEnabled("blog-builder")) {
    return {
      href: "/sales-offer-generator",
      label: "Get Started with Sales Offer Generator",
      icon: Rocket,
    };
  }
  return {
    href: trainingCta.href,
    label: trainingCta.buttonLabel,
    icon: Rocket,
  };
}

export function getAcademyOverview(): {
  platformCount: number;
  premiumCount: number;
  faqCount: number;
} {
  return {
    platformCount: trainingContent.videos.length,
    premiumCount: 0,
    faqCount: faqSections.reduce((total, section) => total + section.items.length, 0),
  };
}

export { trainingCta, trainingProTips, trainingQuickStartChecklist, trainingWorkflowSteps };

export function vimeoPlayerUrl(id: string): string {
  return toEmbedUrl(id, false);
}
