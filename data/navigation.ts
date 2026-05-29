import {
  BarChart3,
  CreditCard,
  HeartHandshake,
  Sparkles,
  UserRoundCheck,
  WalletCards,
  Waypoints,
  ShieldCheck
} from "lucide-react";

export const navigation = {
  whoWeAre: [
    {
      title: "Our Story",
      href: "/who-we-are/our-story",
      description: "Experience, compliance leadership, and the BEST mission.",
      icon: Sparkles
    },
    {
      title: "Leadership Team",
      href: "/who-we-are/leadership-team",
      description: "Executive leadership and compliance-minded program guidance.",
      icon: UserRoundCheck
    },
    {
      title: "Timeline",
      href: "/who-we-are/our-story#timeline",
      description: "Explore the evolution of payment technology and the BEST road.",
      icon: Waypoints
    }
  ],
  products: [
    {
      title: "Custom Card Programs",
      href: "/products/custom-card-programs",
      description: "Configurable card ecosystems for loyalty, benefits, and branded financial experiences.",
      icon: CreditCard
    },
    {
      title: "Custom Donation Platform",
      href: "/products/custom-donation-platform",
      description: "Digital giving flows built for trust, conversion, and donor visibility.",
      icon: HeartHandshake
    },
    {
      title: "DubHub E-Wallet",
      href: "/products/dubhub-ewallet",
      description: "A minimalist wallet with power — virtual cards, transfers, and instant linking.",
      icon: WalletCards
    },
    {
      title: "Complete Point of Sale Systems",
      href: "/products/complete-point-of-sale-systems",
      description: "POS solutions for cannabis, retail, compliance workflows, and CTR reporting.",
      icon: BarChart3
    }
  ],
  contact: [{ title: "Let's Connect", href: "/lets-connect", description: "Discuss your payment ecosystem with BEST.", icon: Waypoints }]
};
