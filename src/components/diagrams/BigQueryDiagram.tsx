export function BigQueryDiagram() {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-border bg-[var(--diagram-bg)] p-3 sm:p-4">
      <svg
        viewBox="0 0 740 248"
        className="w-full min-w-[540px] h-auto block"
        role="img"
        aria-label="Architecture diagram: Shopify App Store Listing to GA4 to BigQuery with literal partition pruning to Node.js Crons to MongoDB DashboardCache to Admin Dashboard"
      >
        <defs>
          <marker
            id="bq-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-arrow)" />
          </marker>
        </defs>

        {/* Row 1: Ingestion */}
        <g>
          <rect
            x="16"
            y="18"
            width="206"
            height="78"
            rx="10"
            fill="var(--diagram-node)"
            stroke="var(--diagram-border)"
            strokeWidth="1.25"
          />
          <text
            x="30"
            y="40"
            fill="var(--muted-foreground)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            01 · SOURCE
          </text>
          <text
            x="30"
            y="60"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Shopify App Store
          </text>
          <text
            x="30"
            y="78"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            10 App Listings &amp; Clicks
          </text>
        </g>

        <line
          x1="222"
          y1="57"
          x2="262"
          y2="57"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd="url(#bq-arrow)"
        />

        <g>
          <rect
            x="266"
            y="18"
            width="206"
            height="78"
            rx="10"
            fill="var(--diagram-node)"
            stroke="var(--diagram-border)"
            strokeWidth="1.25"
          />
          <text
            x="280"
            y="40"
            fill="var(--muted-foreground)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            02 · TELEMETRY
          </text>
          <text
            x="280"
            y="60"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Google Analytics 4
          </text>
          <text
            x="280"
            y="78"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Daily + Streaming Exports
          </text>
        </g>

        <line
          x1="472"
          y1="57"
          x2="512"
          y2="57"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd="url(#bq-arrow)"
        />

        <g>
          <rect
            x="516"
            y="18"
            width="208"
            height="78"
            rx="10"
            fill="var(--diagram-accent-soft)"
            stroke="var(--diagram-accent)"
            strokeWidth="1.4"
          />
          <text
            x="530"
            y="40"
            fill="var(--diagram-accent)"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            03 · WAREHOUSE (~0.001 TiB/d)
          </text>
          <text
            x="530"
            y="60"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Google BigQuery
          </text>
          <text
            x="530"
            y="78"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            events_* · 500 MB cap
          </text>
        </g>

        {/* Connector down from BigQuery to Node.js Crons */}
        <path
          d="M 620 96 L 620 120 L 620 144"
          fill="none"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd="url(#bq-arrow)"
        />

        {/* Row 2: Processing & Serving (Right to Left flow) */}
        <g>
          <rect
            x="516"
            y="148"
            width="208"
            height="82"
            rx="10"
            fill="var(--diagram-node)"
            stroke="var(--diagram-border)"
            strokeWidth="1.25"
          />
          <text
            x="530"
            y="170"
            fill="var(--muted-foreground)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            04 · NODE.JS CRONS
          </text>
          <text
            x="530"
            y="190"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Attribution &amp; Rollups
          </text>
          <text
            x="530"
            y="208"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            30m Joins · 03:00 IST Cache
          </text>
        </g>

        <line
          x1="516"
          y1="189"
          x2="476"
          y2="189"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd="url(#bq-arrow)"
        />

        <g>
          <rect
            x="266"
            y="148"
            width="206"
            height="82"
            rx="10"
            fill="var(--diagram-blue-soft)"
            stroke="var(--diagram-blue)"
            strokeWidth="1.35"
          />
          <text
            x="280"
            y="170"
            fill="var(--diagram-blue)"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            05 · CACHE LAYER
          </text>
          <text
            x="280"
            y="190"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            MongoDB Cache
          </text>
          <text
            x="280"
            y="208"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            DashboardCache + Installs
          </text>
        </g>

        <line
          x1="266"
          y1="189"
          x2="226"
          y2="189"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd="url(#bq-arrow)"
        />

        <g>
          <rect
            x="16"
            y="148"
            width="206"
            height="82"
            rx="10"
            fill="var(--diagram-node)"
            stroke="var(--diagram-border)"
            strokeWidth="1.25"
          />
          <text
            x="30"
            y="170"
            fill="var(--muted-foreground)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            06 · CONSUMPTION
          </text>
          <text
            x="30"
            y="190"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Admin Dashboard
          </text>
          <text
            x="30"
            y="208"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            KPIs, Top 100 Keywords, Live
          </text>
        </g>
      </svg>
    </div>
  );
}
