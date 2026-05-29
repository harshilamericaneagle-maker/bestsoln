import type { ProductSceneVariant } from "@/types/product-scene";

export type ProductSection = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  scene: ProductSceneVariant;
};

export const productSections: ProductSection[] = [
  {
    id: "custom-cards",
    eyebrow: "Custom Card Programs",
    title: "Card Programs with Flexibility",
    description:
      "Launch branded prepaid and debit programs with configurable limits, card art, fulfillment workflows, and processor-ready APIs.",
    href: "/products/custom-card-programs",
    cta: "Explore Card Programs",
    scene: "cards"
  },
  {
    id: "donations",
    eyebrow: "Custom Donation Platform",
    title: "Donations with Impact.",
    description:
      "Support recurring gifts, campaign pages, and donor-friendly checkout with reporting that keeps finance and fundraising aligned.",
    href: "/products/custom-donation-platform",
    cta: "Explore Donation Platform",
    scene: "donations"
  },
  {
    id: "digital-wallets",
    eyebrow: "DubHub E-Wallet",
    title: "A minimalist wallet with power",
    description:
      "Create virtual cards on the fly, send and receive funds, and link accounts instantly for web or wallet platforms.",
    href: "/products/dubhub-ewallet",
    cta: "Explore DubHub E-Wallet",
    scene: "wallet"
  },
  {
    id: "pos-reporting",
    eyebrow: "Complete Point of Sale Systems",
    title: "Compliance-ready reporting and operational intelligence.",
    description:
      "POS solutions for cannabis, retail, compliance workflows, and CTR reporting.",
    href: "/products/complete-point-of-sale-systems",
    cta: "Explore POS Systems",
    scene: "pos"
  }
];
