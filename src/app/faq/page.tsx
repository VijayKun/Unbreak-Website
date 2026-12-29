import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/DocsShell";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQ_ITEMS, buildFaqJsonLd } from "@/lib/faq";
import { SITE } from "@/lib/site";

const PAGE_TITLE = "FAQ";
const PAGE_DESCRIPTION =
  "Frequently asked questions about Unbreak: regression detection, protected files, AI coding agent compatibility, MCP status, privacy, security, npm installation, and Public Beta status.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/faq" },
  openGraph: {
    type: "website",
    title: `${PAGE_TITLE} — Unbreak`,
    description: PAGE_DESCRIPTION,
    url: `${SITE.baseUrl.replace(/\/$/, "")}/faq`,
    siteName: SITE.name,
  },
  twitter: {
    card: "summary",
    title: `${PAGE_TITLE} — Unbreak`,
    description: PAGE_DESCRIPTION,
  },
};

export default function FaqPage() {
  const faqJsonLd = buildFaqJsonLd(FAQ_ITEMS);

  return (
    <DocsShell
      eyebrow="Frequently asked questions"
      title="FAQ"
      description="Technical answers derived from the Unbreak documentation and verified v0.5.0-beta.3 implementation."
      hideSidebar
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <FaqAccordion items={FAQ_ITEMS} />

      <div className="pt-8 border-t border-[#262626] flex flex-wrap items-center justify-between gap-4 text-[14.5px] text-[#9E9EA8]">
        <span>
          Have another question? Read the{" "}
          <Link
            href="/docs"
            className="text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
          >
            documentation
          </Link>{" "}
          or open an issue.
        </span>
        <a
          href={SITE.githubIssuesUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[#FAFAFA] underline underline-offset-4 decoration-[#3F3F46] hover:decoration-[#FAFAFA]"
        >
          GitHub Issues
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </DocsShell>
  );
}
