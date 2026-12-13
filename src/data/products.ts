export type ProductLink = {
  label: string;
  href: string;
  kind: "website" | "docs" | "npm" | "github" | "contact";
};

export type ProductShot = { src: string; alt: string; caption: string };

export type Product = {
  slug: string;
  name: string;
  status: "Live" | "In development";
  category: string;
  tagline: string;
  summary: string;
  icon: string;
  /** Use a light tile behind the icon (for logos on a white background). */
  iconOnLight?: boolean;
  accent: string;
  cover: string;
  shots: ProductShot[];
  links: ProductLink[];
  highlights: { title: string; desc: string }[];
  tags: string[];
  details?: { heading: string; items: string[] }[];
};

export const products: Product[] = [
  {
    slug: "crudforge",
    name: "CRUDForge",
    status: "Live",
    category: "SaaS · Developer tool · npm CLI",
    tagline: "Turn JDL, GDL, Swagger and API docs into production-ready Angular CRUD.",
    summary:
      "CRUDForge generates models, services, enums, standalone CRUD screens, Tailwind UI, Cursor prompts, README files and ZIP exports in minutes. Use it in the browser with CRUDForge AI, or from your terminal with the CRUDForge CLI to generate Fuse + Angular admin modules.",
    icon: "/products/crudforge/icon.png",
    iconOnLight: true,
    accent: "from-brand-purple/35 to-brand-blue/10",
    cover: "/products/crudforge/home.jpg",
    shots: [
      {
        src: "/products/crudforge/home.jpg",
        alt: "CRUDForge AI home page",
        caption: "CRUDForge AI: paste a schema, get a production-ready Angular CRUD module",
      },
      {
        src: "/products/crudforge/workflow.jpg",
        alt: "How CRUDForge AI works: paste, configure, generate",
        caption: "Three steps: paste or upload, configure preferences, generate and export",
      },
      {
        src: "/products/crudforge/pricing.jpg",
        alt: "CRUDForge AI supported formats and pricing plans",
        caption: "Supported inputs, generated outputs and pricing plans",
      },
      {
        src: "/products/crudforge/cli-docs.jpg",
        alt: "CRUDForge CLI documentation home page",
        caption: "CRUDForge CLI documentation: Fuse Angular CRUD generator from JDL",
      },
      {
        src: "/products/crudforge/npm.jpg",
        alt: "@team-codeme/crud-forge package on npm",
        caption: "Published on npm as @team-codeme/crud-forge",
      },
      {
        src: "/products/crudforge/cli-banner.jpg",
        alt: "CRUDForge CLI banner: Fuse Angular, JDL to Admin CRUD",
        caption: "Generate production-ready admin modules in seconds",
      },
    ],
    links: [
      { label: "Open CRUDForge AI", href: "https://crudforge.teamcodeme.com/", kind: "website" },
      {
        label: "CLI documentation",
        href: "https://docs-crudforgecli.teamcodeme.com/",
        kind: "docs",
      },
      {
        label: "npm package",
        href: "https://www.npmjs.com/package/@team-codeme/crud-forge",
        kind: "npm",
      },
    ],
    highlights: [
      {
        title: "Flexible input",
        desc: "JDL (JHipster), GDL (Go-Duck), Swagger / OpenAPI, Markdown API docs, database notes and plain-text notes.",
      },
      {
        title: "Angular standalone output",
        desc: "List, form and detail components with typed models, enums and HttpClient services.",
      },
      {
        title: "Tailwind or Angular Material",
        desc: "Choose your styling, folder hierarchy and API connection rules before you generate.",
      },
      {
        title: "Fuse + Keycloak ready (CLI)",
        desc: "Generate into a Fuse Angular shell with Keycloak auth, permission matrices and screen ACLs.",
      },
      {
        title: "Regenerate safely (CLI)",
        desc: "3-way merge, single-entity selection and XML changelogs when your schema changes.",
      },
      {
        title: "AI-agent friendly",
        desc: "Cursor prompts, AGENT_README.md and docs for AI coding agents ship with the output.",
      },
    ],
    tags: ["Angular", "JDL / GDL", "Swagger", "Tailwind", "Keycloak", "npm"],
    details: [
      {
        heading: "Two ways to use it",
        items: [
          "CRUDForge AI: a web workspace at crudforge.teamcodeme.com with a free plan (2 credits a month) and paid Starter and Pro plans.",
          "CRUDForge CLI: npx @team-codeme/crud-forge generate, for Fuse + Angular admin modules inside your own repository.",
        ],
      },
    ],
  },
  {
    slug: "stackfoundry",
    name: "StackFoundry",
    status: "In development",
    category: "Platform · CLI",
    tagline: "One blueprint. Every stack.",
    summary:
      "StackFoundry is a universal application engineering and orchestration platform. Describe your application once as a blueprint, then generate and orchestrate it across stacks from a single CLI. It's the backend and platform counterpart to the frontend-focused CRUDForge.",
    icon: "/products/stackfoundry/icon.png",
    accent: "from-amber-300/20 to-brand-blue/10",
    cover: "/products/stackfoundry/banner.jpg",
    shots: [
      {
        src: "/products/stackfoundry/banner.jpg",
        alt: "StackFoundry logo: One blueprint. Every stack.",
        caption: "StackFoundry: one blueprint, every stack",
      },
    ],
    links: [{ label: "Ask about early access", href: "/#contact", kind: "contact" }],
    highlights: [
      {
        title: "One blueprint",
        desc: "Define your application's structure once, instead of rewriting it for every framework.",
      },
      {
        title: "Every stack",
        desc: "Generate and orchestrate services across the stacks your team already uses.",
      },
      {
        title: "CLI-first",
        desc: "Built for developers: run it from the terminal and keep it in your workflow.",
      },
      {
        title: "Pairs with CRUDForge",
        desc: "StackFoundry covers the backend and platform; CRUDForge covers the Angular frontend.",
      },
    ],
    tags: ["CLI", "Orchestration", "Backend", "Platform engineering"],
  },
  {
    slug: "teamflow",
    name: "TeamFlow",
    status: "In development",
    category: "SaaS · Requirement governance",
    tagline: "Control your delivery flow.",
    summary:
      "TeamFlow is a requirement governance platform. Once a requirement is approved it can't be silently changed: every modification becomes a formal change request with a business reason, impact analysis and approval chain, traced from requirement to release.",
    icon: "",
    accent: "from-brand-cyan/30 to-brand-green/10",
    cover: "/products/teamflow/docs.jpg",
    shots: [
      {
        src: "/products/teamflow/docs.jpg",
        alt: "TeamFlow documentation introduction page",
        caption: "TeamFlow documentation: what it is and how it works",
      },
      {
        src: "/products/teamflow/roadmap.jpg",
        alt: "TeamFlow interactive delivery roadmap",
        caption: "The public delivery roadmap: phases, milestones and progress",
      },
    ],
    links: [
      {
        label: "Read the documentation",
        href: "https://doc.teamflow.teamcodeme.com/",
        kind: "docs",
      },
    ],
    highlights: [
      {
        title: "Immutable requirements",
        desc: "Approved requirement versions can't be edited directly, so scope stays stable.",
      },
      {
        title: "Controlled changes",
        desc: "Each change request records the reason, impact, affected modules, rework and timeline effect.",
      },
      {
        title: "Complete traceability",
        desc: "Tasks, test cases and defects link back to the requirement version they came from.",
      },
      {
        title: "One workflow for everyone",
        desc: "Business analysts, project managers, developers, QA and management share the same process.",
      },
      {
        title: "Secure by design",
        desc: "Role-based access, immutable audit logs and business rules enforced on the backend.",
      },
      {
        title: "Evidence-based reporting",
        desc: "Dashboards on requirement stability, rework impact and delivery metrics.",
      },
    ],
    tags: ["Requirements", "Change control", "Traceability", "Audit trail"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
