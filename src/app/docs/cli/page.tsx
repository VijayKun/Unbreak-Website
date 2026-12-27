import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata: Metadata = {
  title: "CLI commands",
  description:
    "Reference for all Unbreak CLI commands and flags verified in v0.5.0-beta.2.",
};

const CORE_COMMANDS = [
  { cmd: "unbreak init", desc: "Detect package manager and scripts, initialize .unbreak/config.json." },
  { cmd: "unbreak status", desc: "Show current configuration, protected patterns and latest baseline." },
  { cmd: "unbreak protect add <globs...>", desc: "Add relative file paths or globs to protected rules." },
  { cmd: "unbreak protect list", desc: "List currently protected paths and patterns." },
  { cmd: "unbreak protect remove <globs...>", desc: "Remove paths or globs from protected rules." },
  { cmd: "unbreak snapshot [--trust] [--browser] [--visual] [--name <name>]", desc: "Capture file hashes and optional script, browser and visual baselines." },
  { cmd: "unbreak diff [--json] [--baseline <id>]", desc: "Compare working tree files against the active or specified baseline." },
  { cmd: "unbreak check [--trust] [--browser] [--visual] [--json] [--baseline <id>]", desc: "Verify files, protected paths, scripts and optional browser/visual checks." },
  { cmd: "unbreak report [--json] [--html]", desc: "Read the last saved result without rerunning checks, or write offline HTML." },
  { cmd: "unbreak prompt [--group <id>] [--json]", desc: "Generate local evidence-based corrective prompts from grouped regression findings." },
  { cmd: "unbreak watch [--trust] [--debounce <ms>] [--cooldown <ms>]", desc: "Monitor a working tree continuously against a pinned baseline with incremental hashing." },
] as const;

const BROWSER_VISUAL_COMMANDS = [
  { cmd: "unbreak browser install", desc: "Download the pinned Chromium headless shell for optional checks." },
  { cmd: "unbreak scan [--allow-origin <origin>] [--interact]", desc: "Run functional browser inspection against configured routes and APIs." },
  { cmd: "unbreak flows add <name> --from <path> --link|--invalid ...", desc: "Add navigation or native validity assertions." },
  { cmd: "unbreak flows list", desc: "List configured flows." },
  { cmd: "unbreak flows run [--interact] [--json]", desc: "Execute configured flows and optional explicit interactions." },
  { cmd: "unbreak visual capture --name <name>", desc: "Capture a new named visual baseline." },
  { cmd: "unbreak visual list [--json]", desc: "List stored named visual baselines and revisions." },
  { cmd: "unbreak visual check --name <name> [--revision <id>]", desc: "Compare current screenshots against a baseline revision." },
  { cmd: "unbreak visual diff [--json]", desc: "Inspect the latest visual comparison result." },
  { cmd: "unbreak visual approve --run <runId> <shotKeys...>", desc: "Approve selected changed shots into a new revision." },
  { cmd: "unbreak visual prune [--confirm]", desc: "Preview or delete unreferenced PNGs from local storage." },
] as const;

const REMOTE_ORIGIN = `unbreak scan --allow-origin https://staging.example.org`;

export default function CliReferencePage() {
  return (
    <DocsShell
      eyebrow="CLI reference"
      title="CLI commands"
      description="All commands implemented in Unbreak v0.5.0-beta.2. Run commands from the root of the project you control."
    >
      <section className="space-y-4">
        <DocHeading id="core-commands">Core commands</DocHeading>
        <div className="divide-y divide-[#262626] border-t border-b border-[#262626]">
          {CORE_COMMANDS.map((item) => (
            <div key={item.cmd} className="py-4 space-y-1.5">
              <code className="block font-mono text-[13.5px] text-[#FAFAFA] break-all">
                {item.cmd}
              </code>
              <p className="text-[14.5px] text-[#B4B4BC]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <DocHeading id="browser-and-visual">Browser &amp; visual commands</DocHeading>
        <div className="divide-y divide-[#262626] border-t border-b border-[#262626]">
          {BROWSER_VISUAL_COMMANDS.map((item) => (
            <div key={item.cmd} className="py-4 space-y-1.5">
              <code className="block font-mono text-[13.5px] text-[#FAFAFA] break-all">
                {item.cmd}
              </code>
              <p className="text-[14.5px] text-[#B4B4BC]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <DocHeading id="remote-origins">Authorizing remote origins</DocHeading>
        <p>
          Loopback origins are allowed by default. Checking a reviewed remote
          staging origin requires passing{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            --allow-origin
          </code>{" "}
          with the exact origin (no trailing slash) on every invocation:
        </p>
        <CodeBlock code={REMOTE_ORIGIN} label="remote origin" language="sh" />
      </section>
    </DocsShell>
  );
}
