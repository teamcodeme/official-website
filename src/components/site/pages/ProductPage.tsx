import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Globe,
  MessageCircle,
  Package,
} from "lucide-react";
import type { Product, ProductLink } from "@/data/products";
import { products } from "@/data/products";
import { PageShell } from "../shared/PageShell";
import { ProductIcon } from "../shared/ProductIcon";
import { BrowserFrame } from "../shared/BrowserFrame";
import { GitHubIcon } from "../shared/BrandIcons";
import { TiltCard } from "../three-d/TiltCard";
import { reveal3d } from "../three-d/reveal3d";

const linkIcon: Record<ProductLink["kind"], typeof Globe> = {
  website: Globe,
  docs: BookOpen,
  npm: Package,
  github: Globe,
  contact: MessageCircle,
};

function hostOf(href: string) {
  try {
    return new URL(href).host;
  } catch {
    return "teamcodeme.com";
  }
}

export function ProductLinkButton({ link, primary }: { link: ProductLink; primary?: boolean }) {
  const external = link.href.startsWith("http");
  const Icon = link.kind === "github" ? null : linkIcon[link.kind];
  return (
    <a
      href={link.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.03] ${
        primary
          ? "bg-gradient-to-r from-brand-cyan to-brand-green text-primary-foreground shadow-glow-blue"
          : "border border-border bg-secondary/40 text-foreground backdrop-blur hover:bg-secondary"
      }`}
    >
      {Icon ? <Icon className="h-4 w-4" /> : <GitHubIcon className="h-4 w-4" />}
      {link.label}
      {external && (
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </a>
  );
}

export function ProductPage({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const shot = product.shots[active] ?? product.shots[0];
  const primaryUrl = product.links.find((l) => l.href.startsWith("http"))?.href;
  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <PageShell>
      <article className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link
          to="/"
          hash="projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> All products
        </Link>

        {/* Hero */}
        <header className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div {...reveal3d(0)}>
            <div className="flex flex-wrap items-center gap-3">
              <ProductIcon product={product} size="lg" />
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  product.status === "Live"
                    ? "border-brand-green/40 bg-brand-green/15 text-brand-green"
                    : "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${product.status === "Live" ? "animate-pulse bg-brand-green" : "bg-brand-cyan"}`}
                />
                {product.status}
              </span>
            </div>
            <p className="mt-6 text-xs font-medium uppercase tracking-wider text-brand-cyan">
              {product.category}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {product.name}
            </h1>
            <p className="mt-4 text-lg font-medium text-foreground/90 sm:text-xl">
              {product.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {product.summary}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {product.links.map((l, i) => (
                <ProductLinkButton key={l.href} link={l} primary={i === 0} />
              ))}
            </div>
          </motion.div>

          <motion.div {...reveal3d(0.15)} className="[perspective:1400px]">
            <TiltCard max={7} className="group rounded-2xl">
              <a
                href={primaryUrl ?? shot.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${product.name}${primaryUrl ? " website" : " image"} in a new tab`}
              >
                <BrowserFrame url={primaryUrl ? hostOf(primaryUrl) : undefined}>
                  <img
                    src={product.cover}
                    alt={`${product.name} preview`}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </BrowserFrame>
              </a>
            </TiltCard>
          </motion.div>
        </header>

        {/* Gallery */}
        {product.shots.length > 1 && (
          <section className="mt-24" aria-labelledby="gallery">
            <motion.h2
              id="gallery"
              {...reveal3d(0)}
              className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Screenshots
            </motion.h2>
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_260px]">
              <div>
                <AnimatePresence mode="wait">
                  <motion.a
                    key={shot.src}
                    href={shot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, rotateY: -12, scale: 0.97 }}
                    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                    exit={{ opacity: 0, rotateY: 12, scale: 0.97 }}
                    transition={{ duration: 0.35 }}
                    style={{ transformPerspective: 1200 }}
                    className="block"
                    aria-label="Open full-size screenshot in a new tab"
                  >
                    <BrowserFrame>
                      <img src={shot.src} alt={shot.alt} className="w-full" loading="lazy" />
                    </BrowserFrame>
                  </motion.a>
                </AnimatePresence>
                <p className="mt-3 text-sm text-muted-foreground">{shot.caption}</p>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
                {product.shots.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show screenshot: ${s.caption}`}
                    aria-pressed={i === active}
                    className={`w-40 shrink-0 overflow-hidden rounded-lg border transition-all lg:w-full ${
                      i === active
                        ? "border-brand-cyan ring-2 ring-brand-cyan/40"
                        : "border-border opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={s.src}
                      alt=""
                      className="aspect-[16/10] w-full object-cover object-top"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Highlights */}
        <section className="mt-24" aria-labelledby="highlights">
          <motion.h2
            id="highlights"
            {...reveal3d(0)}
            className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Highlights
          </motion.h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.highlights.map((h, i) => (
              <motion.div key={h.title} {...reveal3d((i % 3) * 0.08)} className="h-full">
                <TiltCard
                  max={8}
                  className="group h-full rounded-2xl border border-border bg-surface/60 p-5 backdrop-blur transition-colors hover:border-brand-cyan/40"
                >
                  <CheckCircle2 className="h-5 w-5 text-brand-green" />
                  <h3 className="mt-3 font-display text-base font-semibold">{h.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{h.desc}</p>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {product.details?.map((d) => (
            <motion.div
              key={d.heading}
              {...reveal3d(0.1)}
              className="mt-6 rounded-2xl border border-brand-cyan/25 bg-brand-cyan/5 p-6"
            >
              <h3 className="font-display text-lg font-semibold">{d.heading}</h3>
              <ul className="mt-3 space-y-2">
                {d.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <div className="mt-6 flex flex-wrap gap-2">
            {product.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <motion.section
          {...reveal3d(0)}
          className="mt-24 rounded-3xl border border-border p-8 text-center sm:p-12"
          style={{
            background:
              "radial-gradient(ellipse at top left, oklch(0.72 0.18 220 / 0.3), transparent 60%), radial-gradient(ellipse at bottom right, oklch(0.78 0.20 155 / 0.25), transparent 60%), oklch(0.18 0.03 245)",
          }}
        >
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Need something like {product.name} for your business?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            We build custom software with the same engineering. Tell us what you need and we'll
            suggest a clear, phased plan.
          </p>
          <a
            href="/#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-green px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Request a free consultation <ArrowRight className="h-4 w-4" />
          </a>
        </motion.section>

        {/* Other products */}
        <section className="mb-24 mt-24" aria-labelledby="more">
          <h2 id="more" className="font-display text-2xl font-bold tracking-tight">
            More from Team CodeMe
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {others.map((p) => (
              <Link
                key={p.slug}
                to="/products/$slug"
                params={{ slug: p.slug }}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/60 p-4 backdrop-blur transition-colors hover:border-brand-cyan/40"
              >
                <img
                  src={p.cover}
                  alt=""
                  className="h-20 w-32 shrink-0 rounded-lg border border-white/10 object-cover object-top"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                    <span className="text-[11px] text-muted-foreground">· {p.status}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{p.tagline}</p>
                </div>
                <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-green" />
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PageShell>
  );
}
