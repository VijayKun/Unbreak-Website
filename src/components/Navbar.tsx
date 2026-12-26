"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight } from "lucide-react";
import { LogoAssembleMark, EASE_OUT } from "./MotionPrimitives";
import { ButtonSnowCap } from "./SnowCap";
import { NAV_LINKS, SITE } from "@/lib/site";

function GitHubIcon({ className = "w-[18px] h-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <motion.header
      initial={{ opacity: 0.99, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: EASE_OUT }}
      className="sticky top-0 z-50 bg-[#080808] border-b border-[#262626]"
    >
      <div className="container-page h-[76px] flex items-center justify-between gap-6">
        {/* Left: Prominent official logo (34px) + Bold tight wordmark (24px) */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-[#FAFAFA] hover:opacity-90 transition-opacity shrink-0"
          aria-label="Unbreak home"
        >
          <LogoAssembleMark size={34} />
          <span className="font-display text-[24px] font-bold tracking-[-0.04em] leading-none">
            {SITE.name}
          </span>
        </Link>

        {/* Right: Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/docs"
                ? pathname === "/docs" || pathname === "/docs/installation"
                : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[15px] font-medium transition-colors ${
                  active
                    ? "text-[#FAFAFA]"
                    : "text-[#D4D4D8] hover:text-[#FAFAFA]"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-rule"
                    className="absolute left-0 right-0 -bottom-[24px] h-[2px] bg-[#FAFAFA]"
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                  />
                )}
              </Link>
            );
          })}

          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-[#D4D4D8] hover:text-[#FAFAFA] transition-colors"
            aria-label="Unbreak on GitHub"
          >
            <GitHubIcon className="w-[18px] h-[18px]" />
            <span>GitHub</span>
          </a>

          <Link
            href="/docs/installation"
            className="group btn-press relative inline-flex items-center justify-center gap-2.5 h-[46px] px-6 text-[14.5px] font-semibold tracking-[-0.01em] bg-[#FAFAFA] text-[#080808] hover:bg-[#E4E4E7] rounded-[3px] shrink-0"
          >
            <ButtonSnowCap />
            <span>Get started</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="btn-press md:hidden inline-flex items-center justify-center w-10 h-10 text-[#FAFAFA] border border-[#262626] hover:bg-[#111111] rounded-[3px]"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Animated mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="md:hidden bg-[#080808] border-t border-[#262626] overflow-hidden"
          >
            <div className="container-page py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`py-3 text-[17px] font-display font-medium tracking-[-0.02em] border-b border-[#262626]/70 transition-colors ${
                      active
                        ? "text-[#FAFAFA]"
                        : "text-[#C4C4CC] hover:text-[#FAFAFA]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="py-3 text-[17px] font-display font-medium tracking-[-0.02em] text-[#C4C4CC] hover:text-[#FAFAFA] border-b border-[#262626]/70 inline-flex items-center justify-between"
              >
                <span>GitHub</span>
                <GitHubIcon className="w-[18px] h-[18px]" />
              </a>
              <Link
                href="/docs/installation"
                className="btn-press mt-4 inline-flex items-center justify-center gap-2 h-[46px] px-5 text-[14.5px] font-semibold bg-[#FAFAFA] text-[#080808] hover:bg-[#E4E4E7] rounded-[3px]"
              >
                <span>Get started</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
