import type { PromoLinksSettings } from "@/lib/promo-links";

export type CatalogGroup = "sidebar" | "popup" | "banner" | "other";

export interface CatalogItem {
  id: string;
  group: CatalogGroup;
  name: string;
  removable: boolean;
  enabled: boolean;
  title: string;
  subtitle: string;
  body: string;
  ctaLabel: string;
  href: string;
  note: string;
  vturbPlayerId: string;
  vturbScriptSrc: string;
  phoneDisplay: string;
  phoneTel: string;
}

export interface PromoCatalog {
  schemaVersion: 1;
  sidebarEnabled: boolean;
  addGroups: CatalogGroup[];
  items: CatalogItem[];
}

const GROUPS = new Set<CatalogGroup>(["sidebar", "popup", "banner", "other"]);

const FIXED_IDS = [
  "popup-welcome",
  "banner-training",
  "banner-video-withdraw",
  "banner-scale",
  "other-support-upsell",
] as const;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function blank(partial: Pick<CatalogItem, "id" | "group" | "name"> & Partial<CatalogItem>): CatalogItem {
  return {
    removable: false,
    enabled: true,
    title: "",
    subtitle: "",
    body: "",
    ctaLabel: "",
    href: "",
    note: "",
    vturbPlayerId: "",
    vturbScriptSrc: "",
    phoneDisplay: "",
    phoneTel: "",
    ...partial,
  };
}

export function promoSettingsToCatalog(settings: PromoLinksSettings): PromoCatalog {
  const hidden = new Set(settings.hiddenItems);
  const items: CatalogItem[] = settings.exclusiveOffers.map((offer, index) =>
    blank({
      id: `sidebar-${index + 1}`,
      group: "sidebar",
      name: `Sidebar link ${index + 1}`,
      removable: true,
      enabled: offer.enabled !== false,
      title: offer.title,
      subtitle: offer.subtitle ?? "",
      ctaLabel: offer.subtitle ?? "",
      href: offer.href,
    })
  );

  const popup = settings.welcomePopup;
  items.push(
    blank({
      id: "popup-welcome",
      group: "popup",
      name: "Welcome video popup",
      enabled: popup.enabled,
      title: popup.heading,
      body: popup.body,
      ctaLabel: popup.ctaLabel,
      href: popup.ctaUrl,
      note: popup.ctaNote,
      vturbPlayerId: popup.vturbPlayerId,
      vturbScriptSrc: popup.vturbScriptSrc,
    }),
    blank({
      id: "banner-training",
      group: "banner",
      name: "Training and earnings banner",
      enabled: !hidden.has("banner-training"),
      title: settings.externalTrainingTitle,
      body: settings.externalTrainingBody,
      ctaLabel: settings.externalTrainingCtaLabel,
      href: settings.externalTrainingUrl,
    }),
    blank({
      id: "banner-video-withdraw",
      group: "banner",
      name: "Video withdraw banner",
      enabled: !hidden.has("banner-video-withdraw"),
      ctaLabel: settings.videoWithdrawCtaLabel,
      href: settings.videoWithdrawUrl,
    }),
    blank({
      id: "banner-scale",
      group: "banner",
      name: "Scale training",
      enabled: !hidden.has("banner-scale"),
      title: settings.scaleTrainingTitle,
      ctaLabel: settings.scaleTrainingCtaLabel,
      href: settings.scaleTrainingUrl,
    }),
    blank({
      id: "other-support-upsell",
      group: "other",
      name: "Support upsell button",
      enabled: !hidden.has("other-support-upsell"),
      ctaLabel: settings.supportUpsellCtaLabel,
      href: settings.externalTrainingUrl,
      note: "Uses the training banner URL.",
    })
  );

  return {
    schemaVersion: 1,
    sidebarEnabled: settings.exclusiveOffersEnabled,
    addGroups: ["sidebar"],
    items,
  };
}

