import { Building2, Gamepad2, HeartHandshake, ShieldCheck, Store, WalletCards } from "lucide-react";

export const industries = [
  {
    slug: "fintechs",
    title: "Fintech companies",
    description: "Launch customizable payment products, digital wallet setups, and fast-moving card program models.",
    icon: WalletCards
  },
  {
    slug: "program-managers",
    title: "Program managers",
    description: "Optimize card program issuing, back-office ledger routing, and partner-bank networks.",
    icon: Building2
  },
  {
    slug: "nonprofits",
    title: "Nonprofits and faith-based organizations",
    description: "Secure campaign donation platforms, recurring giving pages, and mobile donor interfaces.",
    icon: HeartHandshake
  },
  {
    slug: "gaming-operators",
    title: "Gaming and wallet operators",
    description: "Deploy fast DubHub virtual wallet layers, virtual card creation, and account links.",
    icon: Gamepad2
  },
  {
    slug: "retail-operators",
    title: "Cannabis and retail operators",
    description: "Connect high-volume checkout counters, cash reconciliation feeds, and retail POS software.",
    icon: Store
  },
  {
    slug: "c-stores",
    title: "C-stores and compliance-driven businesses",
    description: "Automate CTR filing dashboard, BSA tracking, and in-store operations compliance.",
    icon: ShieldCheck
  }
];
