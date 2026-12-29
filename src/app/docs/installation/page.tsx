import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";
import { SITE } from "@/lib/site";
import { RELEASE } from "@/lib/release";

export const metadata: Metadata = {
  title: "Installation",
  description:
    "Install Unbreak v0.5.0-beta.3 from npm (recommended project-local or global) or build from source.",
};

const SOURCE_CMD = `${SITE.cloneCommand}`;
const VERIFY_LOCAL = `${RELEASE.npxCommand} --version`;
const VERIFY_GLOBAL = `unbreak --version`;
const FIRST_CHECK_CMD = `# In the root of a project you control
npx --no-install unbreak init
npx --no-install unbreak protect add package.json
npx --no-install unbreak snapshot --trust
npx --no-install unbreak check --trust`;
const BROWSER_INSTALL_CMD = `${RELEASE.npxCommand} browser install`;

export default function InstallationPage() {
  return (
    <DocsShell
      eyebrow="Getting started"
      title="Installation"
      description="Install Unbreak v0.5.0-beta.3 (experimental Public Beta) from npm or build directly from source."
    >
      <section className="space-y-4">
        <DocHeading id="prerequisites">1. Prerequisites</DocHeading>
        <p>
          Node.js 22, 24 or 26 and Git are required. pnpm is only needed when
          building from source. The CI verification matrix covers Windows,
          Ubuntu and macOS (9/9 configurations passed).
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="local-install">
          2. Project-local install (recommended)
        </DocHeading>
        <p>
          Install{" "}
          <a
            href={RELEASE.npmUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            unbreak-cli
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>{" "}
          as a development dependency with lifecycle scripts disabled:
        </p>
        <CodeBlock
          code={RELEASE.npmLocalInstallCommand}
          label="project-local (recommended)"
          language="sh"
        />
        <p>
          Invoke locally installed commands with{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            {RELEASE.npxCommand}
          </code>{" "}
          to avoid fetching unexpected packages:
        </p>
        <CodeBlock code={VERIFY_LOCAL} label="verify local" language="sh" />
      </section>

      <section className="space-y-4">
        <DocHeading id="global-install">3. Global install (optional)</DocHeading>
        <p>
          To use <code className="font-mono text-[14px] text-[#FAFAFA]">unbreak</code>{" "}
          directly across projects, install globally from npm:
        </p>
        <CodeBlock
          code={RELEASE.npmInstallCommand}
          label="global install"
          language="sh"
        />
        <CodeBlock code={VERIFY_GLOBAL} label="verify global" language="sh" />
      </section>

      <section className="space-y-4">
        <DocHeading id="first-check">4. Run your first check</DocHeading>
        <p>
          In the root of a project you control, add{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">.unbreak/</code>{" "}
          to its <code className="font-mono text-[14px] text-[#FAFAFA]">.gitignore</code>
          , review the detected scripts in{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">.unbreak/config.json</code>
          , then capture a baseline and verify:
        </p>
        <CodeBlock code={FIRST_CHECK_CMD} label="first check" language="sh" />
      </section>

      <section className="space-y-4">
        <DocHeading id="optional-browser">
          5. Optional browser installation
        </DocHeading>
        <p>
          Core file hashing, protected-path checks and script/test comparisons
          run without a browser. Install Chromium only if you plan to run{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--browser</code>{" "}
          or{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--visual</code>{" "}
          checks:
        </p>
        <CodeBlock code={BROWSER_INSTALL_CMD} label="optional" language="sh" />
      </section>

      <section className="pt-8 border-t border-[#262626] space-y-4">
        <DocHeading id="source-install">Install from source</DocHeading>
        <p>
          You can also clone the repository and link the CLI manually. See the{" "}
          <a
            href={RELEASE.githubReleaseUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            {RELEASE.version} GitHub release
          </a>{" "}
          for release notes.
        </p>
        <CodeBlock code={SOURCE_CMD} label="from source" language="sh" />
        <p className="text-[14px] text-[#9E9EA8]">
          Note: While npm&apos;s README rendering issue is investigated, use this
          official documentation or the{" "}
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            GitHub README
          </a>{" "}
          for complete usage guides. For repository development checks and
          validation fixtures, see{" "}
          <Link
            href="/docs/contributing"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            Contributing
          </Link>
          .
        </p>
      </section>
    </DocsShell>
  );
}
