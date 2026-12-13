import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Target,
} from "lucide-react";
import type { Service } from "@/data/services";
import { engagementModels, services } from "@/data/services";
import { getProduct } from "@/data/products";
import { contactDetails } from "@/data/contact";
import { PageShell } from "../shared/PageShell";
import { BrowserFrame } from "../shared/BrowserFrame";
import { TiltCard } from "../three-d/TiltCard";
import { reveal3d } from "../three-d/reveal3d";

const steps = ["Discover", "Plan", "Design", "Develop", "Launch", "Support"];

export function ServicePage({ service }: { service: Service }) {
  const Icon = service.icon;
  const related = service.relatedProduct ? getProduct(service.relatedProduct) : undefined;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <PageShell>
      <article className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link
          to="/"
          hash="services"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All services
        </Link>

        <header className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <motion.div {...reveal3d(0)}>
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-cyan/30 bg-gradient-to-br from-brand-cyan/20 to-brand-green/10 text-brand-cyan shadow-glow-blue">
              <Icon className="h-8 w-8" strokeWidth={1.6} />
            </div>
            <p className="mt-6 text-xs font-medium uppercase tracking-wider text-brand-cyan">
              Service
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{service.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-green px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
              >
                Request a quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={contactDetails.whatsappPrimary}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-green/40 bg-brand-green/10 px-6 py-3 text-sm font-semibold text-brand-green transition-colors hover:bg-brand-green/20"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div {...reveal3d(0.12)}>
            <TiltCard
              max={8}
              className="group rounded-2xl border border-border bg-surface/70 p-6 backdrop-blur sm:p-7"
            >
              <h2 className="font-display text-lg font-semibold">What's included</h2>
              <ul className="mt-4 space-y-3">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                Final deliverables are confirmed in a written proposal. Third-party costs (hosting,
                domains, subscriptions, payment gateways) are quoted separately.
              </p>
            </TiltCard>
          </motion.div>
        </header>

        <section className="mt-20 grid grid-cols-1 gap-5 md:grid-cols-2">
          <motion.div
            {...reveal3d(0)}
            className="rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur"
          >
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
              <Target className="h-5 w-5 text-brand-cyan" /> A good fit for
            </h2>
            <ul className="mt-4 space-y-3">
              {service.bestFor.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-foreground/90">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            {...reveal3d(0.08)}
            className="rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur"
          >
            <h2 className="font-display text-lg font-semibold">Ways to work with us</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {engagementModels.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 text-xs font-medium text-brand-cyan"
                >
                  {m}
                </span>
              ))}
            </div>
            <h3 className="mt-6 text-sm font-semibold">How we deliver</h3>
            <ol className="mt-3 flex flex-wrap gap-2">
              {steps.map((s, i) => (
                <li
                  key={s}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/30 px-2.5 py-1 text-xs text-muted-foreground"
                >
                  <span className="font-semibold text-brand-green">{i + 1}</span> {s}
                </li>
              ))}
            </ol>
          </motion.div>
        </section>

        {related && (
          <motion.section {...reveal3d(0)} className="mt-20" aria-labelledby="example">
            <h2 id="example" className="font-display text-2xl font-bold tracking-tight">
              See our work
            </h2>
            <Link
              to="/products/$slug"
              params={{ slug: related.slug }}
              className="group mt-6 grid grid-cols-1 items-center gap-6 rounded-2xl border border-border bg-surface/60 p-5 backdrop-blur transition-colors hover:border-brand-cyan/40 md:grid-cols-2"
            >
              <BrowserFrame>
                <img
                  src={related.cover}
                  alt={`${related.name} preview`}
                  className="w-full"
                  loading="lazy"
                />
              </BrowserFrame>
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-brand-cyan">
                  {related.category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold">{related.name}</h3>
                <p className="mt-2 text-muted-foreground">{related.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan">
                  View product{" "}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </motion.section>
        )}

        <section className="mb-24 mt-20" aria-labelledby="other-services">
          <h2 id="other-services" className="font-display text-2xl font-bold tracking-tight">
            Other services
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group flex items-center gap-3 rounded-xl border border-border bg-surface/50 p-4 transition-colors hover:border-brand-cyan/40"
              >
                <s.icon className="h-5 w-5 shrink-0 text-brand-cyan" strokeWidth={1.7} />
                <span className="text-sm font-medium">{s.title}</span>
                <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-green" />
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PageShell>
  );
}
