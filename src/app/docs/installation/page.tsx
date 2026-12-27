import type { Metadata } from "next";
import Link from "next/link";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Installation",
  description:
    "Step-by-step source installation guide for Unbreak v0.3.0 alpha using Node.js, Git, and pnpm.",
};

const CLONE_CMD = `git clone https://github.com/VijayKun/Unbreak.git
cd Unbreak`;
const INSTALL_DEPS_CMD = `pnpm install --frozen-lockfile`;
const BUILD_LINK_CMD = `pnpm run build
npm link`;
const VERIFY_CMD = `unbreak --version`;
const DIRECT_CMD = `node /absolute/path/to/Unbreak/dist/cli.js --version`;
const FIRST_CHECK_CMD = `# In the root of a project you control
unbreak init
unbreak protect add package.json
unbreak status
unbreak snapshot --trust
unbreak check --trust`;
const BROWSER_INSTALL_CMD = `unbreak browser install`;

const STEPS = [
  {
    n: "1",
    id: "prerequisites",
    title: "Prerequisites",
    body: (
      <>
        <p>
          Install a recent Node.js 22, 24 or 26, Git, and pnpm. Repository
          development uses pnpm 12.14.0. The CI verification matrix covers
          Windows, Ubuntu and macOS.
        </p>
        <p className="text-[14.5px] text-[#A1A1AA]">
          Check live workflow results on{" "}
          <a
            href={SITE.githubActionsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            GitHub Actions
          </a>
          .
        </p>
      </>
    ),
  },
  {
    n: "2",
    id: "clone-repository",
    title: "Clone the repository",
    body: (
      <>
        <p>
          Unbreak v0.5.0-beta.1 runs from source during Private Beta. The
          planned npm install command (
          <code className="font-mono text-[13.5px] text-[#FAFAFA]">
            npm install -g unbreak-cli@beta
          </code>
          ) is not yet published, so clone the repository directly.
        </p>
        <CodeBlock code={CLONE_CMD} label="clone" language="sh" />
      </>
    ),
  },
  {
    n: "3",
    id: "install-dependencies",
    title: "Install dependencies",
    body: (
      <>
        <p>Install the locked dependency graph using pnpm.</p>
        <CodeBlock code={INSTALL_DEPS_CMD} label="dependencies" language="sh" />
      </>
    ),
  },
  {
    n: "4",
    id: "build-and-link",
    title: "Build and link the CLI",
    body: (
      <>
        <p>
          Compile the TypeScript source to{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            dist/cli.js
          </code>{" "}
          and expose the <code className="font-mono text-[14px] text-[#FAFAFA]">unbreak</code>{" "}
          binary globally.
        </p>
        <CodeBlock code={BUILD_LINK_CMD} label="build & link" language="sh" />
        <p className="text-[14px] text-[#A1A1AA]">
          To avoid creating a global link, invoke the built entrypoint directly:
        </p>
        <CodeBlock code={DIRECT_CMD} label="without npm link" language="sh" />
      </>
    ),
  },
  {
    n: "5",
    id: "verify-installation",
    title: "Verify installation",
    body: (
      <>
        <p>Confirm the CLI runs and reports version 0.5.0-beta.1.</p>
        <CodeBlock code={VERIFY_CMD} label="verify" language="sh" />
      </>
    ),
  },
  {
    n: "6",
    id: "run-first-check",
    title: "Run the first check",
    body: (
      <>
        <p>
          In the root of a project you control, add{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">.unbreak/</code>{" "}
          to its <code className="font-mono text-[14px] text-[#FAFAFA]">.gitignore</code>
          , review the detected scripts in{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">.unbreak/config.json</code>
          , then take your first baseline and run a check.
        </p>
        <CodeBlock code={FIRST_CHECK_CMD} label="first check" language="sh" />
      </>
    ),
  },
] as const;

export default function InstallationPage() {
  return (
    <DocsShell
      eyebrow="Getting started"
      title="Installation"
      description="Install Unbreak v0.5.0-beta.1 from source in six steps. Do not use npm install -g unbreak-cli@beta until npm publication is confirmed."
    >
      <div className="space-y-10">
        {STEPS.map((step) => (
          <section key={step.id} className="relative pl-11">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0.5 w-7 h-7 inline-flex items-center justify-center rounded-[2px] border border-[#3F3F46] bg-[#111111] font-mono text-[12.5px] font-medium text-[#FAFAFA]"
            >
              {step.n}
            </span>
            <div className="space-y-3">
              <DocHeading id={step.id}>{step.title}</DocHeading>
              {step.body}
            </div>
          </section>
        ))}
      </div>

      <section className="pt-8 border-t border-[#262626] space-y-4">
        <DocHeading id="optional-browser-install">
          Optional browser installation
        </DocHeading>
        <p>
          Core file hashing, protected-path checks and package-script
          comparisons do not require Playwright or Chromium. Install the pinned
          Chromium headless shell only if you intend to use{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--browser</code>{" "}
          or{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--visual</code>{" "}
          checks.
        </p>
        <CodeBlock code={BROWSER_INSTALL_CMD} label="optional" language="sh" />
        <p className="text-[14px] text-[#A1A1AA]">
          Linux hosts may require system Chromium shared libraries. Browser
          binaries are never downloaded automatically unless you run this
          explicit command.
        </p>
      </section>

      <section className="pt-8 border-t border-[#262626] space-y-4">
        <DocHeading id="troubleshooting">Installation troubleshooting</DocHeading>
        <ul className="space-y-3 text-[15px] text-[#C4C4CC] list-disc list-inside">
          <li>
            <strong className="text-[#FAFAFA]">Command not found after npm link:</strong>{" "}
            confirm npm&apos;s global bin directory is on your PATH, or run{" "}
            <code className="font-mono text-[13.5px] text-[#FAFAFA]">
              node /absolute/path/to/Unbreak/dist/cli.js
            </code>{" "}
            directly.
          </li>
          <li>
            <strong className="text-[#FAFAFA]">Lockfile or dependency mismatch:</strong>{" "}
            use pnpm 12.x with{" "}
            <code className="font-mono text-[13.5px] text-[#FAFAFA]">
              pnpm install --frozen-lockfile
            </code>{" "}
            and Node.js 22, 24 or 26.
          </li>
          <li>
            <strong className="text-[#FAFAFA]">Windows executable lookup:</strong>{" "}
            Unbreak resolves Git and package runners from absolute PATH
            directories and skips the project working directory for safety.
          </li>
        </ul>
        <p className="text-[14px] text-[#9E9EA8]">
          For repository development checks and validation fixtures, see{" "}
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
