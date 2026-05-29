import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function ProcessSteps() {
  const steps = [
    { title: "Concept", copy: "Collaborate with program architects to map out program limits, cardholder fees, and visual assets." },
    { title: "Compliance Review", copy: "Review against regulatory standards, KYC/AML controls, and banking compliance requirements." },
    { title: "Bank / Processor Packaging", copy: "Draft bank approval packages, set up issuing bins, and coordinate with processor networks." },
    { title: "Program Setup", copy: "Configure database tables, set up ledger rails, and customize secure endpoints." },
    { title: "Card Activation", copy: "Verify identity dynamically, link external accounts, and activate virtual or physical cards." },
    { title: "Reporting", copy: "Monitor live transactions, view exception queues, and aggregate compliance summaries." },
    { title: "Customer / Cardholder", copy: "Delight cardholders with instant access, micro-transaction controls, and fast wallet transfers." }
  ];

  return (
    <section className="relative overflow-hidden bg-soft py-20 sm:py-24 text-[#190b35]">
      {/* Faint BEST Logo Watermark in Background - 6% Opacity */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none overflow-hidden animate-pulse duration-[8000ms]">
        <Image
          src="/brand/best-logo-mark.png"
          alt=""
          width={650}
          height={650}
          className="opacity-[0.06] transform scale-110 object-contain"
        />
      </div>

      <div className="container-px relative z-10 mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="eyebrow-violet">Workflow</p>
          <h2 className="mt-3 heading-section text-balance">A reliable ecosystem workflow for end-to-end card activation.</h2>
        </div>

        {/* Clean horizontal workflow cards on desktop, stack vertically on mobile */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-7 relative">
          {steps.map((step, index) => (
            <div 
              key={step.title} 
              className="relative group rounded-[1.5rem] border border-violet/14 bg-white/80 p-5 shadow-[0_12px_40px_rgba(124,58,237,0.04)] backdrop-blur-sm transition-all hover:border-violet/28 hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_48px_rgba(124,58,237,0.08)] flex flex-col justify-between"
            >
              <div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet text-xs font-black text-white shadow-soft">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-base font-black text-[#190b35] leading-snug group-hover:text-violet transition-colors">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#3d3157]/80">
                  {step.copy}
                </p>
              </div>

              {/* Arrow indicator between cards on desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-violet/40">
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
