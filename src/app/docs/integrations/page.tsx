import type { Metadata } from "next";
import Link from "next/link";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "MCP & agent integrations",
  description:
    "How AI coding agents connect to Unbreak's local MCP server: controlled Codex verification status and documented setup for other clients.",
};

const DIRECTORY = [
  {
    code: "CX",
    name: "Codex",
    status: "Tested",
    tone: "text-[#4ADE80] border-[#4ADE80]/30 bg-[#4ADE80]/10",
    notes:
      "Verified in a controlled integration test against Unbreak's local MCP server for inspecting baselines, detecting regressions, retrieving evidence and generating corrective prompts.",
  },
  {
    code: "CC",
    name: "Claude Code",
    status: "Documented",
    tone: "text-[#FBBF24] border-[#FBBF24]/30 bg-[#FBBF24]/10",
    notes:
      "Setup instructions are documented for compatible MCP clients, but end-to-end Claude Code verification has not been completed yet.",
  },
  {
    code: "CR",
    name: "Cursor",
    status: "Documented",
    tone: "text-[#FBBF24] border-[#FBBF24]/30 bg-[#FBBF24]/10",
    notes:
      "Setup instructions are documented for compatible MCP clients, but end-to-end Cursor verification has not been completed yet.",
  },
  {
    code: "AG",
    name: "Antigravity",
    status: "Documented",
    tone: "text-[#FBBF24] border-[#FBBF24]/30 bg-[#FBBF24]/10",
    notes:
      "Setup instructions are documented for compatible MCP clients, but end-to-end Antigravity verification has not been completed yet.",
  },
] as const;

const CLI_WITH_AGENTS = `# Before your agent edits code
unbreak snapshot --trust

# After your agent finishes
unbreak diff --json
unbreak check --trust --json
unbreak prompt`;

export default function IntegrationsPage() {
  return (
    <DocsShell
      eyebrow="Integrations"
      title="MCP & agent integrations"
      description="Connect AI coding agents to Unbreak's local MCP server so they can inspect baselines, detect regressions, retrieve structured evidence and generate corrective prompts."
    >
      <section className="space-y-4">
        <div className="p-4 border border-[#3F3F46] bg-[#111111] rounded-[3px]">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#4ADE80] mb-1.5">
            Local MCP server — {SITE.version}
          </p>
          <p className="text-[15px] leading-[1.6] text-[#D4D4D8]">
            The controlled <strong className="text-[#FAFAFA]">Codex</strong>{" "}
            integration has been tested. Setup instructions exist for Claude
            Code, Cursor and Antigravity, though those clients remain unverified
            during the current {SITE.version} private beta.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <DocHeading id="directory">Client compatibility</DocHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DIRECTORY.map((entry) => (
            <div
              key={entry.name}
              className="p-5 bg-[#111111] border border-[#262626] rounded-[3px] flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 inline-flex items-center justify-center bg-[#080808] border border-[#262626] rounded-[2px] font-mono text-[11.5px] text-[#C4C4CC]">
                      {entry.code}
                    </span>
                    <h3 className="font-display text-[18px] font-medium text-[#FAFAFA]">
                      {entry.name}
                    </h3>
                  </div>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.06em] border px-2 py-0.5 rounded-[2px] ${entry.tone}`}
                  >
                    {entry.status}
                  </span>
                </div>
                <p className="text-[14.5px] leading-[1.6] text-[#B4B4BC]">
                  {entry.notes}
                </p>
              </div>
              <p className="font-mono text-[12px] text-[#8B8B95] pt-3 border-t border-[#262626]">
                Works via CLI today
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <DocHeading id="cli-fallback">CLI workflow with any agent</DocHeading>
        <p>
          Unbreak also works directly from the terminal alongside any coding
          agent by inspecting your project files, script outcomes and running
          local application independently of the editor:
        </p>
        <CodeBlock
          code={CLI_WITH_AGENTS}
          label="terminal workflow"
          language="sh"
        />
      </section>

      <section className="space-y-4">
        <DocHeading id="security-boundary">Security boundaries</DocHeading>
        <p>
          MCP integrations preserve explicit{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--trust</code>{" "}
          gating for package scripts and explicit{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            --interact
          </code>{" "}
          authorization for read-only browser actions. Review{" "}
          <Link
            href="/docs/security"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            Security policy
          </Link>{" "}
          and{" "}
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            repository documentation
          </a>
          .
        </p>
      </section>
    </DocsShell>
  );
}
