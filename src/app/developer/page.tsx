import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

const PAGE_TITLE = "Vijay Singh Kushwah — Creator of Unbreak";
const PAGE_DESCRIPTION =
  "Meet Vijay Singh Kushwah, the independent developer behind Unbreak, an open-source local-first regression verification tool for AI-assisted development.";

const GITHUB_PROFILE = "https://github.com/VijayKun";
const LINKEDIN_PROFILE = "https://www.linkedin.com/in/vijay-kushwah-45985942a";
const X_PROFILE = "https://x.com/V1jayy";
const ISSUES_URL = "https://github.com/VijayKun/Unbreak/issues";

/**
 * Set to a real photograph path under /public (e.g. "/images/vijay.jpg")
 * once supplied. Kept null so no fake or unfinished placeholder is published.
 */
const PORTRAIT_SRC: string | null = null;

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/developer" },
  openGraph: {
    type: "profile",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE.baseUrl.replace(/\/$/, "")}/developer`,
    siteName: SITE.name,
  },
  twitter: {
    card: "summary",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vijay Singh Kushwah",
  jobTitle: "Developer, Indie Hacker and Creator of Unbreak",
  url: `${SITE.baseUrl.replace(/\/$/, "")}/developer`,
  sameAs: [GITHUB_PROFILE, LINKEDIN_PROFILE, X_PROFILE],
};

const PRINCIPLES = [
  {
    number: "01",
    title: "Open source",
    description:
      "Developers should be able to inspect, understand and improve the tools they depend on.",
  },
  {
    number: "02",
    title: "Local-first",
    description:
      "Project files and verification evidence should remain under the developer's control.",
  },
  {
    number: "03",
    title: "Evidence over promises",
    description:
      "Software changes should be verified through evidence, not assumptions.",
  },
  {
    number: "04",
    title: "Simplicity",
    description:
      "Powerful tools should not require unnecessary complexity.",
  },
] as const;

function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function DeveloperPortrait({ src }: { src: string | null }) {
  if (!src) return null;

  return (
    <figure className="w-full max-w-[340px]">
      <div className="aspect-[4/5] w-full bg-[#111111] border border-[#262626] rounded-[3px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt="Vijay Singh Kushwah"
          className="w-full h-full object-cover object-top grayscale contrast-[1.04]"
        />
      </div>
      <figcaption className="mt-2.5 font-mono text-[12px] text-[#9E9EA8]">
        Vijay Singh Kushwah
      </figcaption>
    </figure>
  );
}

export default function DeveloperPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* 1. Developer Introduction */}
      <section className="pt-8 pb-10 sm:pt-11 sm:pb-14 md:pt-16 md:pb-16">
        <div className="container-page">
          <div
            className={
              PORTRAIT_SRC
                ? "grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,1fr)_340px] gap-10 lg:gap-16 items-start"
                : "max-w-[780px]"
            }
          >
            <div className="min-w-0">
              <p className="type-eyebrow !text-[#C4C4CC] mb-4">
                The person behind Unbreak
              </p>

              <h1 className="font-display text-[clamp(2.25rem,6vw,4.75rem)] font-semibold tracking-[-0.042em] leading-[1.02] text-[#FAFAFA]">
                Vijay Singh Kushwah
              </h1>

              <p className="mt-5 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium tracking-[-0.02em] text-[#E4E4E7]">
                Developer. Indie Hacker. Creator of Unbreak.
              </p>
              <p className="type-body mt-3.5 max-w-[46ch]">
                Building tools that make software development better.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={GITHUB_PROFILE}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex items-center gap-2.5 h-11 px-5 text-[14px] font-semibold bg-[#FAFAFA] text-[#080808] hover:bg-[#E4E4E7] rounded-[3px]"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={LINKEDIN_PROFILE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center gap-2.5 h-11 px-5 text-[14px] font-medium text-[#FAFAFA] border border-[#262626] hover:border-[#3F3F46] hover:bg-[#111111] rounded-[3px]"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={X_PROFILE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center gap-2.5 h-11 px-5 text-[14px] font-medium text-[#FAFAFA] border border-[#262626] hover:border-[#3F3F46] hover:bg-[#111111] rounded-[3px]"
                >
                  <XIcon className="w-4 h-4" />
                  <span>@V1jayy</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <DeveloperPortrait src={PORTRAIT_SRC} />
          </div>
        </div>
      </section>

      {/* 2. Why I built Unbreak */}
      <section className="hairline-t py-10 sm:py-14 md:py-16">
        <div className="container-page">
          <div className="max-w-[720px]">
            <p className="type-eyebrow !text-[#C4C4CC] mb-4">
              Why I built Unbreak
            </p>
            <div className="space-y-5 text-[clamp(1.1rem,1.65vw,1.3rem)] leading-[1.6] text-[#E4E4E7] tracking-[-0.01em]">
              <p>
                While building software with AI coding agents, I noticed a
                recurring problem: fixing one thing could quietly break another.
              </p>
              <p>
                The faster I built, the harder it became to keep track of what
                was still working.
              </p>
              <p>
                That&apos;s why I started building Unbreak — an independent
                verification layer that helps developers catch unintended
                changes before they become bigger problems.
              </p>
              <p>
                I don&apos;t want developers to slow down. I want them to build
                faster with more confidence.
              </p>
              <p className="text-[#FAFAFA] font-medium">
                Unbreak is my attempt to make that possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Engineering Philosophy */}
      <section className="hairline-t py-10 sm:py-14 md:py-16">
        <div className="container-page">
          <div className="max-w-[680px] mb-9">
            <p className="type-eyebrow !text-[#C4C4CC] mb-3.5">
              Engineering philosophy
            </p>
            <h2 className="type-section text-[#FAFAFA]">
              Four principles that shape the work.
            </h2>
          </div>

          <div className="border-t border-[#262626] divide-y divide-[#262626]">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="py-6 grid grid-cols-1 md:grid-cols-[80px_280px_minmax(0,1fr)] gap-3 md:gap-8 items-baseline"
              >
                <span className="font-mono text-[13px] text-[#9E9EA8]">
                  {item.number}
                </span>
                <h3 className="font-display text-[24px] font-medium tracking-[-0.025em] text-[#FAFAFA]">
                  {item.title}
                </h3>
                <p className="text-[16.5px] leading-[1.65] text-[#C4C4CC] max-w-[50ch]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Built in the open */}
      <section className="hairline-t py-10 sm:py-14 md:py-16">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] gap-10 items-start">
            <div>
              <p className="type-eyebrow !text-[#C4C4CC] mb-3.5">
                Built in the open
              </p>
              <h2 className="type-section text-[#FAFAFA]">
                Independently developed. Open to feedback.
              </h2>
              <p className="type-body mt-4 max-w-[48ch]">
                Unbreak is an independently developed, MIT-licensed open-source
                project. If you run into a bug, have feedback on real-world
                verification workflows or want to contribute, the repository is
                open.
              </p>
            </div>

            <div className="border-t border-[#262626] divide-y divide-[#262626]">
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group py-4.5 flex items-center justify-between gap-4 text-[#FAFAFA]"
              >
                <div>
                  <p className="font-display text-[18px] font-medium">
                    Core repository
                  </p>
                  <p className="mt-0.5 font-mono text-[13px] text-[#9E9EA8]">
                    github.com/VijayKun/Unbreak
                  </p>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-[#71717A] group-hover:text-[#FAFAFA] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href={ISSUES_URL}
                target="_blank"
                rel="noreferrer"
                className="group py-4.5 flex items-center justify-between gap-4 text-[#FAFAFA]"
              >
                <div>
                  <p className="font-display text-[18px] font-medium">
                    Issue tracker
                  </p>
                  <p className="mt-0.5 font-mono text-[13px] text-[#9E9EA8]">
                    Report bugs and share feedback
                  </p>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-[#71717A] group-hover:text-[#FAFAFA] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </a>

              <Link
                href="/docs/contributing"
                className="group py-4.5 flex items-center justify-between gap-4 text-[#FAFAFA]"
              >
                <div>
                  <p className="font-display text-[18px] font-medium">
                    Contributing guide
                  </p>
                  <p className="mt-0.5 font-mono text-[13px] text-[#9E9EA8]">
                    Tests, lint and validation fixtures
                  </p>
                </div>
                <ArrowRight
                  className="w-5 h-5 text-[#71717A] group-hover:text-[#FAFAFA] group-hover:translate-x-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Closing Statement */}
      <section className="hairline-t py-12 sm:py-16 md:py-20">
        <div className="container-page">
          <p className="font-display font-semibold tracking-[-0.045em] leading-[0.96] text-[#FAFAFA] text-[clamp(2.75rem,7vw,5.25rem)]">
            <span className="block">Build more.</span>
            <span className="block">Break less.</span>
          </p>
        </div>
      </section>
    </>
  );
}
