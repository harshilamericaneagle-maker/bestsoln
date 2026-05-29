import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Cpu,
  CreditCard,
  Landmark,
  LayoutDashboard,
  Network,
  ShieldCheck,
  Wallet
} from "lucide-react";

export type OurStoryMilestone = {
  year: string;
  badge: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  glow: string;
};

export const ourStoryTimelineHeadline = "A Payment Journey Shaped by Experience";

export const ourStoryTimelineSubtitle =
  "From robust core card operations to modern card, wallet, and donation systems — BEST's journey reflects a rich legacy of payment experience shaped for the future.";

export const ourStoryTimeline: OurStoryMilestone[] = [
  {
    year: "2013",
    badge: "Digital Shift",
    title: "Digital Payment Direction",
    description:
      "The business direction evolved toward modern payment systems, digital access, and more flexible financial technology models.",
    icon: Wallet,
    accent: "#818cf8",
    glow: "rgba(129, 140, 248, 0.4)"
  },
  {
    year: "2016",
    badge: "Infrastructure",
    title: "Compliance-Minded Infrastructure",
    description:
      "A stronger focus on risk awareness, control visibility, and compliance-driven payment program design shaped the next phase.",
    icon: ShieldCheck,
    accent: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.4)"
  },
  {
    year: "2021",
    badge: "Expansion",
    title: "Platform Expansion",
    description:
      "Wallets, donation platform concepts, and operational systems became part of a broader fintech infrastructure vision.",
    icon: LayoutDashboard,
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.36)"
  },
  {
    year: "2026",
    badge: "Ecosystem",
    title: "Advanced Payment Platform",
    description:
      "BEST Financial Technologies now brings card programs, digital wallets, and a custom donation platform into one scalable gateway.",
    icon: Network,
    accent: "#c084fc",
    glow: "rgba(192, 132, 252, 0.45)"
  }
];
