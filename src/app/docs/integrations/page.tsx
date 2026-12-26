import type { Metadata } from "next";
import Link from "next/link";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agent integrations",
  description:
    "Integration directory for Codex, Claude Code, Cursor, and Antigravity. Planned MCP status and how to use Unbreak via CLI today.",
};

const DIRECTORY = [
  {
    code: "CX",
    name: "Codex",
    status: "Planned",
    notes:
      "Intended MCP client target for triggering baseline checks and reading regression findings. Not yet implemented or verified.",
  },
  {
    code: "CC",
    name: "Claude Code",
    status: "Planned",
    notes:
      "Intended MCP client target. Today, invoke the Unbreak CLI directly from the shell after agent edits.",
  },
  {
    code: "CR",
    name: "Cursor",
    status: "Planned",
    notes:
      "Intended MCP client target. No verified extension or MCP configuration exists yet in v0.3.0 alpha.",
  },
  {
    code: "AG",
    name: "Antigravity",
    status: "Planned",
    notes:
      "Intended MCP client target. Compatible with running Unbreak CLI commands locally inside the workspace.",
  },
] as const;

const CLI_WITH_AGENTS = `# Before your agent edits code
unbreak snapshot --trust

# After your agent finishes
unbreak diff --json
unbreak check --trust --json
unbreak report`;

export default function IntegrationsPage() {
  return (
    <DocsShell
      eyebrow="Integrations"
      title="Agent integrations"
      description="Directory of intended AI coding agent targets and how Unbreak works alongside any coding agent today via its local CLI."
    >
      <section className="space-y-4">
        <div className="p-4 border border-[#3F3F46] bg-[#111111] rounded-[3px]">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#FBBF24] mb-1.5">
            Planned — not yet implemented
          </p>
          <p className="text-[15px] leading-[1.6] text-[#D4D4D8]">
            Unbreak v0.3.0 alpha does not ship an MCP server or verified agent
            plugins yet. No official partnerships or MCP configuration files are
            published until implementation and verification are complete.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <DocHeading id="directory">Integration directory</DocHeading>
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
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#FBBF24] border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2 py-0.5 rounded-[2px]">
                    {entry.status}
                  </span>
                </div>
                <p className="text-[14.5px] leading-[1.6] text-[#B4B4BC]">
                  {entry.notes}
                </p>
              </div>
              <p className="font-mono text-[12px] text-[#8B8B95] pt-3 border-t border-[#262626]">
                Works via CLI today · MCP pending
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <DocHeading id="use-today">Using Unbreak with agents today</DocHeading>
        <p>
          Because Unbreak inspects the resulting project files, package-script
          outcomes and running local app independently of your editor, it works
          immediately with any coding agent that edits files in your repository.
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
          Future MCP integrations will preserve explicit{" "}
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
            repository updates
          </a>
          .
        </p>
      </section>
    </DocsShell>
  );
}
