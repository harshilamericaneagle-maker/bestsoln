import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BestPageShell } from "@/components/best/PageShell";
import { ProductMockup } from "@/components/ui/ProductMockup";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";
import { ProcessSteps } from "@/components/sections/ProcessSteps";

type Feature = { title: string; copy: string };

type ProductDetailLayoutProps = {
  title: string;
  subtitle?: string;
  description: string;
  builtFor: string[];
  problem: string;
  solution: string;
  result: string;
  features: Feature[];
  variant: "cards" | "donations" | "wallet" | "reporting";
  imageSrc?: string;
  websiteUrl?: string;
};

export function ProductDetailLayout({
  title,
  subtitle,
  description,
  builtFor,
  problem,
  solution,
  result,
  features,
  variant,
  imageSrc,
  websiteUrl
}: ProductDetailLayoutProps) {
  return (
    <>
      {/* 1. Product Hero */}
      <BestPageShell eyebrow="Product" title={title} description={subtitle ?? ""} />

      {/* 2. Short Intro & 3. Built For section */}
      <section className="bg-soft py-16 text-[#190b35] sm:py-20 border-t border-violet/10">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div className="space-y-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-violet">About the Program</p>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Modern Payment Capability</h2>
              <p className="text-base leading-8 text-[#3d3157]/90 max-w-3xl">{description}</p>
            </div>
            
            <div className="rounded-[1.5rem] border border-violet/12 bg-white/70 p-8 shadow-[0_8px_30px_rgb(124,58,237,0.02)] backdrop-blur-sm">
              <p className="text-xs font-black uppercase tracking-wider text-violet mb-4">Built For</p>
              <div className="flex flex-wrap gap-2">
                {builtFor.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-violet/12 bg-white px-3.5 py-2 text-xs font-bold text-[#190b35] shadow-sm select-none"
                  >
                    {item}
                  </span>
                ))}
              </div>
              {websiteUrl && (
                <div className="mt-6 border-t border-violet/10 pt-5">
                  <a
                    href={`https://${websiteUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-black text-violet hover:underline"
                  >
                    {websiteUrl} <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Problem / Solution / Result */}
      <section className="py-16 sm:py-20 bg-white border-y border-violet/10 text-[#190b35]">
        <div className="container-px mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-violet">Program Dynamics</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Operations & Impact</h2>
          </div>
          
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {/* Problem */}
            <div className="rounded-[1.5rem] border border-violet/12 bg-white/60 p-8 shadow-sm">
              <span className="inline-flex rounded-full bg-red-100 border border-red-200 px-3.5 py-1 text-xs font-black uppercase text-red-700 tracking-wider">
                Problem
              </span>
              <p className="mt-6 text-sm leading-7 text-[#3d3157]/80">{problem}</p>
            </div>
            
            {/* Solution */}
            <div className="rounded-[1.5rem] border border-violet/16 bg-white p-8 shadow-md ring-1 ring-violet/5">
              <span className="inline-flex rounded-full bg-violet/10 border border-violet/20 px-3.5 py-1 text-xs font-black uppercase text-violet tracking-wider">
                Solution
              </span>
              <p className="mt-6 text-sm leading-7 text-[#3d3157]/90 font-medium">{solution}</p>
            </div>
            
            {/* Result */}
            <div className="rounded-[1.5rem] border border-violet/12 bg-white/60 p-8 shadow-sm">
              <span className="inline-flex rounded-full bg-emerald-100 border border-emerald-200 px-3.5 py-1 text-xs font-black uppercase text-emerald-700 tracking-wider">
                Result
              </span>
              <p className="mt-6 text-sm leading-7 text-[#3d3157]/80">{result}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Feature Cards */}
      <section className="py-16 sm:py-20 text-[#190b35] bg-soft">
        <div className="container-px mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-violet">Core Capabilities</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Core Features</h2>
          </div>
          
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="rounded-[1.5rem] border border-violet/12 bg-white p-8 shadow-sm hover:border-violet/24 transition hover:-translate-y-1 duration-300"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet/10 text-sm font-black text-violet">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl font-black">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#3d3157]/75">{feature.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Product Visual or Workflow */}
      <section className="py-16 sm:py-20 bg-white border-t border-violet/10">
        <div className="container-px mx-auto max-w-7xl">
          {variant === "cards" ? (
            <div className="space-y-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-violet">Ecosystem Process</p>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">End-to-End Workflow</h2>
              <div className="mt-6 -mx-5 sm:mx-0">
                <ProcessSteps />
              </div>
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-violet">Interface Preview</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Product Experience</h2>
                <p className="mt-4 text-sm leading-7 text-[#3d3157]/80">
                  Explore the digital workspace and automation frameworks designed around real operating requirements.
                </p>
              </div>
              <div className="w-full">
                <ProductMockup variant={variant} imageSrc={imageSrc} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. Let’s Connect CTA */}
      <section className="py-16 sm:py-20 bg-soft border-t border-violet/10 text-[#190b35] text-center">
        <div className="container-px mx-auto max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Ready to Customize Your Solution?</h2>
          <p className="mt-4 text-sm text-[#3d3157]/75 max-w-2xl mx-auto leading-relaxed">
            Consult with our payment architects to scope your custom card, donation, wallet, or POS reporting program today.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/lets-connect" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
              {site.contactLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
