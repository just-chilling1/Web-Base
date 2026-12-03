import type { PromoSlot } from "@/config/promos.config";

interface PromoSlotRendererProps {
  slot: PromoSlot;
  onClose?: () => void;
}

/** Global and inline promotional placements are disabled in this Web Base build. */
export function PromoSlotRenderer(_props: PromoSlotRendererProps) {
  return null;
}
