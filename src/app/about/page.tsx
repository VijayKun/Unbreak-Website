import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { DocsShell } from "@/components/DocsShell";
import { DocHeading } from "@/components/DocHeading";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Unbreak exists, the problem it solves, its local-first architecture, engineering principles, and open-source philosophy.",
};

export default function AboutPage() {
  return (
    <DocsShell
      eyebrow="About"
      title="About Unbreak"
      description="An independent, local-first verification layer built for developers working with AI coding agents."
      hideSidebar
    >
      <section className="space-y-4">
        <div className="flex items-center gap-3.5 pb-4">
          <BrandLogo size={32} variant="white" />
          <div>
            <p className="font-display text-[20px] font-semibold tracking-[-0.025em] text-[#FAFAFA] leading-none">
              Unbreak
            </p>
            <p className="mt-1 font-mono text-[12px] text-[#9E9EA8]">
              {SITE.tagline} · {SITE.version}
            </p>
          </div>
        </div>

        <DocHeading id="why-it-exists">Why Unbreak exists</DocHeading>
        <p>
          AI coding agents make it fast to implement features, refactor modules
          and ship experiments. That same speed makes it easy to lose track of
          what was already working. A single change can silently modify a
          protected manifest, break a passing test or remove an essential UI
          control.
        </p>
        <p>
          Unbreak was created to provide a calm, independent check around
          AI-assisted workflows — giving developers concrete evidence of what
          changed before shipping.
        </p>
      </section>

      <section className="space-y-4 pt-6 border-t border-[#262626]">
        <DocHeading id="local-first">Local-first architecture</DocHeading>
        <p>
          Everything in Unbreak core executes locally on your machine. File
          hashes, baselines, protected-path checks, script exit comparisons,
          optional Chromium captures and offline HTML reports stay inside your
          project&apos;s private{" "}
          <code className="font-mono text-[14px] text-[#FAFAFA]">.unbreak/</code>{" "}
          directory.
        </p>
        <ul className="space-y-2.5 list-disc list-inside text-[#C4C4CC]">
          <li>No required cloud account or hosted dashboard.</li>
          <li>No telemetry in the documented core architecture.</li>
          <li>No required AI provider API key.</li>
          <li>Works independently of which editor or coding agent you use.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-[#262626]">
        <DocHeading id="principles">Engineering &amp; privacy principles</DocHeading>
        <ul className="space-y-2.5 list-disc list-inside text-[#C4C4CC]">
          <li>
            <strong className="text-[#FAFAFA]">Explicit trust:</strong> package
            scripts never run without{" "}
            <code className="font-mono text-[13.5px]">--trust</code>, and
            browser clicks never run without{" "}
            <code className="font-mono text-[13.5px]">--interact</code>.
          </li>
          <li>
            <strong className="text-[#FAFAFA]">Evidence over claims:</strong>{" "}
            Unbreak surfaces regressions with expected vs actual outcomes rather
            than promising automatic fixes or bug-free software.
          </li>
          <li>
            <strong className="text-[#FAFAFA]">Privacy by default:</strong>{" "}
            credential filename exclusions, fingerprinted dynamic strings and
            default input masks help reduce accidental exposure — though local
            reports should always remain private.
          </li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-[#262626]">
        <DocHeading id="open-source">Open source &amp; creator</DocHeading>
        <p>
          Unbreak is free and open-source software licensed under the{" "}
          <a
            href={SITE.githubLicenseUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            MIT License
          </a>
          . The project is independently developed and maintained by{" "}
          <Link
            href="/developer"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            Vijay Singh Kushwah
          </Link>{" "}
          (
          <a
            href="https://github.com/VijayKun"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            @VijayKun
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          ).
        </p>

        <div className="pt-4 flex flex-wrap items-center gap-4">
          <Link
            href="/docs/installation"
            className="btn-press inline-flex items-center gap-2 h-10 px-5 text-[14px] font-semibold bg-[#FAFAFA] text-[#080808] hover:bg-[#E4E4E7] rounded-[3px]"
          >
            Install Unbreak
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-press inline-flex items-center gap-1.5 h-10 px-5 text-[14px] font-medium text-[#FAFAFA] border border-[#262626] hover:border-[#3F3F46] hover:bg-[#111111] rounded-[3px]"
          >
            Source repository
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </DocsShell>
  );
}
