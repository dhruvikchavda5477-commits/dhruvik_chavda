import type { ProjectDiagramId } from "@/data/portfolio";

interface DiagramNode {
  tag: string;
  title: string;
  sub: string;
  accent?: "emerald" | "blue";
}

function getNodeColors(accent?: "emerald" | "blue") {
  if (accent === "emerald") {
    return {
      fill: "var(--diagram-accent-soft)",
      stroke: "var(--diagram-accent)",
      tagColor: "var(--diagram-accent)",
    };
  }
  if (accent === "blue") {
    return {
      fill: "var(--diagram-blue-soft)",
      stroke: "var(--diagram-blue)",
      tagColor: "var(--diagram-blue)",
    };
  }
  return {
    fill: "var(--diagram-node)",
    stroke: "var(--diagram-border)",
    tagColor: "var(--muted-foreground)",
  };
}

function TwoRowArchitectureDiagram({
  id,
  label,
  topRow,
  bottomRow,
  dashedLastArrow = false,
}: {
  id: string;
  label: string;
  topRow: [DiagramNode, DiagramNode, DiagramNode];
  bottomRow: [DiagramNode, DiagramNode, DiagramNode];
  dashedLastArrow?: boolean;
}) {
  const xPositions = [16, 290, 564] as const;
  const boxWidth = 240;

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-border bg-[var(--diagram-bg)] p-3 sm:p-4">
      <svg
        viewBox="0 0 820 252"
        className="block h-auto w-full min-w-[600px]"
        role="img"
        aria-label={label}
      >
        <defs>
          <marker
            id={`arrow-${id}`}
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

        {/* Row 1: Left to Right */}
        {topRow.map((node, index) => {
          const x = xPositions[index];
          const { fill, stroke, tagColor } = getNodeColors(node.accent);

          return (
            <g key={node.tag}>
              <rect
                x={x}
                y="18"
                width={boxWidth}
                height="80"
                rx="10"
                fill={fill}
                stroke={stroke}
                strokeWidth={node.accent ? "1.35" : "1.25"}
              />
              <text
                x={x + 16}
                y="41"
                fill={tagColor}
                fontSize="10"
                fontWeight={node.accent ? "600" : "500"}
                fontFamily="var(--font-mono)"
              >
                {node.tag}
              </text>
              <text
                x={x + 16}
                y="62"
                fill="var(--foreground)"
                fontSize="13.5"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {node.title}
              </text>
              <text
                x={x + 16}
                y="81"
                fill="var(--muted-foreground)"
                fontSize="11"
                fontFamily="var(--font-sans)"
              >
                {node.sub}
              </text>
              {index < 2 && (
                <line
                  x1={x + boxWidth}
                  y1="58"
                  x2={xPositions[index + 1] - 4}
                  y2="58"
                  stroke="var(--diagram-arrow)"
                  strokeWidth="1.5"
                  markerEnd={`url(#arrow-${id})`}
                />
              )}
            </g>
          );
        })}

        {/* Vertical connector: Row 1 right box -> Row 2 right box */}
        <path
          d="M 684 98 L 684 146"
          fill="none"
          stroke="var(--diagram-arrow)"
          strokeWidth="1.5"
          markerEnd={`url(#arrow-${id})`}
        />

        {/* Row 2: Right to Left (bottomRow[0] is rightmost, bottomRow[2] is leftmost) */}
        {bottomRow.map((node, index) => {
          const colIndex = 2 - index;
          const x = xPositions[colIndex];
          const { fill, stroke, tagColor } = getNodeColors(node.accent);
          const isLastConnector = index === 1;

          return (
            <g key={node.tag}>
              <rect
                x={x}
                y="150"
                width={boxWidth}
                height="84"
                rx="10"
                fill={fill}
                stroke={stroke}
                strokeWidth={node.accent ? "1.35" : "1.25"}
              />
              <text
                x={x + 16}
                y="173"
                fill={tagColor}
                fontSize="10"
                fontWeight={node.accent ? "600" : "500"}
                fontFamily="var(--font-mono)"
              >
                {node.tag}
              </text>
              <text
                x={x + 16}
                y="194"
                fill="var(--foreground)"
                fontSize="13.5"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {node.title}
              </text>
              <text
                x={x + 16}
                y="213"
                fill="var(--muted-foreground)"
                fontSize="11"
                fontFamily="var(--font-sans)"
              >
                {node.sub}
              </text>
              {index < 2 && (
                <line
                  x1={x}
                  y1="192"
                  x2={xPositions[colIndex - 1] + boxWidth + 4}
                  y2="192"
                  stroke="var(--diagram-arrow)"
                  strokeWidth="1.5"
                  strokeDasharray={
                    dashedLastArrow && isLastConnector ? "4 3" : undefined
                  }
                  markerEnd={`url(#arrow-${id})`}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function LinearArchitectureDiagram({
  id,
  label,
  nodes,
}: {
  id: string;
  label: string;
  nodes: [DiagramNode, DiagramNode, DiagramNode, DiagramNode];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-border bg-[var(--diagram-bg)] p-3 sm:p-4">
      <svg
        viewBox="0 0 840 128"
        className="block h-auto w-full min-w-[620px]"
        role="img"
        aria-label={label}
      >
        <defs>
          <marker
            id={`arrow-${id}`}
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

        {nodes.map((node, index) => {
          const x = 14 + index * 209;
          const { fill, stroke, tagColor } = getNodeColors(node.accent);

          return (
            <g key={node.tag}>
              <rect
                x={x}
                y="18"
                width="184"
                height="90"
                rx="10"
                fill={fill}
                stroke={stroke}
                strokeWidth={node.accent ? "1.35" : "1.2"}
              />
              <text
                x={x + 14}
                y="42"
                fill={tagColor}
                fontSize="9.5"
                fontWeight={node.accent ? "600" : "500"}
                fontFamily="var(--font-mono)"
              >
                {node.tag}
              </text>
              <text
                x={x + 14}
                y="64"
                fill="var(--foreground)"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {node.title}
              </text>
              <text
                x={x + 14}
                y="84"
                fill="var(--muted-foreground)"
                fontSize="10.5"
                fontFamily="var(--font-sans)"
              >
                {node.sub}
              </text>
              {index < nodes.length - 1 && (
                <line
                  x1={x + 184}
                  y1="63"
                  x2={x + 205}
                  y2="63"
                  stroke="var(--diagram-arrow)"
                  strokeWidth="1.5"
                  markerEnd={`url(#arrow-${id})`}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ProjectDiagram({ diagramId }: { diagramId: ProjectDiagramId }) {
  switch (diagramId) {
    case "bigquery":
      return (
        <TwoRowArchitectureDiagram
          id="bigquery"
          label="Architecture diagram: Shopify App Store to GA4 to BigQuery with partition-pruned queries to Scheduled Node.js Jobs to MongoDB Cache to Admin Dashboard"
          topRow={[
            {
              tag: "01 · SOURCE",
              title: "Shopify App Store",
              sub: "10 App Listings & Clicks",
            },
            {
              tag: "02 · TELEMETRY",
              title: "Google Analytics 4",
              sub: "Daily + Streaming Exports",
            },
            {
              tag: "03 · WAREHOUSE (~0.001 TiB/d)",
              title: "Google BigQuery",
              sub: "Pruned Shards · Cost Cap",
              accent: "emerald",
            },
          ]}
          bottomRow={[
            {
              tag: "04 · BACKGROUND JOBS",
              title: "Attribution & Rollups",
              sub: "Scheduled Attribution & Cache",
            },
            {
              tag: "05 · CACHE LAYER",
              title: "MongoDB Cache",
              sub: "Cached KPIs & Installs",
              accent: "blue",
            },
            {
              tag: "06 · CONSUMPTION",
              title: "Admin Dashboard",
              sub: "KPIs, Keywords & Active Users",
            },
          ]}
        />
      );
    case "chatgpt-feed":
      return (
        <TwoRowArchitectureDiagram
          id="chatgpt-feed"
          label="Architecture diagram: Shopify Store Catalog to Redis Job Queue to MERN Feed Service to Cloudflare Storage to ChatGPT Feed Import with Automated Syncs"
          dashedLastArrow
          topRow={[
            {
              tag: "01 · CATALOG SOURCE",
              title: "Shopify Store Catalog",
              sub: "Variants · Markets · Locales",
            },
            {
              tag: "02 · ASYNC BUFFER",
              title: "Redis Job Queue",
              sub: "Bulk Jobs & Rate Control",
              accent: "blue",
            },
            {
              tag: "03 · TRANSFORMER",
              title: "MERN Feed Service",
              sub: "Multi-Market Localization",
            },
          ]}
          bottomRow={[
            {
              tag: "04 · EDGE HOSTING",
              title: "Cloudflare Storage",
              sub: "Persistent Public Feed URLs",
              accent: "emerald",
            },
            {
              tag: "05 · AI DISCOVERY",
              title: "ChatGPT Feed Import",
              sub: "Merchant Products in Search",
            },
            {
              tag: "06 · AUTOMATION & UI",
              title: "Polaris + Auto Sync",
              sub: "Scheduled Re-Syncs & Status",
            },
          ]}
        />
      );
    case "synto":
      return (
        <LinearArchitectureDiagram
          id="synto"
          label="Synto architecture: Next.js Workspace to Node.js API & Prisma/MySQL to OAuth 2.0/1.0 Scheduling Queues to Social Networks and Razorpay"
          nodes={[
            {
              tag: "01 · CLIENT",
              title: "Next.js + Redux",
              sub: "Unified Social UI",
            },
            {
              tag: "02 · CORE API",
              title: "Node.js + Prisma",
              sub: "MySQL & Razorpay",
              accent: "blue",
            },
            {
              tag: "03 · DISPATCH",
              title: "Rate-Aware Queue",
              sub: "OAuth 2.0 / 1.0a",
              accent: "emerald",
            },
            {
              tag: "04 · CHANNELS",
              title: "IG · FB · LI · X",
              sub: "Status & Publish Logs",
            },
          ]}
        />
      );
    case "wagepunch":
      return (
        <LinearArchitectureDiagram
          id="wagepunch"
          label="WagePunch architecture: React.js HRMS to NestJS Microservices & JWT Auth to Socket.IO Real-Time Gateway to Prisma MySQL & QuickBooks"
          nodes={[
            {
              tag: "01 · PORTAL",
              title: "React.js HRMS",
              sub: "Timesheets & Live Map",
            },
            {
              tag: "02 · AUTH GUARD",
              title: "Hardened JWT",
              sub: "HTTP-Only + Blacklist",
              accent: "emerald",
            },
            {
              tag: "03 · SERVICES",
              title: "NestJS + Socket.IO",
              sub: "Live Active Tracking",
              accent: "blue",
            },
            {
              tag: "04 · DATA & PAY",
              title: "Prisma + MySQL",
              sub: "QuickBooks Sync",
            },
          ]}
        />
      );
    case "kovax":
      return (
        <LinearArchitectureDiagram
          id="kovax"
          label="Kovax architecture: Shopify Store Events to Omnichannel Orchestration to Voice AI, WhatsApp, SMS & Email to Merchant Feedback & QA"
          nodes={[
            {
              tag: "01 · TRIGGERS",
              title: "Shopify Events",
              sub: "Cart · COD · WISMO",
            },
            {
              tag: "02 · WORKFLOWS",
              title: "Kovax AI Agent",
              sub: "Automated Recovery",
              accent: "blue",
            },
            {
              tag: "03 · CHANNELS",
              title: "Voice & WhatsApp",
              sub: "Plus SMS & Email",
              accent: "emerald",
            },
            {
              tag: "04 · OWNERSHIP",
              title: "PM & Tech Support",
              sub: "QA, Onboarding, Fixes",
            },
          ]}
        />
      );
  }
}
