import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./Section";
import { TiltCard } from "./three-d/TiltCard";
import { reveal3d } from "./three-d/reveal3d";
import { ProductIcon } from "./shared/ProductIcon";
import { products } from "@/data/products";

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Our products"
          title={
            <>
              Products we <span className="text-gradient-brand">build and run</span>
            </>
          }
          description="Alongside client work, Team CodeMe builds its own software products. The same engineering goes into every system we deliver for you."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={p.slug}
              {...reveal3d((i % 3) * 0.1)}
              className={`h-full ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <Link
                to="/products/$slug"
                params={{ slug: p.slug }}
                aria-label={`${p.name}: view product`}
                className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <TiltCard
                  as="article"
                  max={8}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 backdrop-blur transition-colors hover:border-brand-cyan/40"
                >
                  {/* Live screenshot preview */}
                  <div
                    className={`relative overflow-hidden bg-gradient-to-br ${p.accent} px-5 pt-5`}
                  >
                    <div className="absolute inset-0 bg-grid opacity-25" />
                    <div className="relative overflow-hidden rounded-t-lg border border-b-0 border-white/10 shadow-elevated transition-transform duration-500 group-hover:-translate-y-1.5">
                      <div className="flex items-center gap-1.5 bg-[#0b1220] px-2.5 py-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-destructive/70" />
                        <span className="h-1.5 w-1.5 rounded-full bg-yellow-400/70" />
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-green/80" />
                      </div>
                      <img
                        src={p.cover}
                        alt={`${p.name} screenshot`}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <span
                      className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${
                        p.status === "Live"
                          ? "border-brand-green/40 bg-[#07130f]/80 text-brand-green"
                          : "border-brand-cyan/40 bg-[#07101a]/80 text-brand-cyan"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          p.status === "Live" ? "animate-pulse bg-brand-green" : "bg-brand-cyan"
                        }`}
                      />
                      {p.status}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <ProductIcon product={p} size="sm" />
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                        <span className="text-xs font-medium uppercase tracking-wider text-brand-cyan">
                          {p.category}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-medium text-foreground/85">{p.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-border bg-secondary/50 px-2.5 py-0.5 text-[11px] text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-cyan">
                      View product
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </TiltCard>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          {...reveal3d(0.2)}
          className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted-foreground"
        >
          Need something similar for your business?{" "}
          <a href="/#contact" className="font-semibold text-brand-cyan hover:underline">
            Tell us what you're building
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
}
