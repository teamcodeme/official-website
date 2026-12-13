import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { PointerEvent } from "react";
import {
  ArrowRight,
  Sparkles,
  Code2,
  TrendingUp,
  Bot,
  Search,
  Globe,
  Layers,
  Workflow,
  ShoppingCart,
  ShieldCheck,
  Check,
} from "lucide-react";

const badges = [
  { icon: Code2, label: "Web & Custom Software" },
  { icon: Bot, label: "AI Automation" },
  { icon: Search, label: "SEO" },
  { icon: TrendingUp, label: "Digital Marketing" },
];

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-4 py-1.5 text-xs font-medium text-brand-cyan"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Software, automation and growth services from Sri Lanka
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-[2.1rem] font-bold leading-[1.08] tracking-tight min-[400px]:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            We Build Digital <span className="text-gradient-brand">Products</span> That Help
            Businesses Grow
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
          >
            Team CodeMe helps startups, SMEs and growing organisations build websites, custom
            software, business automation and AI tools, and grow online with branding, SEO and
            digital marketing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-green px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
              style={{ boxShadow: "var(--shadow-glow-blue)" }}
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary/40 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-secondary"
            >
              View Our Solution Packages
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-2"
          >
            {badges.map((b) => (
              <div
                key={b.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur"
              >
                <b.icon className="h-3.5 w-3.5 text-brand-cyan" />
                {b.label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right - 3D animated visual */}
        <HeroVisual />
      </div>
    </section>
  );
}

const cubeFaces = [
  { icon: Globe, t: "rotateY(0deg)" },
  { icon: Layers, t: "rotateY(90deg)" },
  { icon: Workflow, t: "rotateY(180deg)" },
  { icon: Bot, t: "rotateY(-90deg)" },
  { icon: ShoppingCart, t: "rotateX(90deg)" },
  { icon: Search, t: "rotateX(-90deg)" },
];

const roadmap = ["Discover", "Plan", "Design", "Develop", "Launch", "Support"];

function ServiceCube() {
  const reduce = useReducedMotion();
  return (
    <div className="h-16 w-16 sm:h-20 sm:w-20" style={{ perspective: 600 }}>
      <motion.div
        className="relative h-full w-full [--half:2rem] sm:[--half:2.5rem]"
        style={{ transformStyle: "preserve-3d" }}
        animate={reduce ? undefined : { rotateX: [-20, 340], rotateY: [0, 360] }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      >
        {cubeFaces.map(({ icon: Icon, t }) => (
          <div
            key={t}
            className="absolute inset-0 flex items-center justify-center rounded-xl border border-brand-cyan/40 bg-gradient-to-br from-brand-cyan/25 to-brand-green/15 text-brand-cyan backdrop-blur"
            style={{
              transform: `${t} translateZ(var(--half))`,
              backfaceVisibility: "hidden",
              boxShadow: "inset 0 0 24px oklch(0.72 0.18 220 / 0.35)",
            }}
          >
            <Icon className="h-6 w-6 sm:h-8 sm:w-8" strokeWidth={1.5} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function HeroVisual() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 90, damping: 20 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 90, damping: 20 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto h-[400px] w-full max-w-[560px] sm:h-[480px]"
      style={{ perspective: 1200 }}
      aria-hidden
    >
      <motion.div
        className="absolute inset-0"
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
      >
        {/* Glow halo */}
        <div
          className="absolute inset-6 -z-10 rounded-full opacity-50 blur-3xl"
          style={{ background: "var(--gradient-brand)", transform: "translateZ(-80px)" }}
        />

        {/* Orbit rings */}
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full border border-brand-cyan/25"
            style={{
              width: i ? "92%" : "74%",
              aspectRatio: "1",
              x: "-50%",
              y: "-50%",
              rotateX: 72,
              transformStyle: "preserve-3d",
            }}
            animate={reduce ? undefined : { rotateZ: i ? [360, 0] : [0, 360] }}
            transition={{ duration: i ? 30 : 22, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-brand-green shadow-[0_0_18px_oklch(0.78_0.20_155)]" />
          </motion.div>
        ))}

        {/* Rotating service cube */}
        <motion.div
          className="absolute right-4 top-0 sm:right-6"
          style={{ translateZ: 90 }}
          animate={reduce ? undefined : { y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ServiceCube />
        </motion.div>

        {/* Main roadmap card */}
        <div
          className="glass-strong absolute left-1/2 top-1/2 w-[86%] rounded-2xl p-4 shadow-elevated sm:w-[80%] sm:p-5"
          style={{
            transform: "translate(-50%, -50%) translateZ(40px)",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-brand-green/80" />
            </div>
            <div className="font-mono text-[10px] text-muted-foreground">your-project.plan</div>
          </div>

          <div className="mt-4 font-display text-sm font-semibold sm:text-base">
            Your project roadmap
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-cyan to-brand-green"
              initial={{ width: "0%" }}
              animate={{ width: "66%" }}
              transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
            />
          </div>

          <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {roadmap.map((step, i) => {
              const done = i < 4;
              return (
                <motion.li
                  key={step}
                  initial={{ opacity: 0, rotateX: -60 }}
                  animate={{ opacity: 1, rotateX: 0 }}
                  transition={{ delay: 0.7 + i * 0.12, duration: 0.5 }}
                  className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-[11px] sm:text-xs ${
                    done
                      ? "border-brand-green/30 bg-brand-green/10 text-foreground"
                      : "border-border bg-surface/70 text-muted-foreground"
                  }`}
                  style={{ transformPerspective: 600 }}
                >
                  <span
                    className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                      done ? "bg-brand-green text-primary-foreground" : "border border-border"
                    }`}
                  >
                    {done && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  {step}
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Floating code panel */}
        <motion.div
          className="glass absolute bottom-2 left-3 w-40 sm:w-44 rounded-xl p-3 font-mono text-[10px] shadow-card sm:-left-6 sm:bottom-6"
          style={{ translateZ: 110 }}
          animate={reduce ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="text-brand-green">{"<TeamCodeMe />"}</div>
          <div className="mt-1 text-muted-foreground">
            <span className="text-brand-cyan">const</span> idea ={" "}
            <span className="text-brand-green">"yours"</span>;
          </div>
          <div className="text-muted-foreground">
            <span className="text-brand-cyan">build</span>(idea).
            <span className="text-brand-cyan">launch</span>();
          </div>
        </motion.div>

        {/* Floating badge */}
        <motion.div
          className="glass absolute bottom-16 right-4 flex items-center gap-2 rounded-xl px-3 py-2 shadow-card sm:-right-4 sm:bottom-24"
          style={{ translateZ: 140 }}
          animate={reduce ? undefined : { y: [0, 14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="rounded-lg bg-brand-green/20 p-1.5">
            <ShieldCheck className="h-4 w-4 text-brand-green" />
          </div>
          <div>
            <div className="text-[10px] text-muted-foreground">Built to be</div>
            <div className="font-display text-xs font-bold text-brand-green sm:text-sm">
              Secure · Responsive
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
