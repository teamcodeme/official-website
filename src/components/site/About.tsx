import { motion } from "framer-motion";
import { CheckCircle2, Eye, Target } from "lucide-react";

const pillars = [
  {
    icon: Eye,
    label: "Our vision",
    text: "To become a trusted technology partner for businesses that want to modernise, automate and grow through accessible, enterprise-quality digital solutions.",
  },
  {
    icon: Target,
    label: "Our mission",
    text: "To design and deliver secure, scalable, user-friendly software and digital growth systems that reduce manual work, improve customer experience and create measurable business value.",
  },
];

const values = [
  "Business value before unnecessary features",
  "Honest communication and transparent scope",
  "Quality, security, maintainability and responsible data handling",
  "Respect for deadlines, budgets, client teams and users",
  "Continuous improvement after launch",
  "Long-term partnerships rather than one-off delivery",
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-brand-green/10 px-3 py-1 text-xs font-medium text-brand-green">
              About Team CodeMe
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              A Sri Lankan software and digital solutions company helping businesses{" "}
              <span className="text-gradient-brand">modernise, automate and grow</span>.
            </h2>
            <p className="mt-5 text-base text-muted-foreground sm:text-lg">
              Team CodeMe helps startups, small and medium-sized businesses, and growing
              organisations build modern digital products, automate operations, strengthen their
              online presence and scale with dependable technology.
            </p>
            <p className="mt-4 text-base text-muted-foreground">
              We work remote-first with clients in Sri Lanka and internationally. Every engagement
              is built around clear business objectives, phased delivery, transparent communication
              and practical post-launch support.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 gap-4"
          >
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur"
              >
                <div
                  className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-40 blur-2xl"
                  style={{ background: "var(--gradient-brand)" }}
                />
                <div className="relative flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
                    <p.icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{p.label}</h3>
                </div>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.text}
                </p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur"
            >
              <h3 className="font-display text-lg font-semibold">Our values</h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <span className="text-foreground/90">{v}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
