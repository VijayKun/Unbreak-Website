import type { Metadata } from "next";
import Link from "next/link";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "MCP & agent integrations",
  description:
    "Verified Codex and Google Antigravity MCP integrations, documented setup for Claude Code and Cursor, and CLI workflow details.",
};

const DIRECTORY = [
  {
    code: "CX",
    name: "Codex",
    status: "Tested",
    tone: "text-[#4ADE80] border-[#4ADE80]/30 bg-[#4ADE80]/10",
    notes:
      "Verified in a controlled autonomous regression-and-repair integration test against Unbreak's local MCP server.",
  },
  {
    code: "AG",
    name: "Antigravity",
    status: "Tested",
    tone: "text-[#4ADE80] border-[#4ADE80]/30 bg-[#4ADE80]/10",
    notes:
      "Verified in a controlled integration test: seven native MCP tools discovered, baseline retrieval and trust-gated verification passed, plus CLI-based regression detection and autonomous repair.",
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
] as const;

const ANTIGRAVITY_RESULTS = [
  {
    scope: "Native MCP",
    result: "Seven native MCP tools discovered.",
  },
  {
    scope: "Native MCP",
    result: "Native status and baseline retrieval passed.",
  },
  {
    scope: "Native MCP",
    result: "Unauthorized script execution correctly rejected.",
  },
  {
    scope: "Native MCP",
    result: "Trusted execution authorization passed after server restart.",
  },
  {
    scope: "Native MCP",
    result: "Native MCP verification returned exit code 0 with zero findings.",
  },
  {
    scope: "CLI workflow",
    result: "CLI-based regression detection and autonomous repair passed.",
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
            Local MCP server — Public Beta {SITE.version}
          </p>
          <p className="text-[15px] leading-[1.6] text-[#D4D4D8]">
            Controlled integration tests have passed for{" "}
            <strong className="text-[#FAFAFA]">Codex</strong> and{" "}
            <strong className="text-[#FAFAFA]">Google Antigravity</strong>.
            Setup instructions are documented for Claude Code and Cursor, which
            remain untested. This release is experimental and independent
            developer acceptance is deferred.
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
        <DocHeading id="antigravity-verification">
          Verified Google Antigravity results
        </DocHeading>
        <p className="text-[#C4C4CC]">
          Controlled verification tested two distinct paths —{" "}
          <strong className="text-[#FAFAFA]">native MCP tool calls</strong> and
          the <strong className="text-[#FAFAFA]">CLI-based repair loop</strong>:
        </p>
        <div className="overflow-x-auto border border-[#262626] rounded-[3px]">
          <table className="w-full text-left text-[14.5px] border-collapse">
            <thead>
              <tr className="bg-[#111111] border-b border-[#262626]">
                <th className="py-3 px-4 font-mono text-[12px] text-[#A1A1AA] font-medium w-36">
                  Path
                </th>
                <th className="py-3 px-4 font-mono text-[12px] text-[#A1A1AA] font-medium">
                  Observed result
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              {ANTIGRAVITY_RESULTS.map((row) => (
                <tr key={row.result}>
                  <td className="py-3 px-4 font-mono text-[12.5px] text-[#4ADE80] whitespace-nowrap">
                    {row.scope}
                  </td>
                  <td className="py-3 px-4 text-[#D4D4D8]">{row.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[13.5px] text-[#9E9EA8]">
          Note: Native MCP verification checks status, baselines and
          trust-gated execution directly through MCP tools; regression detection
          and autonomous repair were exercised through the CLI workflow.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="mcp-troubleshooting">
          MCP server troubleshooting
        </DocHeading>
        <ul className="space-y-3 text-[15px] text-[#C4C4CC] list-disc list-inside">
          <li>
            <strong className="text-[#FAFAFA]">
              Tools not appearing after registration:
            </strong>{" "}
            confirm the MCP server command points to the built{" "}
            <code className="font-mono text-[13.5px] text-[#FAFAFA]">
              dist/cli.js
            </code>{" "}
            entrypoint and reload/restart the client so it re-discovers the
            seven native MCP tools.
          </li>
          <li>
            <strong className="text-[#FAFAFA]">
              Trusted execution rejected after changing configuration:
            </strong>{" "}
            Unbreak rejects unauthorized script execution by default. After
            updating trust or environment authorization, restart the MCP server
            process so the refreshed authorization takes effect.
          </li>
          <li>
            <strong className="text-[#FAFAFA]">Stale baseline or status:</strong>{" "}
            verify you are targeting the intended project root and confirm the
            active baseline with native status retrieval or{" "}
            <code className="font-mono text-[13.5px] text-[#FAFAFA]">
              unbreak status
            </code>
            .
          </li>
        </ul>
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
