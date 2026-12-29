import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";

export const metadata: Metadata = {
  title: "Troubleshooting",
  description:
    "Verified troubleshooting guidance for lock files, exit code 2, Chromium installation, masks, and Git fallback.",
};

export default function TroubleshootingPage() {
  return (
    <DocsShell
      eyebrow="Troubleshooting"
      title="Troubleshooting"
      description="Solutions for verified operational issues documented in ARCHITECTURE.md, HANDOFF.md, and docs/configuration.md."
    >
      <section className="space-y-4">
        <DocHeading id="stale-locks">Stale lock files after interruption</DocHeading>
        <p>
          Configuration writes from{" "}
          <code className="font-mono text-[14px]">protect</code> and{" "}
          <code className="font-mono text-[14px]">flows</code> share an
          exclusive writer lock at{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            .unbreak/config.lock
          </code>
          . Visual commands acquire{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            .unbreak/visual.lock
          </code>
          . If a CLI process is forcefully interrupted, confirm no Unbreak
          command is still running before deleting the stale lock file.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="exit-code-2">Check returns exit code 2 (incomplete)</DocHeading>
        <ul className="space-y-2.5 list-disc list-inside text-[#C4C4CC]">
          <li>
            Missing configured scripts, timed-out scripts, or unavailable checks.
          </li>
          <li>
            Omitting <code className="font-mono text-[13.5px]">--browser</code>{" "}
            after taking a browser-enabled baseline.
          </li>
          <li>
            Changed routes, assertions, or flows between baseline and check.
            Take a new baseline after changing browser configuration.
          </li>
          <li>
            Setting <code className="font-mono text-[13.5px]">checks</code> to{" "}
            <code className="font-mono text-[13.5px]">[]</code> with no browser
            checks configured.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <DocHeading id="visual-mask-mismatch">Visual capture fails on masks or fonts</DocHeading>
        <p>
          Every configured CSS mask selector must match an element on the page;
          a missing mask invalidates capture so unmasked private content is not
          saved unexpectedly. Font loading errors also invalidate capture. Wait
          for stable readiness selectors using{" "}
          <code className="font-mono text-[14px]">ready</code> and increase{" "}
          <code className="font-mono text-[14px]">settleMs</code> (0–5000 ms) if
          needed.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="git-fail-closed">Git enumeration fails closed</DocHeading>
        <p>
          Projects with a root or parent{" "}
          <code className="font-mono text-[14px]">.git</code> or{" "}
          <code className="font-mono text-[14px]">.gitignore</code> fail closed
          during hashing if Git cannot enumerate the working tree. Ensure Git is
          installed on your trusted system PATH (on Windows, Unbreak skips the
          current working directory during binary lookup).
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="chromium-libraries">Chromium headless shell setup</DocHeading>
        <p>
          Run <code className="font-mono text-[14px]">unbreak browser install</code>{" "}
          once for optional browser and visual checks. v0.5.0-beta.3 improves
          browser installation compatibility across environments. Linux hosts may
          still require standard Chromium system libraries before Playwright can
          launch.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="mcp-diagnostics">Actionable MCP diagnostics</DocHeading>
        <p>
          v0.5.0-beta.3 improves MCP diagnostic messages for missing server
          builds, stale authorization and project-root mismatches. Confirm your
          client points to the built{" "}
          <code className="font-mono text-[14px]">dist/cli.js</code>{" "}
          entrypoint and restart the MCP server after changing trust
          authorization settings.
        </p>
      </section>
    </DocsShell>
  );
}
