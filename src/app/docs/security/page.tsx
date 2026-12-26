import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security policy",
  description:
    "Trust boundaries, secret exclusions, browser isolation, screenshot privacy, and interaction safety for Unbreak.",
};

export default function SecurityPage() {
  return (
    <DocsShell
      eyebrow="Security"
      title="Security policy"
      description="Summary of SECURITY.md from the Unbreak repository. Review these boundaries before enabling --trust, screenshots or --interact."
    >
      <section className="space-y-4">
        <DocHeading id="reporting">Reporting vulnerabilities</DocHeading>
        <p>
          Report vulnerabilities privately to the maintainer through the
          hosting provider&apos;s private reporting channel when available. No
          public reporting email address is configured yet. Omit credentials,
          logs and real snapshots from reports.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="script-trust">Script execution trust boundary</DocHeading>
        <p>
          Trusted scripts run with your user permissions and environment and may
          access the network or change files. Timeouts cannot guarantee
          termination of detached child processes. Never run untrusted
          repositories with{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--trust</code>.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="browser-boundary">Browser &amp; network boundary</DocHeading>
        <p>
          Use disposable test services with read-only GET semantics. Browser
          checks block non-GET/HEAD requests, WebSockets, service workers, other
          origins, redirects and selected destructive path names. However,
          request interception is a safeguard — not an OS network sandbox — and
          a GET endpoint with side effects remains dangerous.
        </p>
        <p className="text-[#C4C4CC]">
          Do not use real accounts, production data, credential entry or
          authenticated session imports.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="screenshot-privacy">Screenshot &amp; report privacy</DocHeading>
        <p>
          Treat PNGs, JSON reports and offline HTML files inside{" "}
          <code className="font-mono text-[14px]">.unbreak/</code> as sensitive.
          Exclude <code className="font-mono text-[14px]">.unbreak/</code> from
          Git and CI uploads. Offline HTML embeds screenshot copies even after
          source PNGs are pruned.
        </p>
        <p className="text-[#C4C4CC]">
          All inputs, textareas,{" "}
          <code className="font-mono text-[13.5px]">contenteditable=true</code>{" "}
          and{" "}
          <code className="font-mono text-[13.5px]">data-unbreak-private</code>{" "}
          elements are masked by default, but masks and{" "}
          <code className="font-mono text-[13.5px]">public: true</code> are not
          a privacy guarantee.
        </p>
      </section>

      <section className="space-y-4">
        <DocHeading id="interaction-safety">Interaction gating</DocHeading>
        <p>
          Interactions require both reviewed configuration and{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">--interact</code>.
          Only <code className="font-mono text-[13.5px]">button</code>,{" "}
          <code className="font-mono text-[13.5px]">link</code>,{" "}
          <code className="font-mono text-[13.5px]">menuitem</code> and{" "}
          <code className="font-mono text-[13.5px]">tab</code> roles are
          accepted. Form-associated controls, downloads and selected dangerous
          labels are rejected.
        </p>
        <p className="text-[14px] text-[#9E9EA8]">
          Full policy:{" "}
          <a
            href={SITE.githubSecurityUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            SECURITY.md on GitHub
          </a>
          .
        </p>
      </section>
    </DocsShell>
  );
}
