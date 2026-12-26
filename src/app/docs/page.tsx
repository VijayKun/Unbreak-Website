import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Overview of Unbreak v0.3.0 alpha: local-first regression detection, first check workflow, and exit codes.",
};

const QUICK_WORKFLOW = `unbreak init
unbreak protect add package.json "src/auth/**"
unbreak snapshot --trust
# Make changes with your AI coding agent
unbreak diff
unbreak check --trust
unbreak report`;

const EXAMPLE_OUTPUT = `PROTECTED modified "package.json"
  modified "verify.cjs"
test failed 1
critical verified "package.json" protected file expected unchanged actual modified evidence SHA-256 file inventory
critical verified "package.json" test expected exit 0 actual NEW FAILURE exit 1 evidence baseline exit 0
Regression detected`;

export default function DocsOverviewPage() {
  return (
    <DocsShell
      eyebrow="Getting started"
      title="Unbreak documentation"
      description="Unbreak is an open-source, local-first CLI that gives you an independent check against AI-assisted regressions. Save a baseline before editing, then compare files, package-script outcomes, browser assertions and screenshots on your machine."
    >
      <section className="space-y-4">
        <DocHeading id="what-unbreak-does">What Unbreak does</DocHeading>
        <p>
          A coding agent can finish a feature while accidentally removing a
          button, changing a protected file or breaking another route. Unbreak
          works directly with your resulting project files and running local
          application — no account, telemetry, hosted dashboard, AI provider API
          key or agent integration is required.
        </p>
        <p className="text-[#C4C4CC]">
          Unbreak detects and reports regressions. It does not automatically
          repair code, restore files, start your dev server or guarantee
          bug-free software.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="start-here">Start here</DocHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              href: "/docs/installation",
              title: "Installation",
              desc: "Clone, build and link v0.3.0 alpha from source.",
            },
            {
              href: "/docs/concepts",
              title: "Core concepts",
              desc: "Baselines, protected paths, --trust and exit codes.",
            },
            {
              href: "/docs/cli",
              title: "CLI reference",
              desc: "Every command and flag in the current checkout.",
            },
            {
              href: "/docs/configuration",
              title: "Configuration",
              desc: "Configure checks, browser routes, masks and views.",
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group p-4 bg-[#111111] border border-[#262626] hover:border-[#52525B] rounded-[3px] transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[17px] font-medium text-[#FAFAFA]">
                  {card.title}
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#71717A] group-hover:text-[#FAFAFA] group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-[14px] text-[#A1A1AA] leading-[1.5]">
                {card.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <DocHeading id="first-check">First check workflow</DocHeading>
        <p>
          In the root of a project you control, add{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA] bg-[#111111] border border-[#262626] px-1.5 py-0.5 rounded-[2px]">
            .unbreak/
          </code>{" "}
          to its{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA] bg-[#111111] border border-[#262626] px-1.5 py-0.5 rounded-[2px]">
            .gitignore
          </code>
          . Review the detected scripts in{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA] bg-[#111111] border border-[#262626] px-1.5 py-0.5 rounded-[2px]">
            .unbreak/config.json
          </code>{" "}
          before running any command with{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--trust</code>.
        </p>
        <CodeBlock code={QUICK_WORKFLOW} label="workflow" language="sh" />
      </section>

      <section className="space-y-4">
        <DocHeading id="example-output">Example regression output</DocHeading>
        <p>
          Output from the repository&apos;s local verification fixture where a
          protected manifest was modified and a previously passing test exited
          with code 1. Timestamps and baseline IDs are omitted.
        </p>
        <CodeBlock code={EXAMPLE_OUTPUT} label="fixture output" language="text" />
      </section>

      <section className="space-y-4">
        <DocHeading id="exit-codes">Check exit codes</DocHeading>
        <div className="overflow-x-auto border border-[#262626] rounded-[3px]">
          <table className="w-full text-left text-[14.5px] border-collapse">
            <thead>
              <tr className="bg-[#111111] border-b border-[#262626]">
                <th className="py-3 px-4 font-mono text-[12px] text-[#A1A1AA] font-medium w-20">
                  Exit
                </th>
                <th className="py-3 px-4 font-mono text-[12px] text-[#A1A1AA] font-medium">
                  Meaning
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              <tr>
                <td className="py-3.5 px-4 font-mono text-[#4ADE80]">0</td>
                <td className="py-3.5 px-4 text-[#D4D4D8]">
                  No new verified failure. Review warnings and pre-existing
                  failures separately.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-mono text-[#F87171]">1</td>
                <td className="py-3.5 px-4 text-[#D4D4D8]">
                  New verified failure or protected change. Invalid CLI syntax
                  may also exit 1.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-mono text-[#FBBF24]">2</td>
                <td className="py-3.5 px-4 text-[#D4D4D8]">
                  Verification incomplete or an operational error occurred.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[14px] text-[#9E9EA8]">
          Documentation mirrors{" "}
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            github.com/VijayKun/Unbreak
          </a>{" "}
          ({SITE.version}).
        </p>
      </section>
    </DocsShell>
  );
}
