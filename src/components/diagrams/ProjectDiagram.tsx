import type { ProjectDiagramId } from "@/data/portfolio";
import { BigQueryDiagram } from "./BigQueryDiagram";
import { ChatGPTFeedDiagram } from "./ChatGPTFeedDiagram";

interface LinearFlowNode {
  tag: string;
  title: string;
  sub: string;
  accent?: "emerald" | "blue";
}

function LinearArchitectureDiagram({
  id,
  label,
  nodes,
}: {
  id: string;
  label: string;
  nodes: [LinearFlowNode, LinearFlowNode, LinearFlowNode, LinearFlowNode];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-border bg-[var(--diagram-bg)] p-3 sm:p-4">
      <svg
        viewBox="0 0 740 124"
        className="w-full min-w-[560px] h-auto block"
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
          const x = 14 + index * 184;
          const fill =
            node.accent === "emerald"
              ? "var(--diagram-accent-soft)"
              : node.accent === "blue"
                ? "var(--diagram-blue-soft)"
                : "var(--diagram-node)";
          const stroke =
            node.accent === "emerald"
              ? "var(--diagram-accent)"
              : node.accent === "blue"
                ? "var(--diagram-blue)"
                : "var(--diagram-border)";
          const tagColor =
            node.accent === "emerald"
              ? "var(--diagram-accent)"
              : node.accent === "blue"
                ? "var(--diagram-blue)"
                : "var(--muted-foreground)";

          return (
            <g key={node.tag}>
              <rect
                x={x}
                y="18"
                width="160"
                height="86"
                rx="10"
                fill={fill}
                stroke={stroke}
                strokeWidth={node.accent ? "1.35" : "1.2"}
              />
              <text
                x={x + 12}
                y="40"
                fill={tagColor}
                fontSize="9.5"
                fontWeight={node.accent ? "600" : "500"}
                fontFamily="var(--font-mono)"
              >
                {node.tag}
              </text>
              <text
                x={x + 12}
                y="62"
                fill="var(--foreground)"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {node.title}
              </text>
              <text
                x={x + 12}
                y="82"
                fill="var(--muted-foreground)"
                fontSize="10.5"
                fontFamily="var(--font-sans)"
              >
                {node.sub}
              </text>
              {index < nodes.length - 1 && (
                <line
                  x1={x + 160}
                  y1="61"
                  x2={x + 180}
                  y2="61"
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
      return <BigQueryDiagram />;
    case "chatgpt-feed":
      return <ChatGPTFeedDiagram />;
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
