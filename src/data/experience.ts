export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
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
    summary:
      "Architecting production data pipelines, Shopify apps, and AI commerce integrations across 10+ live apps.",
    highlights: [
      "Architected an end-to-end GA4-to-BigQuery analytics pipeline across 10 production Shopify apps (daily & streaming exports) powering admin dashboards for KPIs, top 100 search keywords, surface breakdowns, and live active users.",
      "Built a 30-minute Node.js cron install-attribution engine using BigQuery SQL (CTEs, UNNEST, REGEXP_EXTRACT, window functions) to join Shopify app installs with listing clicks in MongoDB.",
      "Reduced BigQuery usage to ~0.001 TiB/day (within free-tier limits) via nightly MongoDB caching (DashboardCache), literal _TABLE_SUFFIX partition pruning (avoiding ~150 GB full scans per call), a 500 MB maximumBytesBilled cap, and INFORMATION_SCHEMA billing audits.",
      "Spearheaded R&D and full-stack architecture (MERN, Shopify Polaris) for a ChatGPT Product Feed Shopify app supporting bulk catalog ingestion, variants, multi-market pricing, multi-language CSV feeds, Cloudflare URL hosting, weekly cron syncs, and Redis request queues.",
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
    summary:
      "Delivered multi-tenant SaaS products and NestJS microservices with OAuth, real-time tracking, and payment billing.",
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
    summary:
      "Built accounting integration microservices, REST APIs, and frontend modules for QuickBooks Online workflows.",
    highlights: [
      "Developed backend microservices for the ZACT QuickBooks Online (QBO) Integration project.",
      "Built and maintained scalable REST APIs and dynamic frontend interfaces using React.js, Node.js, and PostgreSQL.",
    ],
    tags: ["React.js", "Node.js", "PostgreSQL", "REST APIs", "QuickBooks QBO"],
  },
];
