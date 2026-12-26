import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { TerminalDemo } from "@/components/TerminalDemo";
import { WinterSnow } from "@/components/WinterSnow";
import { DiffDemo } from "@/components/DiffDemo";
import { WorkflowSection } from "@/components/WorkflowSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { BenchmarkSection } from "@/components/BenchmarkSection";
import { IntegrationsDiagram } from "@/components/IntegrationsDiagram";
import { CodeBlock } from "@/components/CodeBlock";
import { RevealBlock, RevealMask } from "@/components/MotionPrimitives";
import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero & Centerpiece Terminal */}
      <section className="relative pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-18 md:pb-24 overflow-x-clip">
        <WinterSnow />
        <div className="container-page relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-10 lg:gap-12 items-center">
            {/* Editorial Copy — balanced left column with CTAs directly underneath */}
            <div className="min-w-0">
              <p className="type-eyebrow mb-5">Open-source developer tool</p>

              <h1 className="type-hero text-[#FAFAFA]">
                <RevealMask immediate delay={0.05}>
                  Build more.
                </RevealMask>
                <RevealMask immediate delay={0.16}>
                  Break less.
                </RevealMask>
              </h1>

              <p className="type-body mt-6 max-w-[44ch]">
                The safety layer for AI coding agents. Detect regressions,
                protect critical files and verify what changed before shipping
                your code.
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  href="#installation"
                  className="group btn-press inline-flex items-center justify-center gap-2 h-[46px] px-6 text-[14.5px] font-semibold bg-[#FAFAFA] text-[#080808] hover:bg-[#E4E4E7] rounded-[3px]"
                >
                  <span>Get started</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex items-center justify-center gap-1.5 h-[46px] px-6 text-[14.5px] font-medium text-[#FAFAFA] border border-[#262626] hover:border-[#3F3F46] hover:bg-[#111111] rounded-[3px]"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-7 font-mono text-[13px] text-[#8B8B95]">
                Open source · Local-first · MIT · {SITE.version}
              </p>
            </div>

            {/* Right column: Upgraded terminal with organic snow drift */}
            <div className="min-w-0 lg:pt-2">
              <TerminalDemo />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Problem & Animated Regression Example */}
      <section className="hairline-t py-12 sm:py-16 md:py-22">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] gap-10 lg:gap-14 items-center">
            <RevealBlock>
              <p className="type-eyebrow mb-4">The problem</p>
              <h2 className="type-section text-[#FAFAFA]">
                Your AI writes code. Who checks what it breaks?
              </h2>
              <p className="type-body mt-5 max-w-[44ch]">
                AI coding agents move fast, but a single edit can silently alter
                a protected file or break a previously passing check. Unbreak
                catches the regression and surfaces evidence so you can fix it.
              </p>
              <p className="mt-4 font-mono text-[12.5px] text-[#8B8B95]">
                Unbreak detects and reports regressions. It does not
                automatically modify your code.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <DiffDemo />
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 3. How Unbreak Works */}
      <section className="hairline-t py-12 sm:py-16 md:py-22">
        <div className="container-page">
          <RevealBlock className="max-w-[680px]">
            <p className="type-eyebrow mb-4">How it works</p>
            <h2 className="type-section text-[#FAFAFA]">
              Know what changed. Know what broke.
            </h2>
          </RevealBlock>

          <WorkflowSection />
        </div>
      </section>

      {/* 4. Core Capabilities (Protect / Detect / Understand) */}
      <section className="hairline-t py-12 sm:py-16 md:py-22">
        <div className="container-page">
          <RevealBlock className="max-w-[680px] mb-10">
            <p className="type-eyebrow mb-4">Capabilities</p>
            <h2 className="type-section text-[#FAFAFA]">
              Verification, not guesswork.
            </h2>
          </RevealBlock>

          <CapabilitiesSection />
        </div>
      </section>

      {/* 5. Performance & Local-first Architecture */}
      <section className="hairline-t py-12 sm:py-16 md:py-22">
        <div className="container-page">
          <BenchmarkSection />
        </div>
      </section>

      {/* 6. Agent Integrations Architecture */}
      <section className="hairline-t py-12 sm:py-16 md:py-22">
        <div className="container-page">
          <IntegrationsDiagram />
        </div>
      </section>

      {/* 7. Installation & Final CTA */}
      <section
        id="installation"
        className="hairline-t py-12 sm:py-16 md:py-24 scroll-mt-20"
      >
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-start">
            <RevealBlock>
              <p className="type-eyebrow mb-4">Get started</p>
              <h2 className="type-cta text-[#FAFAFA]">
                <RevealMask>Move fast.</RevealMask>
                <RevealMask delay={0.08}>Keep what works.</RevealMask>
              </h2>
              <p className="type-body mt-5 max-w-[44ch]">
                The {SITE.version} release runs from source. Clone the
                repository, build the CLI and start verifying locally.
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  href="/docs/installation"
                  className="group btn-press inline-flex items-center justify-center gap-2 h-[46px] px-6 text-[14.5px] font-semibold bg-[#FAFAFA] text-[#080808] hover:bg-[#E4E4E7] rounded-[3px]"
                >
                  <span>Installation guide</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex items-center justify-center gap-1.5 h-[46px] px-6 text-[14.5px] font-medium text-[#FAFAFA] border border-[#262626] hover:border-[#3F3F46] hover:bg-[#111111] rounded-[3px]"
                >
                  <span>View source</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <p className="font-mono text-[12.5px] text-[#8B8B95] mb-3">
                Prerequisites: Node.js 22, 24 or 26 · Git · pnpm
              </p>
              <CodeBlock code={SITE.cloneCommand} label="install from source" />
              <p className="mt-3 font-mono text-[12px] text-[#8B8B95]">
                npm registry publication is not yet confirmed for this alpha.
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}
