"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const AGENTS = [
  { name: "Codex", logo: "/logos/openai.svg", alt: "OpenAI Codex logo" },
  { name: "Claude Code", logo: "/logos/claude.svg", alt: "Claude Code logo" },
  { name: "Cursor", logo: "/logos/cursor.svg", alt: "Cursor logo" },
  {
    name: "Antigravity",
    logo: "/logos/antigravity.svg",
    alt: "Google Antigravity logo",
  },
  {
    name: "MCP Clients",
    logo: "/logos/mcp.svg",
    alt: "Model Context Protocol logo",
  },
] as const;

export function IntegrationsDiagram() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-12 lg:gap-16 items-center">
      <div>
        <p className="type-eyebrow mb-4">Agent integrations</p>
        <h2 className="type-section text-[#FAFAFA]">
          Your agent builds. Unbreak verifies.
        </h2>
        <p className="type-body mt-5 max-w-[44ch]">
          Unbreak already works alongside any coding agent via the CLI. A
          planned MCP integration will expose baseline checks and structured
          regression reports directly to compatible clients.
        </p>
        <p className="mt-4 font-mono text-[12.5px] text-[#FBBF24]">
          Status: Planned / pending verification — no official partnerships claimed.
        </p>
        <Link
          href="/docs/integrations"
          className="mt-7 link-underline text-[14.5px] font-medium text-[#FAFAFA]"
        >
          Integration roadmap
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Animated Architecture Visualization */}
      <div className="bg-[#111111] border border-[#262626] rounded-[3px] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#262626] font-mono text-[11.5px] text-[#9E9EA8]">
          <span>planned MCP architecture</span>
          <span className="text-[#FBBF24]">local-only boundary</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_72px_1fr] gap-5 sm:gap-0 items-center">
          {/* Left: Intended coding agents with authentic monochrome brand logos */}
          <div className="space-y-2.5">
            {AGENTS.map((agent) => (
              <div
                key={agent.name}
                className="flex items-center justify-between gap-3 px-4 py-3 bg-[#080808] border border-[#262626] rounded-[2px]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={agent.logo}
                    alt={agent.alt}
                    width={22}
                    height={22}
                    className="w-[22px] h-[22px] shrink-0 object-contain opacity-95"
                  />
                  <span className="font-display text-[15px] font-medium text-[#FAFAFA] truncate">
                    {agent.name}
                  </span>
                </div>
                <span className="font-mono text-[10.5px] text-[#FBBF24] shrink-0">
                  planned
                </span>
              </div>
            ))}
          </div>

          {/* Middle: Vertical animated connector on mobile */}
          <div
            className="flex sm:hidden flex-col items-center justify-center h-11 -my-2"
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 44" className="w-32 h-11" fill="none">
              <path
                d="M16 0 C16 20, 60 18, 60 44"
                stroke="#3F3F46"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="arch-flow-line"
              />
              <path
                d="M60 0 L60 44"
                stroke="#FAFAFA"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                className="arch-flow-line"
              />
              <path
                d="M104 0 C104 20, 60 18, 60 44"
                stroke="#3F3F46"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="arch-flow-line"
              />
            </svg>
          </div>

          {/* Middle: Animated SVG connectors (desktop) */}
          <div
            className="hidden sm:flex items-center justify-center h-[258px]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 72 258" className="w-full h-full" fill="none">
              <path
                d="M0 24 C36 24, 36 129, 72 129"
                stroke="#3F3F46"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="arch-flow-line"
              />
              <path
                d="M0 76 C36 76, 36 129, 72 129"
                stroke="#3F3F46"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="arch-flow-line"
              />
              <path
                d="M0 129 L72 129"
                stroke="#FAFAFA"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                className="arch-flow-line"
              />
              <path
                d="M0 182 C36 182, 36 129, 72 129"
                stroke="#3F3F46"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="arch-flow-line"
              />
              <path
                d="M0 234 C36 234, 36 129, 72 129"
                stroke="#3F3F46"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="arch-flow-line"
              />
            </svg>
          </div>

          {/* Right: Local Unbreak Verification Layer */}
          <div className="bg-[#080808] border border-[#FAFAFA]/40 rounded-[3px] p-5">
            <div className="flex items-center gap-2.5 mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/unbreak-logo-white.svg"
                alt=""
                width={22}
                height={22}
                className="shrink-0"
              />
              <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                Unbreak
              </span>
            </div>
            <p className="font-mono text-[11.5px] text-[#9E9EA8] mb-4">
              Local verification layer
            </p>
            <ul className="space-y-2 font-mono text-[12px] text-[#D4D4D8] border-t border-[#262626] pt-3.5">
              <li>SHA-256 file inventory</li>
              <li>Protected path checks</li>
              <li>Script exit verification</li>
              <li>Optional browser &amp; visual</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
