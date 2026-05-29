import type { Metadata } from "next";
import Image from "next/image";
import { BestPageShell } from "@/components/best/PageShell";

export const metadata: Metadata = {
  title: "Our Story | BEST Financial Technologies",
  description: "Learn about the experience, compliance leadership, and background behind BEST Financial Technologies."
};

export default function OurStoryPage() {
  const milestones = [
    {
      year: "2013",
      title: "The Perfect Processor (TPP)",
      subtitle: "Card Program Management at Scale",
      copy: "Specialized in card program manager operations and issuing processor integrations, establishing scalable payment rails."
    },
    {
      year: "2016",
      title: "Track-N-Pay",
      subtitle: "High-Volume Transaction Auditing",
      copy: "Built advanced transaction reconciliation and auditing engines designed for secure ledger verification."
    },
    {
      year: "2021",
      title: "DubHub E-Wallet",
      subtitle: "Minimalist E-Wallet Architectures",
      copy: "Developed customized virtual card and wallet capabilities to process consumer micro-transactions cleanly."
    },
    {
      year: "2026",
      title: "The BEST Fintech Platform",
      subtitle: "Unified Compliance-First Gateway",
      copy: "Consolidated years of operational payment experience, card issuing models, and compliance workflows into a single system."
    }
  ];

  return (
    <>
      <BestPageShell
        eyebrow="Who We Are"
        title="Our Story"
        description="Built from payment experience, practical operations, and a vision for modern financial technology."
      >
        <div className="container-px mx-auto max-w-4xl py-16 text-[#190b35]">
          {/* Main Story Narrative */}
          <div className="prose prose-violet max-w-none">
            <p className="text-lg leading-8 text-[#3d3157]/90 font-medium">
              BEST Financial Technologies was built around practical experience in payment programs, cash-to-digital workflows, card solutions, and financial technology operations. The company focuses on bringing flexible thinking, payment infrastructure, and compliance-minded execution together for organizations that need modern financial systems with real-world usability.
            </p>
          </div>

          <hr className="my-16 border-violet/12" />

          {/* Leadership Section */}
          <div id="leadership" className="scroll-mt-24 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-violet">Leadership</p>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Leadership Team</h2>
            </div>
            
            <div className="rounded-3xl border border-violet/12 bg-white/60 p-8 shadow-[0_8px_30px_rgb(124,58,237,0.03)] backdrop-blur-sm space-y-4">
              <div className="space-y-1">
                <h3 className="text-2xl font-black">Bob Frimet, CAMS</h3>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-violet">CEO & Founder</p>
              </div>
              <p className="text-sm leading-7 text-[#3d3157]/80">
                Bob Frimet, CAMS, is the CEO of BEST Financial Technologies. A certified compliance specialist (CAMS) since 2005, Bob leads programmatic and structural payment architectures, bringing compliance-first oversight to custom card programs, digital wallet designs, and financial transaction operations. His work centers on helping fintech platforms scale with robust operational controls and risk awareness.
              </p>
              <div className="pt-2">
                <span className="inline-flex rounded-full bg-violet/6 border border-violet/12 px-3.5 py-1 text-xs font-bold text-violet">
                  CAMS Certified since 2005
                </span>
              </div>
            </div>
          </div>

          <hr className="my-16 border-violet/12" />

          {/* Timeline Section */}
          <div id="timeline" className="scroll-mt-24 space-y-8 relative">
            {/* Faint BEST Logo Watermark behind timeline cards - 6% Opacity */}
            <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none overflow-hidden">
              <Image
                src="/brand/best-logo-mark.png"
                alt=""
                width={500}
                height={500}
                className="opacity-[0.06] object-contain"
              />
            </div>

            <div className="relative z-10 space-y-8">
              <div className="space-y-2">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-violet">Evolution</p>
                <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Timeline</h2>
              </div>

              <div className="relative border-l border-violet/14 ml-4 pl-8 space-y-12">
                {milestones.map((milestone) => (
                  <div key={milestone.year} className="relative">
                    {/* Timeline Dot */}
                    <span className="absolute -left-[41px] top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-white bg-violet shadow-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                    </span>
                    
                    <div className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                        <span className="text-xl font-black text-violet leading-none">{milestone.year}</span>
                        <h3 className="text-lg font-black tracking-tight text-[#190b35]">{milestone.title}</h3>
                      </div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#3d3157]/60">{milestone.subtitle}</p>
                      <p className="text-sm leading-6 text-[#3d3157]/80 max-w-2xl">{milestone.copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </BestPageShell>
    </>
  );
}
