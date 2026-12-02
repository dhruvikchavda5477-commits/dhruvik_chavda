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
      "How I Kept BigQuery Under the Free Tier Across 10 Production Shopify Apps",
    subtitle:
      "Literal _TABLE_SUFFIX partition pruning, nightly MongoDB caching, 500 MB query caps, and INFORMATION_SCHEMA billing audits.",
    category: "Data Engineering",
    readTime: "4 min read",
    date: "2026",
    keyMetric: "~0.001 TiB/day billed",
    tags: ["BigQuery", "GA4", "SQL", "MongoDB", "Cost Optimization"],
    relatedProjectSlug: "ga4-bigquery-analytics-pipeline",
    summary:
      "How we unified GA4 daily and streaming exports for 10 live Shopify apps into fast admin dashboards and 30-minute install attribution—while keeping BigQuery spend at ~0.001 TiB/day.",
    sections: [
      {
        heading: "1. The Hidden Cost Trap in GA4 Wildcard Tables",
        paragraphs: [
          "Google Analytics 4 exports daily events into sharded BigQuery tables named events_YYYYMMDD alongside real-time events_intraday_YYYYMMDD tables. When an admin dashboard queries events_* across 10 production Shopify apps, a seemingly innocent parameterized predicate on _TABLE_SUFFIX can defeat BigQuery's static partition pruning.",
          "Instead of scanning just the last 7 or 30 days, BigQuery falls back to scanning every historical shard—turning a few megabytes into a ~150 GB scan per dashboard call. Multiply that by a team refreshing KPIs throughout the day and free-tier quotas vanish within hours.",
        ],
      },
      {
        heading: "2. Literal _TABLE_SUFFIX Bounds + Strict Validation",
        paragraphs: [
          "To guarantee BigQuery prunes shards before execution, we generate strictly validated YYYYMMDD date literals in Node.js (regex-verified to 8 digits so SQL injection is impossible) and inline them directly into the _TABLE_SUFFIX BETWEEN clause.",
        ],
        codeSnippet: {
          language: "sql",
          caption:
            "Pruned wildcard query with CTEs, UNNEST, REGEXP_EXTRACT, and literal shard bounds",
          code: `WITH listing_events AS (
  SELECT
    event_timestamp,
    user_pseudo_id,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'page_location') AS page_location,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'search_term') AS search_term
  FROM \`analytics_project.analytics_dataset.events_*\`
  WHERE _TABLE_SUFFIX BETWEEN '20260101' AND '20260131'
)
SELECT
  REGEXP_EXTRACT(page_location, r'surface_type=([^&]+)') AS surface_type,
  COUNT(*) AS listing_clicks
FROM listing_events
GROUP BY surface_type
ORDER BY listing_clicks DESC;`,
        },
      },
      {
        heading: "3. Separating Live Ingestion from Dashboard Reads",
        paragraphs: [
          "Even pruned BigQuery queries shouldn't run on every dashboard page refresh. We split the workload into two predictable Node.js cron pipelines backed by MongoDB:",
        ],
        bullets: [
          "30-Minute Install-Attribution Cron: Queries only the narrow recent intraday/daily window using window functions and CTEs to match Shopify app installs against App Store listing clicks, writing attribution records to MongoDB.",
          "03:00 IST Nightly Cache (DashboardCache): Pre-aggregates app KPIs, top 100 search keywords, and surface breakdowns into MongoDB documents so the admin UI reads cached JSON in milliseconds.",
          "Hard 500 MB maximumBytesBilled Guardrail: Every BigQuery job request passes maximumBytesBilled: '524288000', ensuring a regression fails fast rather than running up a surprise cloud bill.",
        ],
      },
      {
        heading: "4. Continuous Verification with INFORMATION_SCHEMA",
        paragraphs: [
          "Cost control only sticks when you measure it. We run periodic audits against region-us.INFORMATION_SCHEMA.JOBS_BY_PROJECT to inspect total_bytes_billed by query label and cron job.",
          "With literal partition pruning, narrow attribution windows, MongoDB caching, and the 500 MB cap working together, total BigQuery processing stays at ~0.001 TiB/day across all 10 production Shopify apps—well inside the free tier.",
        ],
      },
    ],
  },
  {
    slug: "multi-market-chatgpt-product-feed-pipeline",
    title:
      "Designing a Multi-Market ChatGPT Product Feed Pipeline with Redis & Cloudflare",
    subtitle:
      "Bulk Shopify catalog ingestion, variant/market/locale CSV mapping, edge URL delivery, and weekly cron reliability.",
    category: "Shopify & AI Commerce",
    readTime: "4 min read",
    date: "2026",
    keyMetric: "Multi-market & multi-language feeds",
    tags: ["Shopify", "Redis", "Cloudflare", "MERN", "Polaris"],
    relatedProjectSlug: "chatgpt-product-feed-shopify-app",
    summary:
      "Architectural lessons from leading R&D and building a production Shopify app that turns complex multi-market catalogs into edge-hosted CSV feeds for ChatGPT product discovery.",
    sections: [
      {
        heading: "1. Why Synchronous Feed Generation Breaks on Real Stores",
        paragraphs: [
          "Surfacing Shopify catalogs inside ChatGPT search sounds straightforward until you encounter real merchant stores: thousands of products multiplied by size/color variants, distinct Shopify Markets currencies, regional pricing adjustments, and translated titles and descriptions across locales.",
          "Trying to fetch, transform, and stream a multi-market CSV inside a standard HTTP request quickly runs into Shopify API rate limits, request timeouts, and memory spikes.",
        ],
      },
      {
        heading: "2. Decoupling Ingestion with a Redis Request Queue",
        paragraphs: [
          "We architected the MERN backend around a Redis-backed request queue. When a merchant triggers a feed generation from the Shopify Polaris admin—or when the weekly cron scheduler kicks off—the API enqueues a scoped sync job and responds immediately.",
        ],
        bullets: [
          "Bulk Catalog Ingestion: Workers pull merchant products, variants, inventory status, and media references cleanly without overloading Shopify's rate buckets.",
          "Deterministic Variant Expansion: Each sellable variant maps to a valid row with canonical SKU, parent group ID, variant attributes, pricing, and deep-linked product URL.",
          "Multi-Market & Multi-Language Resolution: For stores selling internationally, the generator resolves Shopify Markets pricing and per-locale copy so each market receives an accurate, localized CSV.",
        ],
      },
      {
        heading: "3. Stable Public Feed URLs via Cloudflare + Weekly Crons",
        paragraphs: [
          "External AI crawlers and feed importers expect fast, reliable HTTPS URLs that don't spin up application servers on every fetch. Once a CSV feed finishes generating, the worker publishes it to Cloudflare storage and updates the merchant's public feed URL inside the Polaris dashboard.",
          "A weekly cron schedule re-enqueues active stores through the same Redis pipeline—keeping pricing, stock availability, and newly launched SKUs automatically fresh with zero merchant intervention.",
        ],
        codeSnippet: {
          language: "text",
          caption: "End-to-end feed generation & delivery flow",
          code: `Shopify Store Catalog (Variants · Markets · Locales)
        │
        ▼
Redis Request Queue (throttled & retryable jobs)
        │
        ▼
MERN Feed Generator (normalized multi-market CSV)
        │
        ▼
Cloudflare Storage (fast, stable public Feed URL)
        │
        ▼
ChatGPT Feed Import  ◄── Weekly Cron Sync`,
        },
      },
    ],
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return engineeringNotes.find((note) => note.slug === slug);
}
