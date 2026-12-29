import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata: Metadata = {
  title: "Verification layers",
  description:
    "Files, package scripts, optional Chromium browser checks, visual screenshot comparisons, and read-only interactions.",
};

const COMBINED_CMD = `unbreak scan
unbreak snapshot --browser --visual --name before-edit --trust
# Make changes and review any edited scripts
unbreak check --browser --visual --trust --json
unbreak report --html`;

export default function VerificationPage() {
  return (
    <DocsShell
      eyebrow="Verification"
      title="Verification layers"
      description="Core checks run without a browser. Browser assertions, masked screenshot comparisons and read-only interactions are strictly opt-in."
    >
      <section className="space-y-4">
        <DocHeading id="layer-matrix">Overview of layers</DocHeading>
        <div className="overflow-x-auto border border-[#262626] rounded-[3px]">
          <table className="w-full text-left text-[14.5px] border-collapse">
            <thead>
              <tr className="bg-[#111111] border-b border-[#262626]">
                <th className="py-3 px-4 font-mono text-[12px] text-[#A1A1AA] font-medium w-28">
                  Layer
                </th>
                <th className="py-3 px-4 font-mono text-[12px] text-[#A1A1AA] font-medium">
                  Evidence &amp; limits
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              <tr>
                <td className="py-3.5 px-4 font-mono text-[#FAFAFA]">Files</td>
                <td className="py-3.5 px-4 text-[#C4C4CC]">
                  SHA-256 of working bytes, including uncommitted edits.
                  Protected paths and globs flag changes without reverting them.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-mono text-[#FAFAFA]">Scripts</td>
                <td className="py-3.5 px-4 text-[#C4C4CC]">
                  Compares package-script exit codes against the baseline. A new
                  failure inside an already failing suite can go unnoticed.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-mono text-[#FAFAFA]">Browser</td>
                <td className="py-3.5 px-4 text-[#C4C4CC]">
                  Configured HTTP routes, read-only API GETs, required controls,
                  links, native form validity, console and uncaught exceptions.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-mono text-[#FAFAFA]">Visual</td>
                <td className="py-3.5 px-4 text-[#C4C4CC]">
                  Viewport, full-page and component PNG comparisons with masks
                  and configurable tolerances. Fonts, OS and motion can affect
                  results.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <DocHeading id="browser-checks">Browser verification</DocHeading>
        <p>
          Optional browser checks run inside an isolated, ephemeral Playwright
          Chromium context against your already-running server. Unbreak supports
          up to 20 routes, 20 API probes, 20 flows and 20 required elements per
          route, with route deadlines from 500 to 30,000 ms.
        </p>
        <p className="text-[#C4C4CC]">
          Dynamic accessible names, titles and console/exception messages are
          stored as truncated SHA-256 fingerprints rather than raw page text
          dumps.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="visual-checks">Visual regression checks</DocHeading>
        <p>
          Visual checks compare PNGs using{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">pngjs</code> and{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">pixelmatch</code>.
          Default viewports are desktop (1440×900), mobile (390×844) and tablet
          (768×1024) at DPR 1. Every visual route must be listed in{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">browser.routes</code>{" "}
          and explicitly marked{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">public: true</code>.
        </p>
        <p className="text-[#C4C4CC]">
          Visual differences are reported as review warnings and do not
          independently trigger exit code 1. A verified functional regression
          always returns exit code 1.
        </p>
        <CodeBlock code={COMBINED_CMD} label="combined check" language="sh" />
      </section>

      <section className="space-y-4">
        <DocHeading id="read-only-interactions">Explicit read-only interactions</DocHeading>
        <p>
          Interactive checks require both reviewed configuration in{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">browser.interactions</code>{" "}
          and passing <code className="font-mono text-[14px] text-[#FAFAFA]">--interact</code>{" "}
          at invocation time. Only{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">button</code>,{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">link</code>,{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">menuitem</code>{" "}
          and <code className="font-mono text-[14px] text-[#FAFAFA]">tab</code>{" "}
          roles are accepted; non-read network requests remain blocked.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="alpha-validation">Alpha validation summary</DocHeading>
        <p>
          The controlled validation runner matched{" "}
          <strong className="text-[#FAFAFA]">36 of 36</strong> expected
          scenario outcomes across three small synthetic fixtures (Next.js,
          Static HTML and React SPA) on Windows with Node 24.20.0. These results
          describe those controlled fixtures only and are not an estimate of
          accuracy on arbitrary production repositories.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="portfolio-field-validation">
          Portfolio field validation (v0.5.0-beta.3)
        </DocHeading>
        <p>
          During v0.5.0-beta.3 field validation on a real portfolio project,
          Unbreak completed end-to-end onboarding and verification with the
          following observed results:
        </p>
        <div className="overflow-x-auto border border-[#262626] rounded-[3px]">
          <table className="w-full text-left text-[14.5px] border-collapse">
            <thead>
              <tr className="bg-[#111111] border-b border-[#262626]">
                <th className="py-3 px-4 font-mono text-[12px] text-[#A1A1AA] font-medium">
                  Measurement
                </th>
                <th className="py-3 px-4 font-mono text-[12px] text-[#A1A1AA] font-medium">
                  Observed result
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              <tr>
                <td className="py-3 px-4 text-[#FAFAFA]">Full onboarding duration</td>
                <td className="py-3 px-4 font-mono text-[#FAFAFA]">4 min 42 sec</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-[#FAFAFA]">Visual comparisons</td>
                <td className="py-3 px-4 font-mono text-[#FAFAFA]">24</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-[#FAFAFA]">Component-level reviews</td>
                <td className="py-3 px-4 font-mono text-[#FAFAFA]">8</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-[#FAFAFA]">Native Antigravity MCP verification</td>
                <td className="py-3 px-4 font-mono text-[#4ADE80]">Passed</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-[#FAFAFA]">Automated tests</td>
                <td className="py-3 px-4 font-mono text-[#FAFAFA]">66 passed</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[13.5px] text-[#9E9EA8]">
          Context: Measured during a single controlled portfolio onboarding
          session including configuration, baseline capture and verification.
          Timings vary by machine, repository size and network conditions.
          Independent developer acceptance remains outstanding for this
          experimental Public Beta.
        </p>
      </section>
    </DocsShell>
  );
}
