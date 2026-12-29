import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/DocsShell";
import { SITE } from "@/lib/site";
import { RELEASE } from "@/lib/release";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Release timeline for Unbreak including Public Beta v0.5.0-beta.3, v0.5.0-beta.2, and v0.5.0-beta.1.",
};

const RELEASES = [
  {
    version: "0.5.0-beta.3",
    status: "public beta · latest",
    latest: true,
    categories: [
      {
        label: "Compatibility, configuration & diagnostics",
        items: [
          "Improved browser installation compatibility for optional Playwright / Chromium checks.",
          "Added trailing-slash navigation configuration support for browser route assertions.",
          "Improved actionable MCP diagnostics to clarify setup, server state and authorization issues.",
          "Expanded automated test coverage from 60 to 66 passing tests.",
          "Completed portfolio field validation: 24 visual comparisons, 8 component-level reviews, successful native Antigravity verification and a measured 4-minute-42-second full onboarding run. Experimental release — independent developer acceptance remains outstanding.",
        ],
      },
    ],
  },
  {
    version: "0.5.0-beta.2",
    status: "public beta · docs update",
    latest: false,
    categories: [
      {
        label: "Documentation & onboarding update",
        items: [
          "Documentation-only Public Beta release published on npm as unbreak-cli@beta and on GitHub Releases (v0.5.0-beta.2). No runtime or CLI behavior changes.",
          "While npm's README rendering issue is investigated, use the official website documentation (unbreakcli.pages.dev/docs) and the GitHub README as primary references.",
          "Experimental release — independent developer acceptance remains deferred.",
        ],
      },
    ],
  },
  {
    version: "0.5.0-beta.1",
    status: "public beta · published",
    latest: false,
    categories: [
      {
        label: "Beta launch milestones",
        items: [
          "Published on npm as unbreak-cli@beta and on GitHub Releases (v0.5.0-beta.1). Experimental release — independent developer acceptance is deferred.",
          "Added local MCP server integration (controlled Codex and Google Antigravity integrations tested; Claude Code and Cursor setup documented, pending verification).",
          "Added guarded foreground watch mode (unbreak watch) with incremental file hashing — 898 ms median edit-to-report latency across 5,000 files (89.3% faster than Phase 5).",
          "Added individual Vitest case regression detection, deterministic failure grouping and evidence-based corrective prompts (unbreak prompt).",
          "Verified 60 automated tests, 36 controlled validation scenarios and 9/9 cross-platform CI configurations.",
        ],
      },
    ],
  },
  {
    version: "0.3.0",
    status: "alpha · historical",
    latest: false,
    categories: [
      {
        label: "Validation & visual engine",
        items: [
          "Reused a bounded 128 KiB file buffer, checked for concurrent file writes, hardened Windows program lookup and added a configuration writer lock.",
          "Added optional multi-viewport, full-page and component capture, readiness and masks, PNG and structural comparison, named local revisions, selected approval, pruning and offline HTML.",
        ],
      },
    ],
  },
  {
    version: "0.2.0",
    status: "unreleased",
    latest: false,
    categories: [
      {
        label: "Browser verification",
        items: [
          "Added optional Playwright scans, browser baselines, named link and validity checks, API status checks and consolidated JSON and terminal reporting.",
          "Hardened Git fallback, credential exclusions, baseline parsing and protection retention.",
        ],
      },
    ],
  },
  {
    version: "0.1.0",
    status: "unreleased",
    latest: false,
    categories: [
      {
        label: "Initial CLI",
        items: [
          "Initial CLI with project discovery, timestamped local snapshots, protected globs, JSON file comparisons and regression reporting.",
        ],
      },
    ],
  },
] as const;

export default function ChangelogPage() {
  return (
    <DocsShell
      eyebrow="Changelog"
      title="Release timeline"
      description={`Current stage: ${RELEASE.statusLine} (experimental, published on npm as ${RELEASE.npmPackage}).`}
      hideSidebar
    >
      <div className="relative pl-7 sm:pl-9 border-l border-[#262626] space-y-12">
        {RELEASES.map((rel) => (
          <section key={rel.version} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[33px] sm:-left-[41px] top-1.5 w-2.5 h-2.5 rounded-full border ${
                rel.latest
                  ? "bg-[#4ADE80] border-[#4ADE80]"
                  : "bg-[#080808] border-[#52525B]"
              }`}
            />

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <h2 className="font-mono text-[24px] font-medium tracking-[-0.02em] text-[#FAFAFA]">
                v{rel.version}
              </h2>
              <span
                className={`font-mono text-[11.5px] uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-[2px] border ${
                  rel.latest
                    ? "text-[#4ADE80] border-[#4ADE80]/30 bg-[#4ADE80]/10"
                    : "text-[#9E9EA8] border-[#262626] bg-[#0B0B0B]"
                }`}
              >
                {rel.status}
              </span>
            </div>

            <div className="space-y-6">
              {rel.categories.map((cat) => (
                <div
                  key={cat.label}
                  className="p-5 bg-[#111111] border border-[#262626] rounded-[3px]"
                >
                  <h3 className="font-display text-[16px] font-medium text-[#FAFAFA] mb-3">
                    {cat.label}
                  </h3>
                  <ul className="space-y-2 text-[15px] leading-[1.65] text-[#C4C4CC] list-disc list-inside">
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="pt-8 border-t border-[#262626] flex flex-wrap items-center justify-between gap-4 text-[14px] text-[#9E9EA8]">
        <span>Experimental Public Beta — independent acceptance deferred.</span>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={RELEASE.npmUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            npm
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={RELEASE.githubReleaseUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            GitHub release
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </DocsShell>
  );
}
