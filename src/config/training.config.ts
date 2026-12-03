export const trainingRoutes = {
  videos: "/training",
  faq: "/training/faq",
} as const;

export const trainingContent = {
  pageTitle: "Academy",
  pageSubtitle:
    "Click-by-click walkthroughs for Web Base — start with the Dashboard intro videos, then work through the core tutorials below.",
  /** No external training promotions are displayed in Web Base. */
  externalTrainingUrl: "",
  /** Academy platform tutorials — core Web Base workflow */
  videos: [
    {
      id: "1226542489",
      mindsetId: "1226563306",
      title: "Activate Your First Asset",
      description:
        "Paste a product URL or name, optionally add your affiliate link, and let Web Base build a full money page ready to publish.",
      duration: "5+ min",
    },
    {
      id: "1226542490",
      mindsetId: "1226563304",
      title: "Publish Your Money Page",
      description:
        "Preview the review page, pick a color theme, edit copy if you want, then publish your live affiliate money page.",
      duration: "5+ min",
    },
    {
      id: "1226542491",
      mindsetId: "1226563305",
      title: "Pinterest Traffic & Results",
      description:
        "Generate Pinterest pin assets that send visitors to your money page, then track real visits and clicks in Results.",
      duration: "5+ min",
    },
  ],
} as const;
