import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./Section";
import { TiltCard } from "./three-d/TiltCard";
import { reveal3d } from "./three-d/reveal3d";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="What we do"
          title={
            <>
              Services that <span className="text-gradient-brand">power growth</span>
            </>
          }
          description="From a first website to custom software, automation and growth services. Engage us for a fixed-scope project, milestone-based delivery, a monthly retainer, a support plan or a custom quotation."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {services.map((s, i) => (
            <motion.div key={s.slug} {...reveal3d((i % 5) * 0.08)} className="h-full">
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                aria-label={`${s.title}: view details`}
              >
                <TiltCard
                  max={12}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur transition-colors hover:border-brand-cyan/40"
                >
                  <div
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                    style={{ background: "var(--gradient-brand)" }}
                  />
                  <div className="relative flex flex-1 flex-col">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-gradient-to-br from-brand-cyan/20 to-brand-green/10 text-brand-cyan transition-transform group-hover:scale-110">
                      <s.icon className="h-6 w-6" strokeWidth={1.6} />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-cyan">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </TiltCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
