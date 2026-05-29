"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/data/site";
import { SURVEY_EMBED_URL } from "@/components/chat/BestChatbot";
import { HeroSweepBackground } from "@/components/best/HeroSweepBackground";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

export default function LetsConnectPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <section className="hero-surface relative overflow-hidden pb-16 text-[#190b35] sm:pb-20 lg:pb-24">
        <HeroSweepBackground gridOpacity={24} sweepOpacity={30} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(155,92,255,0.14),transparent_35%),radial-gradient(circle_at_82%_18%,rgba(34,242,255,0.18),transparent_38%),linear-gradient(105deg,#fcfaff_0%,#f5f0ff_45%,#e8dfff_100%)]" />

        <div className="container-px nav-clearance relative z-10 mx-auto max-w-5xl text-center">
          {/* Main Copy & Headers */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex rounded-full border border-violet/20 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-violet shadow-soft backdrop-blur">
              Let’s Connect
            </span>
            <h1 className="mt-6 heading-hero text-balance text-[#190b35]">
              Let’s Connect
            </h1>
            <p className="mt-4 text-xl font-bold tracking-tight text-violet/85">
              Discuss your payment ecosystem.
            </p>
            <p className="mx-auto mt-6 max-w-3xl text-body leading-relaxed text-[#3d3157]/[0.85]">
              Connect with BEST Financial Technologies to explore card programs, donation platforms, DubHub E-Wallet, complete point-of-sale systems, or compliance-focused payment infrastructure.
            </p>
          </motion.div>

          {/* Survey Embed Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-12 overflow-hidden rounded-[2.5rem] border border-violet/16 bg-white p-6 shadow-[0_28px_80px_rgba(124,58,237,0.14)] backdrop-blur-xl sm:p-10"
          >
            {SURVEY_EMBED_URL ? (
              <div className="relative overflow-hidden rounded-2xl border border-violet/14 bg-soft shadow-inner">
                <iframe
                  title="BEST payment ecosystem survey"
                  src={SURVEY_EMBED_URL}
                  className="min-h-[520px] w-full border-0"
                />
              </div>
            ) : (
              /* Beautiful Interactive Placeholder Survey Container */
              <div
                className="relative overflow-hidden rounded-2xl border border-dashed border-violet/28 bg-gradient-to-br from-violet/5 via-soft to-white px-6 py-16 text-center flex flex-col items-center justify-center min-h-[220px]"
                aria-label="Survey embed placeholder"
              >
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet/5 blur-3xl" />
                <p className="text-sm font-black text-[#190b35]/70">
                  Contact form will be added here.
                </p>
              </div>
            )}

            {/* Bottom Form Actions inside the Survey Card */}
            <div className="mt-8 border-t border-violet/10 pt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${site.contactEmail}`}
                className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}
              >
                Contact BEST
              </a>
              
              <button
                type="button"
                onClick={() => {
                  setShowForm((prev) => !prev);
                  if(!showForm) {
                    setTimeout(() => {
                      document.getElementById("fallback-form-scroll")?.scrollIntoView({ behavior: "smooth" });
                    }, 100);
                  }
                }}
                className={twMerge(
                  "focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-full border px-6 text-xs font-black uppercase tracking-wider transition duration-300",
                  showForm 
                    ? "border-violet/40 bg-violet/8 text-violet hover:bg-violet/12"
                    : "border-violet/18 bg-white text-violet shadow-soft hover:bg-violet/5 hover:border-violet/28"
                )}
              >
                Open Contact Form
                <ArrowDown className={twMerge("h-3.5 w-3.5 transition-transform duration-300", showForm ? "rotate-180" : "")} />
              </button>
            </div>
          </motion.div>

          <div id="fallback-form-scroll" className="scroll-mt-28" />

          {/* Smooth Collapsible Form Container */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 32 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden text-left"
              >
                <div className="rounded-[2.5rem] border border-violet/16 bg-white p-6 shadow-[0_28px_80px_rgba(124,58,237,0.1)] sm:p-10">
                  <div className="border-b border-violet/10 pb-4 mb-6">
                    <span className="rounded-full bg-violet/8 border border-violet/16 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-violet">
                      Direct Intake
                    </span>
                    <h3 className="mt-2.5 text-xl font-black text-[#190b35]">Send Us a Message</h3>
                  </div>
                  <ContactForm />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
