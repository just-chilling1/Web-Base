import { brand } from "./brand.config";

export const dashboardContent = {
  eyebrow: "Home",
  get title() {
    return `Welcome to ${brand.productName}`;
  },
  subtitle: "Activate a product, publish your page, and share it to start building traffic.",
  startHereTitle: "Start Here",
  videos: [
    {
      id: "1226548008",
      title: "Watch This First",
      description: "An introduction to the core workflow and how to get started.",
      duration: "",
    },
    {
      id: "1226548251",
      title: "How The Money Flows",
      description: "A clear overview of how your pages, traffic, and results fit together.",
      duration: "",
    },
    {
      id: "1226542492",
      title: "Your 5-Minute Tour",
      description: "A quick tour of the main tools and where to find them.",
      duration: "",
    },
  ],
} as const;
