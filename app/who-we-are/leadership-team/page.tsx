import type { Metadata } from "next";
import { BestPageShell } from "@/components/best/PageShell";

export const metadata: Metadata = {
  title: "Leadership Team | BEST Financial Technologies",
  description: "Meet the executive, technology, and operations team at BEST Financial Technologies."
};

type Leader = {
  initials: string;
  name: string;
  role: string;
};

export default function LeadershipTeamPage() {
  const leaders: Leader[] = [
    {
      initials: "BF",
      name: "Bob F.",
      role: "Leadership / CAMS"
    },
    {
      initials: "SK",
      name: "Sarah K.",
      role: "Operations / Integration"
    },
    {
      initials: "DM",
      name: "David M.",
      role: "Technology / Architecture"
    },
    {
      initials: "ER",
      name: "Elena R.",
      role: "Program Management / Compliance"
    }
  ];

  return (
    <>
      <BestPageShell
        eyebrow="Who We Are"
        title="Leadership Team"
        description="A practical team focused on payments, operations, technology, and program execution."
      >
        <div className="container-px mx-auto max-w-5xl py-20 text-[#190b35]">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leaders.map((leader) => (
              <div
                key={leader.name}
                className="relative group rounded-[2rem] border border-violet/12 bg-white/60 p-8 shadow-[0_8px_30px_rgb(124,58,237,0.02)] backdrop-blur-sm transition-all duration-300 hover:border-violet/24 hover:bg-white hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(124,58,237,0.06)] flex flex-col items-center text-center"
              >
                {/* Premium Gradient Initials Avatar */}
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet to-brand-600 text-2xl font-black text-white shadow-soft transition-transform duration-300 group-hover:scale-105 select-none">
                  {leader.initials}
                </div>

                {/* Leader Info */}
                <h3 className="mt-6 text-xl font-black text-[#190b35] transition-colors duration-300 group-hover:text-violet">
                  {leader.name}
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#3d3157]/60 leading-5">
                  {leader.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </BestPageShell>
    </>
  );
}
