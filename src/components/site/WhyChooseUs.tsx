import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Gauge, Layers3, Target, Wallet, LifeBuoy } from "lucide-react";
import { SectionHeader } from "./Section";
import { TiltCard } from "./three-d/TiltCard";
import { reveal3d } from "./three-d/reveal3d";

const reasons = [
  {
    icon: Sparkles,
    title: "One Team, Full Capability",
    desc: "Software, automation, design and digital growth under one roof.",
  },
  {
    icon: Target,
    title: "Outcome-Focused Solutions",
    desc: "Every feature is tied to an operational or business result, not technology for its own sake.",
  },
  {
    icon: Wallet,
    title: "Flexible Phased Delivery",
    desc: "Start with what matters most and grow in phases that suit startup and SME budgets.",
  },
  {
    icon: Layers3,
    title: "Modern, Scalable Engineering",
    desc: "Reusable architecture and current development practices that grow with your business.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Responsible Data",
    desc: "Quality, security, maintainability and careful data handling built into every project.",
  },
  {
    icon: Gauge,
    title: "Clear Checkpoints",
    desc: "Documented scope, acceptance checkpoints and change control, so there are no surprises.",
  },
  {
    icon: LifeBuoy,
    title: "Support After Launch",
    desc: "Maintenance plans, monitoring and continuous improvement once you're live.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Why Team CodeMe"
          title={
            <>
              A technology partner for <span className="text-gradient-brand">the long term</span>
            </>
          }
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <motion.div key={r.title} {...reveal3d((i % 3) * 0.07)} className="h-full">
              <TiltCard
                max={8}
                className="flex items-start gap-4 rounded-2xl border border-border bg-surface/50 p-5 backdrop-blur transition-colors hover:border-brand-green/40"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-green/20 to-brand-cyan/10 text-brand-green">
                  <r.icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
