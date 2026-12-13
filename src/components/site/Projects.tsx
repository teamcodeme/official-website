import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "./Section";
import { TiltCard } from "./three-d/TiltCard";
import { reveal3d } from "./three-d/reveal3d";

type Product = {
  name: string;
  tagline: string;
  status: "Live" | "In development";
  category: string;
  desc: string;
  tags: string[];
  color: string;
  mockup: "crud" | "cli" | "board";
};

const products: Product[] = [
  {
    name: "CRUDForge-AI",
    tagline: "AI-powered CRUD generator",
    status: "Live",
    category: "SaaS · Developer tool",
    desc: "Turn a data model into ready-to-use screens for creating, viewing, editing and deleting records, so teams ship admin features faster.",
    tags: ["AI", "SaaS", "Free plan available"],
    color: "from-brand-cyan/30 to-brand-blue/10",
    mockup: "crud",
  },
  {
    name: "Stackestra",
    tagline: "One blueprint. Every stack.",
    status: "In development",
    category: "Platform · CLI",
    desc: "A universal application engineering and orchestration platform. Define your application blueprint once and orchestrate it across stacks from a single CLI.",
    tags: ["CLI", "Orchestration", "Backend"],
    color: "from-brand-green/30 to-brand-cyan/10",
    mockup: "cli",
  },
  {
    name: "TeamFlow",
    tagline: "Engineering workflow platform",
    status: "In development",
    category: "SaaS · Project management",
    desc: "Software project management covering requirements, work planning, quality assurance, releases, audit trails and reporting in one place.",
    tags: ["Microservices", "Workflows", "Reporting"],
    color: "from-brand-purple/30 to-brand-blue/10",
    mockup: "board",
  },
];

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
              key={p.name}
              {...reveal3d((i % 3) * 0.1)}
              className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <TiltCard
                as="article"
                max={8}
                className="group h-full overflow-hidden rounded-2xl border border-border bg-surface/60 backdrop-blur transition-colors hover:border-brand-cyan/40"
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.color}`}
                >
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  <ProductMockup kind={p.mockup} index={i} />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface to-transparent" />
                  <span
                    className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${
                      p.status === "Live"
                        ? "border-brand-green/40 bg-brand-green/15 text-brand-green"
                        : "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan"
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

                <div className="p-6">
                  <span className="text-xs font-medium uppercase tracking-wider text-brand-cyan">
                    {p.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm font-medium text-foreground/80">{p.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-secondary/50 px-2.5 py-0.5 text-[11px] text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.p
          {...reveal3d(0.2)}
          className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted-foreground"
        >
          Need something similar for your business?{" "}
          <a href="#contact" className="font-semibold text-brand-cyan hover:underline">
            Tell us what you're building
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
}

/** Layered screen mockup; layers separate in depth when the card is hovered. */
function ProductMockup({ kind, index }: { kind: Product["mockup"]; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="absolute inset-x-6 bottom-0 top-12"
      style={{ transformStyle: "preserve-3d" }}
      animate={reduce ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="glass-strong h-full w-full rounded-t-xl border border-white/10 p-3 transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-destructive/60" />
          <div className="h-1.5 w-1.5 rounded-full bg-yellow-400/60" />
          <div className="h-1.5 w-1.5 rounded-full bg-brand-green/70" />
        </div>

        {kind === "crud" && (
          <div className="mt-3 space-y-1.5">
            {Array.from({ length: 4 }).map((_, k) => (
              <div key={k} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
                <div className="h-3 rounded bg-white/10" />
                <div className="h-3 rounded bg-white/5" />
                <div className="flex gap-1">
                  <div className="h-3 w-5 rounded bg-brand-cyan/30" />
                  <div className="h-3 w-5 rounded bg-destructive/30" />
                </div>
              </div>
            ))}
          </div>
        )}

        {kind === "cli" && (
          <div className="mt-3 space-y-1 font-mono text-[9px] leading-relaxed text-muted-foreground sm:text-[10px]">
            <div>
              <span className="text-brand-green">$</span> stackestra init
            </div>
            <div className="text-brand-cyan">✓ blueprint loaded</div>
            <div className="text-brand-cyan">✓ services orchestrated</div>
          </div>
        )}

        {kind === "board" && (
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[3, 2, 1].map((n, c) => (
              <div key={c} className="space-y-1.5 rounded-md bg-white/5 p-1.5">
                {Array.from({ length: n }).map((_, k) => (
                  <div
                    key={k}
                    className="h-3 rounded bg-gradient-to-r from-brand-cyan/25 to-brand-green/15"
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating front layer that pops forward on hover */}
      <div className="absolute -right-2 bottom-4 hidden h-10 w-24 rounded-lg border border-brand-green/30 bg-brand-green/15 backdrop-blur transition-transform duration-500 group-hover:-translate-y-3 group-hover:scale-110 sm:block" />
    </motion.div>
  );
}
