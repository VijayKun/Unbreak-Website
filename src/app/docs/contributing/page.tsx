import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contributing",
  description:
    "Developer setup, tests, linting, and reproducible validation fixtures for contributing to Unbreak.",
};

const DEV_SETUP = `pnpm install --frozen-lockfile
pnpm run build
node dist/cli.js browser install`;

const DEV_CHECKS = `pnpm run lint
pnpm run typecheck
pnpm test
pnpm run build`;

const VALIDATION_STATIC = `node validation/run.mjs static`;
const VALIDATION_FULL = `pnpm --dir validation install --frozen-lockfile --ignore-scripts
node validation/run.mjs next static react`;

export default function ContributingPage() {
  return (
    <DocsShell
      eyebrow="Contributing"
      title="Contributing"
      description="Guidelines from CONTRIBUTING.md for developing, testing and validating changes to the Unbreak core repository."
    >
      <section className="space-y-4">
        <DocHeading id="development-setup">Development setup</DocHeading>
        <p>
          Install dependencies with pnpm, compile TypeScript and install the
          development Chromium headless shell before running the Vitest suite.
          Browser fixtures bind ephemeral loopback ports.
        </p>
        <CodeBlock code={DEV_SETUP} label="setup" language="sh" />
      </section>

      <section className="space-y-4">
        <DocHeading id="checks">Running checks</DocHeading>
        <p>
          Before opening a pull request, run Biome lint, strict TypeScript
          checks, Vitest tests and the production build:
        </p>
        <CodeBlock code={DEV_CHECKS} label="checks" language="sh" />
      </section>

      <section className="space-y-4">
        <DocHeading id="validation-fixtures">Validation fixtures</DocHeading>
        <p>
          The validation runner creates disposable Git projects under{" "}
          <code className="font-mono text-[14px]">validation/run-*</code> and
          serves them over a loopback server. Use the lightweight static fixture
          for quick checks:
        </p>
        <CodeBlock
          code={VALIDATION_STATIC}
          label="static fixture"
          language="sh"
        />
        <p>
          Install the isolated validation dependencies to reproduce the full
          Next.js, React and Static HTML matrix:
        </p>
        <CodeBlock
          code={VALIDATION_FULL}
          label="full matrix"
          language="sh"
        />
      </section>

      <section className="space-y-4">
        <DocHeading id="conventions">Contribution guidelines</DocHeading>
        <ul className="space-y-2.5 list-disc list-inside text-[#C4C4CC]">
          <li>Include a minimal reproduction, tests and the platform used.</li>
          <li>Use disposable Git fixtures and synthetic data only.</li>
          <li>Keep runtime dependencies minimal and document exit code changes.</li>
          <li>Do not commit synthetic reports, local paths or screenshots.</li>
          <li>Submit security concerns privately.</li>
        </ul>
        <p className="text-[14px] text-[#9E9EA8]">
          Source:{" "}
          <a
            href={`${SITE.githubUrl}/blob/main/CONTRIBUTING.md`}
            target="_blank"
            rel="noreferrer"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            CONTRIBUTING.md on GitHub
          </a>
          .
        </p>
      </section>
    </DocsShell>
  );
}
