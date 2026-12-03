export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "webrex",
    company: "Webrex",
    role: "Shopify App Developer",
    period: "Jan 2026 – Present",
    location: "Ahmedabad, Gujarat (On-Site)",
    current: true,
    highlights: [
      "Architected an end-to-end GA4-to-BigQuery analytics pipeline across 10 production Shopify apps powering internal dashboards for KPIs, top search keywords, traffic breakdowns, and active users.",
      "Built an automated Node.js install-attribution pipeline with analytical BigQuery SQL and MongoDB persistence to link App Store discovery signals to merchant installs.",
      "Kept BigQuery usage at ~0.001 TiB/day (within free-tier limits) using partition-pruned queries (eliminating ~150 GB scan risks), scheduled MongoDB pre-aggregation caching, per-query billing caps, and periodic spend audits.",
      "Spearheaded R&D and full-stack architecture (MERN, Shopify Polaris) for a ChatGPT Product Feed Shopify app supporting bulk catalog ingestion, variants, multi-market pricing, localized feeds, Cloudflare edge hosting, Redis job queues, and automated syncs.",
    ],
    tags: [
      "Shopify Polaris",
      "BigQuery",
      "GA4",
      "Node.js",
      "MongoDB",
      "Redis",
      "Cloudflare",
    ],
  },
  {
    id: "aipxperts",
    company: "Aipxperts Technolabs Pvt Ltd",
    role: "Software Developer (MERN Stack)",
    period: "Aug 2025 – Dec 2025",
    location: "Ahmedabad, Gujarat",
    highlights: [
      "Built Synto, a multi-platform Social Media Management SaaS (Next.js, Node.js, Redux, Prisma ORM, MySQL, Razorpay) with OAuth 2.0/1.0 integrations (Instagram, Facebook, LinkedIn, X), post scheduling/queues, and API rate-limit-aware publishing.",
      "Developed WagePunch, an HRMS & QuickBooks microservices platform (NestJS, React.js, Prisma, MySQL) featuring real-time live employee tracking via Socket.IO and JWT authentication (access/refresh tokens, blacklisting, revocation, secure HTTP-only cookies).",
    ],
    tags: [
      "Next.js",
      "NestJS",
      "React.js",
      "Prisma ORM",
      "MySQL",
      "Socket.IO",
      "OAuth 2.0",
      "Razorpay",
    ],
  },
  {
    id: "satva-solutions",
    company: "Satva Solutions",
    role: "Software Developer Intern",
    period: "Jan 2025 – Jun 2025",
    location: "On-Site",
    highlights: [
      "Developed backend microservices for the ZACT QuickBooks Online (QBO) Integration project.",
      "Built and maintained scalable REST APIs and dynamic frontend interfaces using React.js, Node.js, and PostgreSQL.",
    ],
    tags: ["React.js", "Node.js", "PostgreSQL", "REST APIs", "QuickBooks QBO"],
  },
];
