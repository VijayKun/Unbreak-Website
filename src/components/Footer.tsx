"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { SITE } from "@/lib/site";

export function Footer() {
  const rawPathname = usePathname();
  const pathname =
    (rawPathname || "/").replace(/\.html$/, "").replace(/\/$/, "") || "/";
  const isHome = pathname === "/";

  return (
    <footer className="border-t border-[#262626] bg-[#080808] overflow-hidden">
      <div className="container-page pt-10 pb-[max(2rem,env(safe-area-inset-bottom))]">
        <div
          className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 ${
            isHome ? "pb-10 border-b border-[#262626]" : ""
          }`}
        >
          <div className="flex items-center gap-3">
            <BrandLogo size={20} variant="white" className="shrink-0" />
            <span className="font-display text-[17px] font-semibold tracking-[-0.025em] text-[#FAFAFA]">
              {SITE.name}
            </span>
            <span className="text-[#3F3F46]" aria-hidden="true">
              /
            </span>
            <span className="text-[14px] text-[#A1A1AA] whitespace-nowrap">
              {SITE.tagline}
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-3 w-full sm:w-auto text-[14px] font-medium text-[#C4C4CC] shrink-0"
          >
            <Link
              href="/docs"
              className="hover:text-[#FAFAFA] transition-colors"
            >
              Docs
            </Link>
            <Link
              href="/faq"
              className="hover:text-[#FAFAFA] transition-colors"
            >
              FAQ
            </Link>
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FAFAFA] transition-colors"
            >
              GitHub
            </a>
            <Link
              href="/changelog"
              className="hover:text-[#FAFAFA] transition-colors"
            >
              Changelog
            </Link>
            <a
              href={SITE.githubLicenseUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FAFAFA] transition-colors"
            >
              License
            </a>
            <Link
              href="/about"
              className="hover:text-[#FAFAFA] transition-colors"
            >
              About
            </Link>
            <Link
              href="/developer"
              className="hover:text-[#FAFAFA] transition-colors"
            >
              Developer
            </Link>
          </nav>
        </div>

        {/* Keep the oversized wordmark exclusively on the homepage */}
        {isHome && (
          <div className="pt-6 sm:pt-8 pb-1 sm:pb-2 select-none" aria-hidden="true">
            <div className="font-display font-semibold tracking-[-0.055em] leading-[0.84] text-[#FAFAFA]/92 text-[clamp(3.35rem,18vw,14rem)]">
              Unbreak
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
