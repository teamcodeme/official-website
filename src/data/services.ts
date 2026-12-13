import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Boxes,
  Globe,
  Layers,
  LifeBuoy,
  Palette,
  Search,
  ShoppingCart,
  Smartphone,
  Workflow,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  intro: string;
  includes: string[];
  bestFor: string[];
  /** Product that shows this kind of work, if any. */
  relatedProduct?: string;
};

/** Mirrors the Team CodeMe Service Catalogue v1.0. */
export const services: Service[] = [
  {
    slug: "website-development",
    icon: Globe,
    title: "Website Development",
    desc: "Responsive, SEO-ready websites with lead forms, analytics, deployment and handover.",
    intro:
      "A fast, mobile-friendly website that explains what you do and turns visitors into enquiries, set up so you can measure what works.",
    includes: [
      "Discovery and sitemap",
      "Responsive UI design",
      "CMS or static build",
      "Contact and lead forms",
      "Basic technical SEO",
      "Analytics setup",
      "Deployment and handover",
    ],
    bestFor: [
      "Businesses launching or replacing their website",
      "Service businesses that want more enquiries",
      "Startups that need a credible online presence",
    ],
  },
  {
    slug: "web-application-development",
    icon: Layers,
    title: "Web Application Development",
    desc: "Secure web apps with role-based access, databases, APIs, testing and documentation.",
    intro:
      "Custom web applications built around your users and workflows, with secure sign-in, the right permissions for each role and documentation your team can rely on.",
    includes: [
      "Requirements and user stories",
      "UX/UI design",
      "Frontend and backend development",
      "Authentication and role-based access",
      "Database and API integration",
      "Testing, deployment and documentation",
    ],
    bestFor: [
      "Startups building a product or MVP",
      "Organisations that need a client or staff portal",
      "Teams replacing an outdated internal tool",
    ],
    relatedProduct: "crudforge",
  },
  {
    slug: "custom-business-software",
    icon: Boxes,
    title: "Custom Business Software",
    desc: "Dashboards, approvals, CRM, inventory, booking and ERP modules with audit trails and reports.",
    intro:
      "Software shaped around how your business actually runs: approvals, records, stock, bookings and reports in one place, with a full audit trail.",
    includes: [
      "Workflow mapping",
      "Admin dashboard",
      "Approvals and notifications",
      "CRM, inventory, booking or ERP modules",
      "Reports and exports",
      "Audit trails and permissions",
    ],
    bestFor: [
      "SMEs running on spreadsheets and paper",
      "Teams with repeated admin and approval tasks",
      "Businesses with customer tracking, booking or stock problems",
    ],
    relatedProduct: "teamflow",
  },
  {
    slug: "business-automation",
    icon: Workflow,
    title: "Business Automation",
    desc: "Replace manual email, form and spreadsheet work with automated workflows, integrations and scheduled reports.",
    intro:
      "We find the repetitive work that slows your team down and automate it, connecting the tools you already use so data moves without copy-and-paste.",
    includes: [
      "Manual-process assessment",
      "Workflow automation",
      "Email, form and spreadsheet automation",
      "API and webhook integrations",
      "Scheduled reporting",
      "Operational monitoring and documentation",
    ],
    bestFor: [
      "Teams copying data between tools by hand",
      "Businesses that send the same reports every week",
      "Operations that depend on one person remembering every step",
    ],
  },
  {
    slug: "ai-tools-and-chatbots",
    icon: Bot,
    title: "AI Tools & Chatbots",
    desc: "Validated AI assistants and chatbots with knowledge bases, human handoff and safety controls.",
    intro:
      "Practical AI that answers customer questions, drafts documents or supports your team, built on your own knowledge base with clear rules for when a person takes over.",
    includes: [
      "Use-case validation",
      "Knowledge-base preparation",
      "AI assistant or chatbot",
      "Prompt and workflow design",
      "Human handoff rules",
      "Usage monitoring and safety controls",
    ],
    bestFor: [
      "Businesses answering the same customer questions daily",
      "Teams that want AI help with documents and internal knowledge",
      "Companies exploring AI safely, starting with one clear use case",
    ],
    relatedProduct: "crudforge",
  },
  {
    slug: "mobile-app-development",
    icon: Smartphone,
    title: "Mobile App UI/UX & Development",
    desc: "User journeys, prototypes and mobile interfaces, with cross-platform or native builds on request.",
    intro:
      "Mobile experiences designed around real user journeys, prototyped before we build, and connected to your existing systems.",
    includes: [
      "User journeys",
      "Wireframes and prototypes",
      "Mobile interface design",
      "Cross-platform or native build (by quotation)",
      "API integration",
      "App store release support",
    ],
    bestFor: [
      "Startups validating a mobile product idea",
      "Businesses extending a web system to mobile",
      "Teams that need a polished app design before development",
    ],
  },
  {
    slug: "e-commerce-solutions",
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    desc: "Storefronts with product setup, cart and checkout, payment gateways and order and inventory workflows.",
    intro:
      "An online store that's easy for customers to buy from and easy for your team to run, from product listings to orders and stock.",
    includes: [
      "Storefront design",
      "Product and category setup",
      "Cart and checkout",
      "Payment gateway integration",
      "Order and inventory workflows",
      "Analytics and training",
    ],
    bestFor: [
      "Shops moving from social media orders to a real store",
      "Retailers who need stock and orders in one place",
      "Brands launching a new product line online",
    ],
  },
  {
    slug: "seo-and-digital-marketing",
    icon: Search,
    title: "SEO & Digital Marketing",
    desc: "SEO audits, content plans, technical fixes, campaign landing pages and monthly optimisation.",
    intro:
      "Get found by the right people. We fix what holds your site back in search, plan content that answers real questions and track what brings enquiries.",
    includes: [
      "SEO audit",
      "Keyword and content plan",
      "On-page and technical improvements",
      "Campaign landing pages",
      "Analytics and reporting",
      "Monthly optimisation",
    ],
    bestFor: [
      "Businesses with a website that brings few enquiries",
      "Service companies competing in local search",
      "Teams running campaigns without clear reporting",
    ],
  },
  {
    slug: "branding-and-social-media",
    icon: Palette,
    title: "Branding & Social Media",
    desc: "Logo, visual identity, brand guidelines, social profiles and reusable campaign assets.",
    intro:
      "A consistent brand people recognise, with the guidelines and templates your team needs to keep it consistent everywhere.",
    includes: [
      "Brand discovery",
      "Logo and visual identity",
      "Brand guidelines",
      "Social profile setup",
      "Reusable post templates",
      "Content plan and campaign assets",
    ],
    bestFor: [
      "New businesses that need an identity",
      "Brands whose look differs on every channel",
      "Teams that post often and need reusable templates",
    ],
  },
  {
    slug: "maintenance-and-support",
    icon: LifeBuoy,
    title: "Maintenance & Support",
    desc: "Security updates, backups, monitoring, defect fixes, small improvements and monthly reports.",
    intro:
      "Keep your website or system secure, backed up and improving after launch, without hiring a full in-house team.",
    includes: [
      "Security and dependency updates",
      "Backups and monitoring",
      "Defect resolution",
      "Small improvements",
      "Monthly report",
      "Service-level options",
    ],
    bestFor: [
      "Any business running a website, app or system",
      "Teams without an in-house developer",
      "Systems that are business-critical and can't go down",
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const engagementModels = [
  "Fixed-scope project",
  "Milestone-based delivery",
  "Monthly retainer",
  "Support plan",
  "Custom quotation",
];
