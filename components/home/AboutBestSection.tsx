"use client";

import { SectionWave } from "@/components/best/SectionWave";
import { bandContentPad, bandContentWrap, bandLight, bandSectionBase, bandTopPad } from "@/components/best/section-band";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AnimatedSectionBg } from "@/components/ui/AnimatedSectionBg";


export function AboutBestSection() {
  return (
    <section id="about-best" className={`${bandSectionBase} ${bandLight} pb-20 ${bandTopPad}`}>
      <AnimatedSectionBg />
      <div className={`${bandContentWrap} ${bandContentPad}`}>
        <ScrollReveal className="max-w-3xl">
          <h2 className="heading-section text-balance">Meet the BEST Fintech</h2>
          <p className="mt-5 text-body sm:text-lg">
            BEST Financial Technologies brings payment experience, flexible program thinking, and modern fintech execution together to support custom card programs, donation platforms, e-wallets, complete point-of-sale systems, and compliance reporting.
          </p>
        </ScrollReveal>
      </div>
      <SectionWave tone="band-purple" />
    </section>
  );
}
