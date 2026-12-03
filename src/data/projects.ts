export type ProjectFilter = "All" | "Engineering" | "Shopify" | "Product";

export type ProjectDiagramId =
  | "bigquery"
  | "chatgpt-feed"
  | "synto"
  | "wagepunch"
  | "kovax";

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  company: string;
  period: string;
  categories: Exclude<ProjectFilter, "All">[];
  summary: string;
  impactHighlight: string;
  diagramId: ProjectDiagramId;
  architectureSummary: string;
  problem: string;
  engineeringDecisions: {
    title: string;
    detail: string;
  }[];
  outcomes: string[];
  stack: string[];
  relatedNoteSlug?: string;
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: "ga4-bigquery-analytics-pipeline",
    title: "GA4 & BigQuery Analytics Pipeline (10 Shopify Apps)",
    shortTitle: "GA4 & BigQuery Pipeline",
    badge: "Data Engineering & Cloud Cost",
    company: "Webrex",
    period: "2026",
    categories: ["Engineering", "Shopify"],
    summary:
      "Multi-app analytics and install-attribution pipeline engineered to stay under BigQuery's free-tier quota.",
    impactHighlight: "~0.001 TiB/day billed (Free Tier) across 10 apps",
    diagramId: "bigquery",
    architectureSummary:
      "Shopify App Store -> GA4 Exports -> BigQuery (Partition-Pruned Queries) -> Scheduled Node.js Jobs -> MongoDB Cache -> Admin Dashboard",
    problem:
      "Operating 10 production Shopify apps meant fragmented GA4 reporting, limited visibility linking App Store discovery to actual merchant installs, and a high risk of runaway BigQuery scan costs (~150 GB per unpruned query) if dashboards queried raw warehouse exports directly.",
    engineeringDecisions: [
      {
        title: "Partition-Pruned Warehouse Queries",
        detail:
          "Structured bounded date-window queries on sharded GA4 exports to preserve BigQuery's static partition pruning, eliminating ~150 GB accidental full-table scans per dashboard call.",
      },
      {
        title: "Scheduled Install-Attribution Pipeline",
        detail:
          "Built automated Node.js background jobs using analytical BigQuery SQL to connect App Store discovery signals with merchant installs and persist normalized attribution records in MongoDB.",
      },
      {
        title: "Pre-Aggregated MongoDB Caching Layer",
        detail:
          "Pre-computed core app KPIs, top search keywords, and traffic surface breakdowns on a schedule into MongoDB so admin dashboard views load from indexed documents instead of querying BigQuery live.",
      },
      {
        title: "Cloud Cost Guardrails & Spend Audits",
        detail:
          "Enforced strict per-query billing caps on every automated warehouse job and tracked ongoing query costs through periodic billing telemetry audits.",
      },
    ],
    outcomes: [
      "Unified KPIs, top search keywords, traffic surface breakdowns, and active user reporting across all 10 production Shopify apps.",
      "Maintained total BigQuery footprint at ~0.001 TiB/day—comfortably inside Google Cloud's free tier.",
      "Eliminated ~150 GB accidental full scans and delivered sub-second admin dashboard loads via MongoDB caching.",
    ],
    stack: ["Node.js", "Google BigQuery", "SQL", "GA4", "MongoDB", "Cron"],
    relatedNoteSlug: "bigquery-free-tier-10-shopify-apps",
  },
  {
    slug: "chatgpt-product-feed-shopify-app",
    title: "ChatGPT Product Feed Shopify App",
    shortTitle: "ChatGPT Product Feed",
    badge: "Shopify & AI Commerce",
    company: "Webrex",
    period: "2026",
    categories: ["Shopify", "Engineering"],
    summary:
      "End-to-end R&D and bulk catalog feed pipeline surfacing Shopify merchant products in ChatGPT search.",
    impactHighlight: "Multi-market, multi-language CSV feeds via Redis + Cloudflare",
    diagramId: "chatgpt-feed",
    architectureSummary:
      "Shopify Store Catalog (Variants, Markets, Locales) -> Redis Job Queue -> MERN Feed Service -> Cloudflare Storage (Public Feed URL) -> ChatGPT Feed Import + Automated Syncs",
    problem:
      "Merchants wanted their Shopify catalogs discoverable in ChatGPT search, but Shopify stores contain thousands of variants, regional Markets pricing, and localized translations that exceed synchronous API limits and require clean, persistently hosted feed URLs.",
    engineeringDecisions: [
      {
        title: "Led End-to-End R&D & Feed Architecture",
        detail:
          "Spearheaded technical discovery for ChatGPT product feed requirements, translating Shopify catalog structures, variants, availability, and localized storefront data into compliant feed outputs.",
      },
      {
        title: "Redis-Backed Job Queue for Bulk Ingestion",
        detail:
          "Decoupled merchant sync triggers from heavy catalog exports using a Redis queue so large stores process reliably without blocking web workers or hitting Shopify API rate limits.",
      },
      {
        title: "Multi-Market Pricing & Multi-Language Support",
        detail:
          "Built feed transformers that handle Shopify Markets currencies, regional pricing rules, and per-locale product content so international merchants publish accurate localized feeds.",
      },
      {
        title: "Cloudflare Public Feed Hosting & Automated Syncs",
        detail:
          "Published generated feeds to Cloudflare storage for fast, stable public URLs consumed by ChatGPT, paired with automated scheduled refreshes and a Shopify Polaris merchant UI.",
      },
    ],
    outcomes: [
      "Took the product from initial R&D through full-stack MERN and Shopify Polaris implementation.",
      "Enabled automated multi-market, multi-language product feed generation for merchants with complex variant catalogs.",
      "Delivered resilient background generation with Redis queuing and edge-hosted Cloudflare feed URLs.",
    ],
    stack: ["MERN Stack", "Shopify Polaris", "Redis", "Cloudflare", "Cron"],
    relatedNoteSlug: "multi-market-chatgpt-product-feed-pipeline",
  },
  {
    slug: "synto-social-media-saas",
    title: "Synto — Social Media Management SaaS",
    shortTitle: "Synto Social SaaS",
    badge: "Full-Stack SaaS",
    company: "Aipxperts Technolabs",
    period: "2025",
    categories: ["Engineering"],
    summary:
      "Unified multi-platform social dashboard with OAuth 2.0/1.0 integrations, automated scheduling, and Razorpay billing.",
    impactHighlight: "4 social networks unified with rate-limit-aware queues",
    diagramId: "synto",
    architectureSummary:
      "Next.js + Redux Dashboard -> Node.js API & Prisma ORM -> MySQL -> OAuth 2.0/1.0 Token Vault & Scheduling Queues -> Instagram / Facebook / LinkedIn / X + Razorpay Webhooks",
    problem:
      "Marketing teams needed one workspace to connect accounts across four social platforms—each with distinct OAuth flows (OAuth 2.0 and OAuth 1.0a), media constraints, and strict rate limits—while managing subscriptions seamlessly.",
    engineeringDecisions: [
      {
        title: "Unified OAuth 2.0 & OAuth 1.0a Connector Layer",
        detail:
          "Implemented token acquisition, refresh lifecycles, and account state tracking across Instagram, Facebook, LinkedIn, and X behind a consistent backend abstraction.",
      },
      {
        title: "Rate-Limit-Aware Publishing & Scheduling Queues",
        detail:
          "Designed queued post dispatch with automated status monitoring and structured publishing logs so transient platform throttling is surfaced and retried cleanly.",
      },
      {
        title: "Typed Relational Persistence & Razorpay Billing",
        detail:
          "Modeled workspaces, connected social profiles, scheduled posts, and subscription entitlements in MySQL via Prisma ORM with Razorpay payment integration.",
      },
    ],
    outcomes: [
      "Shipped a unified Next.js + Redux workspace for multi-platform publishing and scheduling.",
      "Eliminated manual cross-posting across Instagram, Facebook, LinkedIn, and X with auditable publishing logs.",
      "Integrated end-to-end subscription checkout and plan gating using Razorpay.",
    ],
    stack: [
      "Next.js",
      "Node.js",
      "Redux",
      "Prisma ORM",
      "MySQL",
      "OAuth 2.0",
      "Razorpay",
    ],
  },
  {
    slug: "wagepunch-hrms-microservices",
    title: "WagePunch — HRMS & QuickBooks Microservices",
    shortTitle: "WagePunch HRMS",
    badge: "Backend & Real-Time",
    company: "Aipxperts Technolabs",
    period: "2025",
    categories: ["Engineering"],
    summary:
      "Workforce timesheet and payroll platform with real-time employee tracking and hardened JWT authentication.",
    impactHighlight: "Socket.IO live tracking + hardened JWT token revocation",
    diagramId: "wagepunch",
    architectureSummary:
      "React.js HRMS Portal -> NestJS Microservices & Socket.IO Gateway -> Hardened JWT Auth (HTTP-only Cookies + Blacklist) -> Prisma ORM -> MySQL & QuickBooks Sync",
    problem:
      "Payroll and workforce managers needed accurate live visibility into clocked-in field employees alongside enterprise-grade session security and clean separation across HRMS and QuickBooks services.",
    engineeringDecisions: [
      {
        title: "Modular NestJS Microservices Architecture",
        detail:
          "Built cleanly bounded NestJS services backed by Prisma ORM and MySQL to power timesheet management, employee profiles, and QuickBooks synchronization.",
      },
      {
        title: "Real-Time Live Employee Tracking with Socket.IO",
        detail:
          "Engineered bidirectional WebSocket channels streaming active shift and employee status updates directly into React.js supervisor views without polling overhead.",
      },
      {
        title: "Hardened JWT Session Lifecycle",
        detail:
          "Implemented short-lived access tokens paired with rotating refresh tokens stored in secure HTTP-only cookies, backed by server-side blacklisting and instant token revocation.",
      },
    ],
    outcomes: [
      "Delivered real-time active employee monitoring for HR and operations managers via Socket.IO.",
      "Hardened authentication against XSS token theft and stale session replay via HTTP-only cookies and revocation lists.",
      "Built responsive React.js timesheet and employee management modules integrated with NestJS microservices.",
    ],
    stack: ["NestJS", "React.js", "Socket.IO", "Prisma", "MySQL", "JWT"],
  },
  {
    slug: "kovax-omnichannel-ai-agent",
    title: "Kovax — Omnichannel Voice AI & WhatsApp Agent",
    shortTitle: "Kovax Omnichannel AI",
    badge: "Product & Technical Leadership",
    company: "Webrex",
    period: "2026",
    categories: ["Product", "Shopify"],
    summary:
      "Omnichannel Shopify AI agent (Voice AI, WhatsApp, SMS, Email) for abandoned cart recovery, COD confirmation, and WISMO support.",
    impactHighlight: "Bridged merchants & engineering across Voice AI + WhatsApp",
    diagramId: "kovax",
    architectureSummary:
      "Shopify Store Events (Abandoned Cart, COD Order, WISMO) -> Kovax Orchestration -> Voice AI + WhatsApp + SMS + Email -> Merchant Feedback Loop & Engineering QA",
    problem:
      "E-commerce merchants lose revenue to abandoned carts, unverified Cash-on-Delivery (COD) orders, and repetitive 'Where Is My Order?' (WISMO) tickets. Launching an AI-driven multi-channel product required tight alignment between merchant realities and engineering execution.",
    engineeringDecisions: [
      {
        title: "Cross-Functional Requirements & Merchant Discovery",
        detail:
          "Acted as Junior Project Manager & Technical Support Engineer—translating real Shopify merchant pain points around COD verification, cart recovery, and support scripts into actionable engineering specs.",
      },
      {
        title: "End-to-End Workflow Diagnostics & Release QA",
        detail:
          "Diagnosed multi-channel automation edge cases across Voice AI, WhatsApp, SMS, and Email triggers, validating every release before merchant rollout.",
      },
      {
        title: "Hands-On Merchant Onboarding & Retention",
        detail:
          "Guided merchants through store integration, workflow tuning, and troubleshooting to shorten time-to-value and drive ongoing product adoption.",
      },
    ],
    outcomes: [
      "Aligned product, support, and engineering teams around clear release priorities and reproducible issue diagnostics.",
      "Supported merchant workflows across Voice AI, WhatsApp, SMS, and Email for cart recovery, COD confirmation, and WISMO automation.",
      "Strengthened merchant onboarding and retention through responsive technical ownership.",
    ],
    stack: [
      "Product Management",
      "Technical Support",
      "Shopify",
      "Voice AI",
      "WhatsApp Automation",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}
