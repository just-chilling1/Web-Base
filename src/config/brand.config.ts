const PRODUCT_NAME = "Web Base";

export const brand = {
  /** Software display name */
  productName: PRODUCT_NAME,
  storagePrefix: "nullping_cash",
  tagline: "Create. Publish. Grow.",
  authTagline: "Secure member access",
  signupTagline: "Create your account",
  logo: {
    type: "image" as "icon" | "image",
    icon: "W",
    src: "/logo.png",
    srcFallback: "/logo.png",
    iconSrc: "/logo-icon.png",
    iconSrcFallback: "/logo-icon.png",
    alt: "Web Base",
    wordmark: true,
  },
  colors: {
    primary: "#2563EB",
    secondary: "#60A5FA",
    promoAccent: "#2563EB",
    promoCta: "#2563EB",
    page: "#050810",
    sidebar: "#080D18",
    panel: "#0C1423",
    authPage: "#050810",
    textHeading: "#F1F5F9",
    textPrimary: "#E2E8F0",
    textMuted: "#94A3B8",
    panelGlass: "#0C1423",
    borderGlow: "rgba(37, 99, 235, 0.12)",
    borderTeal: "rgba(37, 99, 235, 0.28)",
    border: "rgba(241, 245, 249, 0.08)",
    encryptedGreen: "#34D399",
    vaultGold: "#2563EB",
  },
  fonts: {
    brand: "Space Grotesk",
    ui: "Plus Jakarta Sans",
  },
  get metadata() {
    return {
      title: `${PRODUCT_NAME} | Build and Publish`,
      description: `Create, publish, and grow with ${PRODUCT_NAME}.`,
    };
  },
} as const;

export type BrandConfig = typeof brand;
