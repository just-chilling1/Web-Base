/** Web Base Academy content — core platform tutorials and launch helpers. */
import { brand } from "./brand.config";
import { faqSections } from "./faq.config";

const productName = brand.productName;

export const trainingWorkflowSteps = [
  {
    step: 1,
    title: "Activate Asset",
    page: "/activate",
    description:
      "Paste a product URL or enter a product name. Web Base scrapes the offer and builds your money page.",
    tips: ["Add your affiliate link at activate time so CTAs are ready when you publish."],
    examples: [] as string[],
  },
  {
    step: 2,
    title: "Publish Money Page",
    page: "/activate",
    description:
      "Preview the page, choose a theme, tweak copy if needed, then publish your live shareable link.",
    tips: ["Publish before generating pins — traffic should land on a live money page."],
    examples: [] as string[],
  },
  {
    step: 3,
    title: "Traffic & Results",
    page: "/results",
    description:
      "Generate Pinterest pins aimed at your money page, post them, then check Results for real visits and clicks.",
    tips: ["Results only update after real traffic — give pins time to get impressions."],
    examples: [] as string[],
  },
] as const;

export const trainingFaqSections = faqSections;

export const trainingProTips = [
  {
    title: "Publish before you polish",
    text: "Your first money page does not need perfect copy. Activate, publish, and send traffic — refine themes and wording after you see Results.",
  },
  {
    title: "Pins need a live destination",
    text: "Always publish the money page first, then generate Pinterest pins so every pin points at a working URL.",
  },
  {
    title: "Use your affiliate link",
    text: "Add your affiliate URL on activate or in the money page editor so CTA buttons can credit you when someone buys.",
  },
] as const;

export const trainingQuickStartChecklist = [
  "Watch the three Start Here videos on your Dashboard",
  "Activate your first asset and publish the money page",
  "Generate Pinterest pins and post them to drive traffic",
  "Open Results to confirm real visits and affiliate clicks",
] as const;

/** No paid/premium walkthrough videos are included in this build. */
export const trainingPremiumVideos: ReadonlyArray<never> = [];

export const trainingContentReady = true;

export const trainingCta = {
  headline: `Ready to activate your first ${productName} asset?`,
  subcopy:
    "The Academy covers every step — Activate Asset is where you put it into action. Paste a product URL and let Web Base build your money page tonight.",
  buttonLabel: "Activate your first asset",
  href: "/activate",
} as const;
