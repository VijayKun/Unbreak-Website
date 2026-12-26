import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/DocsShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Release timeline synchronized with CHANGELOG.md in the Unbreak repository (latest: 0.3.0 alpha, unreleased).",
};

const RELEASES = [
  {
    version: "0.3.0",
    status: "alpha · unreleased",
    latest: true,
    categories: [
      {
        label: "Validation & hardening",
        items: [
          "Reused a bounded 128 KiB file buffer, checked for concurrent file writes, hardened Windows program lookup and added a configuration writer lock.",
          "Added bounded hydration waits, released intercepted responses promptly, avoided decoding identical images twice and improved guidance for first use and baseline selection.",
          "Added disposable Next.js, React and HTML validation projects. Local checks passed 28 automated tests and matched 36 controlled outcomes.",
        ],
      },
      {
        label: "Visual engine",
        items: [
          "Added optional multi-viewport, full-page and component capture, readiness and masks, PNG and structural comparison, named local revisions, selected approval, pruning and offline HTML.",
          "Added explicitly authorized read-only interaction assertions and combined functional and visual checks. Preserved legacy CLI and snapshot support.",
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
          "Hardened Git fallback, credential exclusions, baseline parsing and protection retention. Added a three-platform CI matrix and controlled browser fixtures.",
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
      description="Synchronized with CHANGELOG.md in the Unbreak repository. All versions below are unreleased development milestones — no npm package or release tag has been published yet."
      hideSidebar
    >
      <div className="relative pl-7 sm:pl-9 border-l border-[#262626] space-y-12">
        {RELEASES.map((rel) => (
          <section key={rel.version} className="relative">
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className={`absolute -left-[33px] sm:-left-[41px] top-1.5 w-2.5 h-2.5 rounded-full border ${
                rel.latest
                  ? "bg-[#FAFAFA] border-[#FAFAFA]"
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
                    ? "text-[#FAFAFA] border-[#3F3F46] bg-[#151515]"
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
        <span>No release dates are documented for unreleased milestones.</span>
        <a
          href={`${SITE.githubUrl}/blob/main/CHANGELOG.md`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
        >
          View CHANGELOG.md on GitHub
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </DocsShell>
  );
}
