import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata: Metadata = {
  title: "Core concepts",
  description:
    "How Unbreak models baselines, SHA-256 file inventories, protected paths, script trust, and snapshot selection.",
};

const FILES_ONLY = `# Set "checks": [] in .unbreak/config.json
unbreak snapshot
unbreak diff --json`;

export default function ConceptsPage() {
  return (
    <DocsShell
      eyebrow="Core concepts"
      title="Core concepts"
      description="Unbreak compares your working tree and configured verification outcomes against an explicit local baseline stored inside .unbreak/."
    >
      <section className="space-y-4">
        <DocHeading id="baselines">Baselines and snapshot IDs</DocHeading>
        <p>
          Each run of{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            unbreak snapshot
          </code>{" "}
          writes a timestamped local JSON record combining epoch milliseconds
          and a UUID. By default, <code className="font-mono text-[14px] text-[#FAFAFA]">diff</code>{" "}
          and <code className="font-mono text-[14px] text-[#FAFAFA]">check</code>{" "}
          compare against the newest snapshot — even if a script failed during
          that snapshot.
        </p>
        <p>
          Pass{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            --baseline &lt;id&gt;
          </code>{" "}
          (or <code className="font-mono text-[14px] text-[#FAFAFA]">-b &lt;id&gt;</code>)
          to pin comparisons against a known-good snapshot. IDs are snapshot
          filenames without <code className="font-mono text-[14px] text-[#FAFAFA]">.json</code>.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="file-inventory">SHA-256 file inventory</DocHeading>
        <p>
          Unbreak walks regular files in your working directory (including
          uncommitted edits) and hashes working bytes with SHA-256 using a
          reused 128 KiB buffer. Git-aware repositories use{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            git ls-files
          </code>{" "}
          for tracked and non-ignored untracked paths.
        </p>
        <p className="text-[#C4C4CC]">
          Empty directories, symlinks, permission bits and ignored files are
          outside comparison scope. Common credential filenames,{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">.env</code>{" "}
          variants and key extensions are excluded by built-in filters.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="protected-files">Protected files and globs</DocHeading>
        <p>
          Protection rules match relative paths and picomatch globs against both
          baseline and current patterns. Modifying or removing a protected file
          triggers a critical verified finding and exit code{" "}
          <code className="font-mono text-[14px] text-[#F87171]">1</code>.
          Protection flags changes without reverting or restoring files.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="explicit-trust">Explicit script trust</DocHeading>
        <p>
          Package scripts execute with your user permissions and environment.
          Unbreak refuses to run configured package scripts unless you pass{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--trust</code>{" "}
          on each invocation. Always review{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            package.json
          </code>{" "}
          scripts after an AI coding agent edits them.
        </p>
        <p>
          For a files-only baseline with no script execution, set{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">checks</code>{" "}
          to <code className="font-mono text-[14px] text-[#FAFAFA]">[]</code>:
        </p>
        <CodeBlock code={FILES_ONLY} label="files-only baseline" language="sh" />
      </section>

      <section className="space-y-4">
        <DocHeading id="severity">Findings and classification</DocHeading>
        <ul className="space-y-2.5 list-disc list-inside text-[#C4C4CC]">
          <li>
            <strong className="text-[#F87171]">Critical:</strong> observed
            failures (protected edits, new script failures, missing required
            controls, failed API GETs).
          </li>
          <li>
            <strong className="text-[#FBBF24]">Warning:</strong> suspected
            issues (console/network errors), visual differences requiring review,
            or unverified/timed-out checks.
          </li>
          <li>
            <strong className="text-[#FAFAFA]">Informational:</strong>{" "}
            pre-existing failures that already failed in the matching baseline.
          </li>
        </ul>
      </section>
    </DocsShell>
  );
}
