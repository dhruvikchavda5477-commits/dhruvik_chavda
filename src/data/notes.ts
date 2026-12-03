export interface EngineeringNoteSection {
  heading: string;
  paragraphs: string[];
  codeSnippet?: {
    language: string;
    caption: string;
    code: string;
  };
  bullets?: string[];
}

export interface EngineeringNote {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  date: string;
  keyMetric: string;
  tags: string[];
  relatedProjectSlug: string;
  summary: string;
  sections: EngineeringNoteSection[];
}

export const engineeringNotes: EngineeringNote[] = [
  {
    slug: "bigquery-free-tier-10-shopify-apps",
    title:
      "Keeping BigQuery Under the Free Tier Across 10 Production Shopify Apps",
    subtitle:
      "Architectural lessons from unifying multi-app analytics, preventing runaway scan costs, and serving fast internal dashboards.",
    category: "Data Engineering",
    readTime: "3 min read",
    date: "2026",
    keyMetric: "~0.001 TiB/day billed",
    tags: ["BigQuery", "GA4", "Data Engineering", "MongoDB", "Cost Optimization"],
    relatedProjectSlug: "ga4-bigquery-analytics-pipeline",
    summary:
      "How I unified GA4 analytics and install attribution across 10 live Shopify apps into fast internal dashboards—while keeping total BigQuery spend at ~0.001 TiB/day.",
    sections: [
      {
        heading: "1. The Multi-App Visibility & Cost Challenge",
        paragraphs: [
          "Managing 10 production Shopify apps meant analytics were scattered across properties, with no unified way to connect App Store discovery activity to real merchant installs.",
          "At the same time, querying raw GA4 warehouse exports directly from admin dashboards creates a serious cost trap: unpruned wildcard queries across historical shards can easily scan ~150 GB on a single dashboard refresh—burning through free-tier quotas within hours.",
        ],
      },
      {
        heading: "2. Partition-Aware Query Architecture",
        paragraphs: [
          "The first priority was designing every analytical query around strict date-window boundaries so BigQuery's static partition pruning always kicks in before execution.",
          "By constraining scans to only the relevant recent window instead of full historical exports, we eliminated accidental multi-hundred-gigabyte scans while preserving accurate multi-app reporting.",
        ],
      },
      {
        heading: "3. Decoupling Warehouse Processing from Dashboard Reads",
        paragraphs: [
          "Even well-pruned warehouse queries shouldn't run on every admin page load. We separated background data processing from dashboard reads using scheduled Node.js pipelines and MongoDB:",
        ],
        bullets: [
          "Scheduled Attribution Pipeline: Recurring background jobs correlate recent App Store activity with merchant installs and persist normalized attribution records in MongoDB.",
          "Pre-Aggregated Caching Layer: Scheduled rollups pre-compute core app KPIs, top search keywords, and traffic breakdowns into MongoDB so admin views load in milliseconds without hitting BigQuery directly.",
          "Strict Query Cost Guardrails: Every warehouse job runs with a hard per-query byte limit so unexpected regressions fail fast instead of triggering a surprise cloud bill.",
        ],
      },
      {
        heading: "4. Measuring & Sustaining Free-Tier Spend",
        paragraphs: [
          "Cost discipline only holds when you monitor it continuously. Periodic job-level billing audits verify that each scheduled workload stays within its expected scan budget.",
          "With partition-aware querying, background pre-aggregation, and hard cost guardrails working together, total BigQuery processing stays at ~0.001 TiB/day across all 10 production Shopify apps—comfortably inside the free tier.",
        ],
      },
    ],
  },
  {
    slug: "multi-market-chatgpt-product-feed-pipeline",
    title:
      "Designing a Multi-Market ChatGPT Product Feed Pipeline with Redis & Cloudflare",
    subtitle:
      "High-level architecture for bulk Shopify catalog ingestion, multi-market localization, edge URL delivery, and automated syncs.",
    category: "Shopify & AI Commerce",
    readTime: "3 min read",
    date: "2026",
    keyMetric: "Multi-market & multi-language feeds",
    tags: ["Shopify", "Redis", "Cloudflare", "MERN", "Polaris"],
    relatedProjectSlug: "chatgpt-product-feed-shopify-app",
    summary:
      "Architectural overview of leading R&D and building a production Shopify app that transforms complex multi-market catalogs into reliable, edge-hosted product feeds for ChatGPT discovery.",
    sections: [
      {
        heading: "1. Why Synchronous Feed Generation Breaks on Real Stores",
        paragraphs: [
          "Making Shopify catalogs discoverable in AI shopping experiences sounds straightforward until you deal with real merchant stores: thousands of products with multiple variants, distinct Shopify Markets currencies, regional pricing rules, and translated storefronts across locales.",
          "Trying to fetch, normalize, and serve a full multi-market catalog feed inside a standard request quickly runs into API rate limits, timeouts, and memory spikes.",
        ],
      },
      {
        heading: "2. Decoupling Catalog Processing with Redis",
        paragraphs: [
          "We architected the MERN backend around an asynchronous Redis-backed job queue. Whenever a merchant triggers a sync from the Shopify Polaris admin—or a scheduled refresh runs—the API enqueues a background job and responds immediately.",
        ],
        bullets: [
          "Rate-Safe Bulk Ingestion: Background workers pull merchant products, variants, and inventory status cleanly without exhausting Shopify's API rate limits.",
          "Multi-Variant & Multi-Market Normalization: Feed transformers handle complex product variants alongside Shopify Markets pricing and per-locale store copy so each region receives an accurate localized feed.",
          "Embedded Merchant Controls: Merchants manage feed generation and monitor sync status directly inside a native Shopify Polaris interface.",
        ],
      },
      {
        heading: "3. Edge Delivery & Automated Freshness",
        paragraphs: [
          "External AI crawlers and feed importers need fast, reliable HTTPS URLs that don't load application servers on every fetch. Completed feeds are published to Cloudflare storage to provide stable, edge-cached public URLs.",
          "Automated recurring syncs re-queue active stores through the same background pipeline so pricing, stock availability, and newly launched products stay continuously up to date with zero manual effort.",
        ],
        codeSnippet: {
          language: "text",
          caption: "High-level feed generation & delivery flow",
          code: `Shopify Store Catalog (Variants · Markets · Locales)
        │
        ▼
Redis Job Queue (async, rate-safe processing)
        │
        ▼
MERN Feed Service (normalized multi-market feeds)
        │
        ▼
Cloudflare Storage (fast, stable public Feed URL)
        │
        ▼
ChatGPT Feed Import  ◄── Automated Scheduled Sync`,
        },
      },
    ],
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return engineeringNotes.find((note) => note.slug === slug);
}
