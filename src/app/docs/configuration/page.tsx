import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata: Metadata = {
  title: "Configuration",
  description:
    "Reference for .unbreak/config.json: core checks, browser routes, visual tolerances, masks, and explicit interactions.",
};

const CORE_CONFIG = `{
  "manager": "npm",
  "checks": ["build", "typecheck", "test"],
  "timeoutMs": 120000,
  "protected": ["src/auth/**"]
}`;

const BROWSER_CONFIG = `{
  "browser": {
    "origin": "http://127.0.0.1:3000",
    "timeoutMs": 15000,
    "routes": [
      { "path": "/", "required": [{ "role": "button", "name": "Menu" }] },
      { "path": "/docs" }
    ],
    "apis": ["/api/health"]
  }
}`;

const VISUAL_CONFIG = `{
  "visual": {
    "maxMB": 256,
    "threshold": 0.1,
    "sensitivity": 0.1,
    "settleMs": 200,
    "fullPage": false,
    "views": [
      "desktop",
      "mobile",
      "tablet",
      { "name": "compact", "width": 360, "height": 740, "threshold": 0.2 }
    ],
    "routes": [
      {
        "path": "/",
        "public": true,
        "ready": "main",
        "mask": ["#clock", ".advertisement"],
        "components": { "header": "header" }
      },
      { "path": "/docs", "public": true, "fullPage": true, "threshold": 0.3 }
    ]
  }
}`;

const INTERACTIONS_CONFIG = `[
  { "from": "/", "role": "button", "name": "Menu", "visible": "menu-panel" },
  { "from": "/", "role": "tab", "name": "Resources", "visible": "resources-panel" },
  { "from": "/", "role": "link", "name": "Docs", "to": "/docs" }
]`;

export default function ConfigurationPage() {
  return (
    <DocsShell
      eyebrow="Configuration"
      title="Configuration"
      description="Unbreak stores project settings in .unbreak/config.json. Always exclude .unbreak/ from Git commits and CI uploads."
    >
      <section className="space-y-4">
        <DocHeading id="core-schema">Core schema</DocHeading>
        <p>
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            unbreak init
          </code>{" "}
          detects <code className="font-mono text-[14px]">npm</code>,{" "}
          <code className="font-mono text-[14px]">pnpm</code>,{" "}
          <code className="font-mono text-[14px]">yarn</code> or{" "}
          <code className="font-mono text-[14px]">bun</code> and available{" "}
          <code className="font-mono text-[14px]">build</code>,{" "}
          <code className="font-mono text-[14px]">typecheck</code>,{" "}
          <code className="font-mono text-[14px]">type-check</code> and{" "}
          <code className="font-mono text-[14px]">test</code> scripts.
          Per-script timeout accepts 1 to 3,600,000 ms.
        </p>
        <CodeBlock code={CORE_CONFIG} label=".unbreak/config.json" language="json" />
      </section>

      <section className="space-y-4">
        <DocHeading id="browser-section">Optional browser section</DocHeading>
        <p>
          Add <code className="font-mono text-[14px] text-[#FAFAFA]">browser</code>{" "}
          alongside the core fields. Use public, stable labels and static paths
          without query strings or fragments.
        </p>
        <p className="text-[14.5px] text-[#C4C4CC]">
          <strong className="text-[#FAFAFA]">Trailing-slash navigation (v0.5.0-beta.3):</strong>{" "}
          if your static server or framework normalizes routes with or without
          trailing slashes, configure your route paths to match the served
          canonical form so link and navigation assertions compare consistently.
        </p>
        <CodeBlock code={BROWSER_CONFIG} label="browser config" language="json" />
      </section>

      <section className="space-y-4">
        <DocHeading id="visual-section">Optional visual section</DocHeading>
        <p>
          Every visual route must also exist in{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            browser.routes
          </code>{" "}
          and be marked{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">
            public: true
          </code>
          . Each configured CSS mask must match a real element; missing masks
          invalidate capture.
        </p>
        <p className="text-[14.5px] text-[#C4C4CC]">
          <strong className="text-[#FAFAFA]">threshold</strong> is the maximum
          changed area in percent (0–100).{" "}
          <strong className="text-[#FAFAFA]">sensitivity</strong> sets
          pixelmatch color distance tolerance (0–1). Both default to{" "}
          <code className="font-mono text-[13.5px] text-[#FAFAFA]">0.1</code>.
          Default storage budget (<code className="font-mono text-[13.5px]">maxMB</code>)
          is 256 MiB (1–4096).
        </p>
        <CodeBlock code={VISUAL_CONFIG} label="visual config" language="json" />
      </section>

      <section className="space-y-4">
        <DocHeading id="interactions-section">Explicit interactions array</DocHeading>
        <p>
          Add <code className="font-mono text-[14px] text-[#FAFAFA]">interactions</code>{" "}
          inside <code className="font-mono text-[14px] text-[#FAFAFA]">browser</code>{" "}
          only after reviewing the target application. Configuration alone does
          not authorize clicks — pass{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--interact</code>{" "}
          at runtime. Place navigation last.
        </p>
        <CodeBlock
          code={INTERACTIONS_CONFIG}
          label="browser.interactions"
          language="json"
        />
      </section>
    </DocsShell>
  );
}
