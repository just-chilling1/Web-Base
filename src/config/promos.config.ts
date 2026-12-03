
export type PromoTemplate =
  | "horizontal-banner"
  | "footer-card"
  | "sidebar-card"
  | "modal"
  | "toast";

export type PromoPlacement =
  | "global-top"
  | "global-footer"
  | "sidebar"
  | "modal"
  | "toast-bl";

export interface PromoSlot {
  id: string;
  enabled: boolean;
  template: PromoTemplate;
  placement: PromoPlacement;
  content: {
    headline?: string;
    body?: string | string[];
    ctaLabel?: string;
    ctaUrl?: string;
    icon?: string;
    badge?: string;
    bullets?: string[];
    scarcity?: { current: number; total: number; label: string };
    subtitle?: string;
    title?: string;
    stats?: { icon: string; text: string; highlight?: string }[];
    sidebarSubtitle?: string;
    toastAmount?: string;
    toastMessage?: string;
  };
  behavior?: {
    delayMs?: number;
    sessionKey?: string;
    intervalMinMs?: number;
    intervalMaxMs?: number;
    pauseWhenSlotId?: string;
    priority?: number;
  };
}

export const promoSlots: PromoSlot[] = [];

export function getPromoSlot(id: string): PromoSlot | undefined {
  return promoSlots.find((s) => s.id === id && s.enabled);
}

export function getPromosByPlacement(placement: PromoPlacement): PromoSlot[] {
  return promoSlots.filter((s) => s.placement === placement && s.enabled);
}

/** True when modal or toast promos are enabled (skip PromoOrchestrator bundle otherwise). */
export function hasEnabledPromoOrchestrator(): boolean {
  return promoSlots.some(
    (s) => s.enabled && (s.placement === "modal" || s.placement === "toast-bl")
  );
}