export function readCatalog(value: unknown): PromoCatalog {
  if (!value || typeof value !== "object") throw new Error("Invalid catalog.");
  const raw = value as Record<string, unknown>;
  if (!Array.isArray(raw.items)) throw new Error("Catalog items are missing.");

  const items = raw.items.map((entry, index) => {
    if (!entry || typeof entry !== "object") throw new Error(`Item ${index + 1} is invalid.`);
    const row = entry as Record<string, unknown>;
    const group = row.group;
    if (typeof group !== "string" || !GROUPS.has(group as CatalogGroup)) {
      throw new Error(`Item ${index + 1} has an invalid group.`);
    }
    const id = text(row.id);
    if (!id) throw new Error(`Item ${index + 1} is missing an id.`);
    return blank({
      id,
      group: group as CatalogGroup,
      name: text(row.name) || id,
      removable: row.removable === true,
      enabled: row.enabled !== false,
      title: text(row.title),
      subtitle: text(row.subtitle),
      body: text(row.body),
      ctaLabel: text(row.ctaLabel),
      href: text(row.href),
      note: text(row.note),
      vturbPlayerId: text(row.vturbPlayerId),
      vturbScriptSrc: text(row.vturbScriptSrc),
      phoneDisplay: text(row.phoneDisplay),
      phoneTel: text(row.phoneTel),
    });
  });

  const ids = new Set<string>();
  for (const item of items) {
    if (ids.has(item.id)) throw new Error(`Duplicate item id: ${item.id}`);
    ids.add(item.id);
  }

  return {
    schemaVersion: 1,
    sidebarEnabled: raw.sidebarEnabled !== false,
    addGroups: ["sidebar"],
    items,
  };
}

export function catalogToPromoSettings(catalog: PromoCatalog): PromoLinksSettings {
  const byId = new Map(catalog.items.map((item) => [item.id, item]));
  for (const id of FIXED_IDS) {
    if (!byId.has(id)) throw new Error(`Missing required item: ${id}`);
  }

  const unknown = catalog.items.filter(
    (item) => item.group !== "sidebar" && !FIXED_IDS.includes(item.id as (typeof FIXED_IDS)[number])
  );
  if (unknown.length > 0) {
    throw new Error("This app only allows adding or removing sidebar links. Edit the existing popups and banners.");
  }

  const popup = byId.get("popup-welcome")!;
  const training = byId.get("banner-training")!;
  const withdraw = byId.get("banner-video-withdraw")!;
  const scale = byId.get("banner-scale")!;
  const support = byId.get("other-support-upsell")!;
  const sidebar = catalog.items.filter((item) => item.group === "sidebar");
  const hiddenItems = FIXED_IDS.filter((id) => id !== "popup-welcome" && byId.get(id)?.enabled === false);

  return {
    exclusiveOffersEnabled: catalog.sidebarEnabled,
    exclusiveOffers: sidebar.map((item) => {
      const subtitle = item.subtitle || item.ctaLabel;
      return {
        title: item.title,
        href: item.href,
        subtitle: subtitle || undefined,
        enabled: item.enabled,
      };
    }),
    externalTrainingUrl: training.href,
    externalTrainingTitle: training.title,
    externalTrainingBody: training.body,
    externalTrainingCtaLabel: training.ctaLabel,
    supportUpsellCtaLabel: support.ctaLabel,
    videoWithdrawUrl: withdraw.href,
    videoWithdrawCtaLabel: withdraw.ctaLabel,
    scaleTrainingUrl: scale.href,
    scaleTrainingTitle: scale.title,
    scaleTrainingCtaLabel: scale.ctaLabel,
    welcomePopup: {
      enabled: popup.enabled,
      heading: popup.title,
      body: popup.body,
      ctaLabel: popup.ctaLabel,
      ctaUrl: popup.href,
      ctaNote: popup.note,
      vturbPlayerId: popup.vturbPlayerId,
      vturbScriptSrc: popup.vturbScriptSrc,
    },
    hiddenItems,
  };
}
