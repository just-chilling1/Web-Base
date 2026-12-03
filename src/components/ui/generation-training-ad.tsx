"use client";

export const GENERATION_TRAINING_AD_ID = "generation-training-ad";

interface UseGenerationTrainingAdOptions {
  showWhenComplete?: boolean;
}

export function useGenerationTrainingAd(
  _active: boolean,
  _options: UseGenerationTrainingAdOptions = {}
) {
  return {
    showBanner: false,
    bannerKey: 0,
    dismissBanner: () => undefined,
    resetBanner: () => undefined,
  };
}

interface GenerationTrainingAdProps {
  show: boolean;
  bannerKey: number;
  onDismiss: () => void;
  scrollIntoView?: boolean;
}

export function GenerationTrainingAd(_props: GenerationTrainingAdProps) {
  return null;
}
