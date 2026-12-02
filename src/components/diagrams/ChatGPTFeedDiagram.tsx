export function ChatGPTFeedDiagram() {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-border bg-[var(--diagram-bg)] p-3 sm:p-4">
      <svg
        viewBox="0 0 740 248"
        className="w-full min-w-[540px] h-auto block"
        role="img"
        aria-label="Architecture diagram: Shopify Store Catalog to Redis Request Queue to MERN Feed Generator to Cloudflare Storage to ChatGPT Feed Import with Weekly Cron Sync"
      >
        <defs>
          <marker
            id="feed-arrow"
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

        {/* Row 1 */}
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
            01 · CATALOG SOURCE
          </text>
          <text
            x="30"
            y="60"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Shopify Store Catalog
          </text>
          <text
            x="30"
            y="78"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Variants · Markets · Locales
          </text>
        </g>

        <line
          x1="222"
          y1="57"
          x2="262"
          y2="57"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd="url(#feed-arrow)"
        />

        <g>
          <rect
            x="266"
            y="18"
            width="206"
            height="78"
            rx="10"
            fill="var(--diagram-blue-soft)"
            stroke="var(--diagram-blue)"
            strokeWidth="1.35"
          />
          <text
            x="280"
            y="40"
            fill="var(--diagram-blue)"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            02 · ASYNC BUFFER
          </text>
          <text
            x="280"
            y="60"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Redis Request Queue
          </text>
          <text
            x="280"
            y="78"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Bulk Jobs &amp; Rate Control
          </text>
        </g>

        <line
          x1="472"
          y1="57"
          x2="512"
          y2="57"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd="url(#feed-arrow)"
        />

        <g>
          <rect
            x="516"
            y="18"
            width="208"
            height="78"
            rx="10"
            fill="var(--diagram-node)"
            stroke="var(--diagram-border)"
            strokeWidth="1.25"
          />
          <text
            x="530"
            y="40"
            fill="var(--muted-foreground)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            03 · TRANSFORMER
          </text>
          <text
            x="530"
            y="60"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            MERN Feed Generator
          </text>
          <text
            x="530"
            y="78"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Multi-Market CSV Mapping
          </text>
        </g>

        {/* Connector down */}
        <path
          d="M 620 96 L 620 144"
          fill="none"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd="url(#feed-arrow)"
        />

        {/* Row 2 */}
        <g>
          <rect
            x="516"
            y="148"
            width="208"
            height="82"
            rx="10"
            fill="var(--diagram-accent-soft)"
            stroke="var(--diagram-accent)"
            strokeWidth="1.4"
          />
          <text
            x="530"
            y="170"
            fill="var(--diagram-accent)"
            fontSize="10"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            04 · EDGE HOSTING
          </text>
          <text
            x="530"
            y="190"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Cloudflare Storage
          </text>
          <text
            x="530"
            y="208"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Persistent Public Feed URLs
          </text>
        </g>

        <line
          x1="516"
          y1="189"
          x2="476"
          y2="189"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd="url(#feed-arrow)"
        />

        <g>
          <rect
            x="266"
            y="148"
            width="206"
            height="82"
            rx="10"
            fill="var(--diagram-node)"
            stroke="var(--diagram-border)"
            strokeWidth="1.25"
          />
          <text
            x="280"
            y="170"
            fill="var(--muted-foreground)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            05 · AI DISCOVERY
          </text>
          <text
            x="280"
            y="190"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            ChatGPT Feed Import
          </text>
          <text
            x="280"
            y="208"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Merchant Products in Search
          </text>
        </g>

        <line
          x1="266"
          y1="189"
          x2="226"
          y2="189"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#feed-arrow)"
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
            06 · AUTOMATION &amp; UI
          </text>
          <text
            x="30"
            y="190"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Polaris + Weekly Cron
          </text>
          <text
            x="30"
            y="208"
            fill="var(--muted-foreground)"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Scheduled Re-Syncs &amp; Status
          </text>
        </g>
      </svg>
    </div>
  );
}
