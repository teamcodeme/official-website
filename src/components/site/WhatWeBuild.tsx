import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarCheck,
  Users,
  Briefcase,
  FileCode,
  Rocket,
  Cpu,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeader } from "./Section";
import { TiltCard } from "./three-d/TiltCard";
import { reveal3d } from "./three-d/reveal3d";

const items = [
  {
    icon: Users,
    title: "Client Portals",
    note: "Give customers a secure place to track requests, documents and progress.",
  },
  {
    icon: CalendarCheck,
    title: "Booking Systems",
    note: "Online booking, scheduling and reminders that cut back-and-forth messages.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Dashboards",
    note: "Live reports and exports so decisions don't wait for spreadsheets.",
  },
  {
    icon: Briefcase,
    title: "CRM & ERP Modules",
    note: "Customer, sales, inventory and approval workflows in one connected system.",
  },
  {
    icon: FileCode,
    title: "Landing Pages & Websites",
    note: "Fast, mobile-friendly pages with lead forms, WhatsApp and analytics.",
  },
  {
    icon: Rocket,
    title: "Commerce & Growth Funnels",
    note: "Catalogues, checkout and campaign pages built to turn visitors into customers.",
  },
  {
    icon: Cpu,
    title: "AI-Powered Tools",
    note: "Assistants, chatbots and document workflows with human handoff built in.",
  },
];

export function WhatWeBuild() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="What we build"
          title={
            <>
              Systems that <span className="text-gradient-brand">replace manual work</span>
            </>
          }
          description="Built for startups launching a product, SMEs moving off spreadsheets and paper, service businesses chasing more leads, and teams that need a reliable delivery partner without hiring a large in-house team."
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.div key={it.title} {...reveal3d((i % 3) * 0.08)} className="h-full">
              <TiltCard
                max={10}
                className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface/80 to-surface/40 p-6 backdrop-blur"
              >
                <div className="flex items-start justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
                    <it.icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-green" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{it.title}</h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.note}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
