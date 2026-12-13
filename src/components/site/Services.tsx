import { motion } from "framer-motion";
import {
  Globe,
  Layers,
  Boxes,
  Workflow,
  Bot,
  Smartphone,
  ShoppingCart,
  Search,
  Palette,
  LifeBuoy,
} from "lucide-react";
import { SectionHeader } from "./Section";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Responsive, SEO-ready websites with lead forms, analytics, deployment and handover.",
  },
  {
    icon: Layers,
    title: "Web Application Development",
    desc: "Secure web apps with role-based access, databases, APIs, testing and documentation.",
  },
  {
    icon: Boxes,
    title: "Custom Business Software",
    desc: "Dashboards, approvals, CRM, inventory, booking and ERP modules with audit trails and reports.",
  },
  {
    icon: Workflow,
    title: "Business Automation",
    desc: "Replace manual email, form and spreadsheet work with automated workflows, integrations and scheduled reports.",
  },
  {
    icon: Bot,
    title: "AI Tools & Chatbots",
    desc: "Validated AI assistants and chatbots with knowledge bases, human handoff and safety controls.",
  },
  {
    icon: Smartphone,
    title: "Mobile App UI/UX & Development",
    desc: "User journeys, prototypes and mobile interfaces, with cross-platform or native builds on request.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    desc: "Storefronts with product setup, cart and checkout, payment gateways and order and inventory workflows.",
  },
  {
    icon: Search,
    title: "SEO & Digital Marketing",
    desc: "SEO audits, content plans, technical fixes, campaign landing pages and monthly optimisation.",
  },
  {
    icon: Palette,
    title: "Branding & Social Media",
    desc: "Logo, visual identity, brand guidelines, social profiles and reusable campaign assets.",
  },
  {
    icon: LifeBuoy,
    title: "Maintenance & Support",
    desc: "Security updates, backups, monitoring, defect fixes, small improvements and monthly reports.",
  },
];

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
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur transition-colors hover:border-brand-cyan/40"
            >
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                style={{ background: "var(--gradient-brand)" }}
              />
              <div className="relative">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-gradient-to-br from-brand-cyan/20 to-brand-green/10 text-brand-cyan transition-transform group-hover:scale-110">
                  <s.icon className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
