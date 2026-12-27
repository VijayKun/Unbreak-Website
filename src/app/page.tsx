import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { TerminalDemo } from "@/components/TerminalDemo";
import { WinterSnow } from "@/components/WinterSnow";
import { DiffDemo } from "@/components/DiffDemo";
import { WorkflowSection } from "@/components/WorkflowSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { BenchmarkSection } from "@/components/BenchmarkSection";
import { IntegrationsDiagram } from "@/components/IntegrationsDiagram";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CodeBlock } from "@/components/CodeBlock";
import { RevealBlock, RevealMask } from "@/components/MotionPrimitives";
import { HOME_FAQS, buildFaqJsonLd } from "@/lib/faq";
import { SITE } from "@/lib/site";
import { RELEASE } from "@/lib/release";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero & Centerpiece Terminal */}
      <section className="relative pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-18 md:pb-24 overflow-x-clip">
        <WinterSnow />
        <div className="container-page relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-10 lg:gap-12 items-center">
            <div className="min-w-0">
              <p className="type-eyebrow mb-5 inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" aria-hidden="true" />
                <span>{RELEASE.statusLine}</span>
              </p>

              <h1 className="type-hero text-[#FAFAFA] !text-[clamp(2.5rem,4.6vw,4.5rem)]">
                <RevealMask immediate delay={0.05}>
                  AI breaks your code.
                </RevealMask>
                <RevealMask immediate delay={0.16}>
                  Unbreak catches it.
                </RevealMask>
              </h1>

              <p className="type-body mt-6 max-w-[46ch]">
                Open-source regression protection for AI-assisted software
                development. Detect broken functionality, visual changes and
                failing tests before they become bigger problems.
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group btn-press inline-flex items-center justify-center gap-2 h-[46px] px-6 text-[14.5px] font-semibold bg-[#FAFAFA] text-[#080808] hover:bg-[#E4E4E7] rounded-[3px]"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/docs"
                  className="group btn-press inline-flex items-center justify-center gap-2 h-[46px] px-6 text-[14.5px] font-medium text-[#FAFAFA] border border-[#262626] hover:border-[#3F3F46] hover:bg-[#111111] rounded-[3px]"
                >
                  <span>Documentation</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <p className="mt-7 font-mono text-[13px] text-[#9E9EA8]">
                <span className="text-[#FAFAFA] font-medium">{SITE.tagline}</span>{" "}
                · Open source · Local-first · MIT
              </p>
            </div>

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

      {/* 5. Verification Statistics, Benchmark & Local-first Architecture */}
      <section className="hairline-t py-12 sm:py-16 md:py-22">
        <div className="container-page">
          <BenchmarkSection />
        </div>
      </section>

      {/* 6. MCP Integration Architecture */}
      <section className="hairline-t py-12 sm:py-16 md:py-22">
        <div className="container-page">
          <IntegrationsDiagram />
        </div>
      </section>

      {/* 6.5 FAQ */}
      <section className="hairline-t py-12 sm:py-16 md:py-22">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildFaqJsonLd(HOME_FAQS)),
          }}
        />
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1.32fr)] gap-10 lg:gap-16 items-start">
            <RevealBlock>
              <p className="type-eyebrow mb-4">FAQ</p>
              <h2 className="type-section text-[#FAFAFA]">Common questions.</h2>
              <p className="type-body mt-4 max-w-[34ch]">
                Quick answers about verification, privacy, AI coding agents and
                beta access.
              </p>
              <Link
                href="/faq"
                className="mt-6 link-underline text-[14.5px] font-medium text-[#FAFAFA]"
              >
                Read all technical FAQs
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </RevealBlock>

            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 7. Public Beta + Installation & Final CTA */}
      <section
        id="installation"
        className="hairline-t py-12 sm:py-16 md:py-24 scroll-mt-20"
      >
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-start">
            <RevealBlock>
              <p className="type-eyebrow mb-4">
                {RELEASE.stageLabel} · {RELEASE.version} · Experimental
              </p>
              <h2 className="type-cta text-[#FAFAFA]">
                <RevealMask>Try Unbreak</RevealMask>
                <RevealMask delay={0.08}>in your workflow.</RevealMask>
              </h2>
              <p className="type-body mt-5 max-w-[44ch]">
                Unbreak {RELEASE.version} is officially published on npm and
                GitHub Releases as an experimental {RELEASE.stageLabel}.
                Independent developer acceptance is deferred while real-world
                feedback is collected.
              </p>

              <dl className="mt-6 pt-5 border-t border-[#262626] space-y-2.5 text-[14.5px] text-[#C4C4CC]">
                <div>
                  <dt className="inline font-mono text-[12px] uppercase tracking-[0.06em] text-[#9E9EA8] mr-2">
                    Feedback:
                  </dt>
                  <dd className="inline">
                    Setup friction, false positives, missed regressions and MCP
                    compatibility.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-mono text-[12px] uppercase tracking-[0.06em] text-[#9E9EA8] mr-2">
                    Status:
                  </dt>
                  <dd className="inline">
                    Experimental — test on non-production repositories first.
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={RELEASE.npmUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group btn-press inline-flex items-center justify-center gap-2 h-[46px] px-6 text-[14.5px] font-semibold bg-[#FAFAFA] text-[#080808] hover:bg-[#E4E4E7] rounded-[3px]"
                >
                  <span>View on npm</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={RELEASE.githubReleaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex items-center justify-center gap-1.5 h-[46px] px-6 text-[14.5px] font-medium text-[#FAFAFA] border border-[#262626] hover:border-[#3F3F46] hover:bg-[#111111] rounded-[3px]"
                >
                  <span>Release {RELEASE.version}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
                <a
                  href={SITE.githubIssuesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-[#C4C4CC] hover:text-[#FAFAFA]"
                >
                  Share beta feedback
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/docs/installation"
                  className="link-underline text-[#C4C4CC] hover:text-[#FAFAFA]"
                >
                  Installation guide
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.08} className="space-y-4">
              <div>
                <p className="font-mono text-[12.5px] text-[#4ADE80] mb-2">
                  Recommended — project-local install
                </p>
                <CodeBlock
                  code={RELEASE.npmLocalInstallCommand}
                  label="local install"
                  language="sh"
                />
                <p className="mt-2 font-mono text-[12px] text-[#9E9EA8]">
                  Run locally with{" "}
                  <code className="text-[#FAFAFA]">{RELEASE.npxCommand}</code>
                </p>
              </div>

              <div>
                <p className="font-mono text-[12.5px] text-[#9E9EA8] mb-2">
                  Global install
                </p>
                <CodeBlock
                  code={RELEASE.npmInstallCommand}
                  label="global install"
                  language="sh"
                />
              </div>

              <p className="font-mono text-[12px] text-[#8B8B95]">
                Prerequisites: Node.js 22, 24 or 26 · Git · Prefer building from
                source? See{" "}
                <Link
                  href="/docs/installation"
                  className="text-[#C4C4CC] underline underline-offset-4 decoration-[#3F3F46] hover:text-[#FAFAFA]"
                >
                  installation docs
                </Link>
                .
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}
