"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronRight,
  ChevronLeft,
  PanelLeft,
  X,
  List,
} from "lucide-react";
import { DOCS_TREE, getDocItem, getPrevNext } from "@/lib/docs-nav";
import { DocsSearch } from "./DocsSearch";

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

interface DocsShellProps {
  eyebrow?: string;
  title: string;
  description: string;
  children: React.ReactNode;
  hideSidebar?: boolean;
}

export function DocsShell({
  eyebrow,
  title,
  description,
  children,
  hideSidebar = false,
}: DocsShellProps) {
  const rawPathname = usePathname();
  const pathname =
    (rawPathname || "/").replace(/\.html$/, "").replace(/\/$/, "") || "/";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [headings, setHeadings] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  const currentItem = getDocItem(pathname);
  const { prev, next } = getPrevNext(pathname);

  // Close mobile drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
    setTocOpen(false);
  }, [pathname]);

  // Prevent background scrolling while mobile docs drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  // Automatically collect headings inside the article for "On this page"
  useEffect(() => {
    const article = document.getElementById("docs-article-content");
    if (!article) return;
    const nodes = Array.from(article.querySelectorAll("h2[id], h3[id]"));
    const items: TocItem[] = nodes.map((node) => ({
      id: node.id,
      text: (node.textContent || "").trim(),
      level: node.tagName === "H3" ? 3 : 2,
    }));
    setHeadings(items);
    if (items.length > 0) setActiveId(items[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-84px 0px -65% 0px", threshold: 0.05 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  const sidebarContent = (
    <div className="space-y-6">
      <DocsSearch />

      <nav aria-label="Documentation sidebar" className="space-y-6">
        {DOCS_TREE.map((group) => (
          <div key={group.title}>
            <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#9E9EA8] mb-2">
              {group.title}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block py-1.5 pl-3 text-[14px] transition-colors border-l ${
                        active
                          ? "border-[#FAFAFA] text-[#FAFAFA] font-medium"
                          : "border-[#262626] text-[#B4B4BC] hover:text-[#FAFAFA] hover:border-[#52525B]"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 py-8 lg:py-12">
      {/* Mobile documentation controls — 44px touch targets */}
      {!hideSidebar && (
        <div className="lg:hidden flex flex-wrap items-center gap-2.5 pb-4 mb-6 border-b border-[#262626]">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 text-[14px] font-medium text-[#FAFAFA] bg-[#111111] border border-[#262626] rounded-[3px]"
            aria-label="Open documentation menu"
          >
            <PanelLeft className="w-4 h-4" aria-hidden="true" />
            <span>Menu</span>
          </button>

          {headings.length > 0 && (
            <button
              type="button"
              onClick={() => setTocOpen((v) => !v)}
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 text-[14px] font-medium text-[#C4C4CC] bg-[#111111] border border-[#262626] rounded-[3px]"
              aria-expanded={tocOpen}
            >
              <List className="w-4 h-4" aria-hidden="true" />
              <span>On this page</span>
            </button>
          )}
        </div>
      )}

      {/* Mobile collapsible On this page */}
      {tocOpen && headings.length > 0 && (
        <div className="lg:hidden mb-6 p-4 bg-[#111111] border border-[#262626] rounded-[3px]">
          <ul className="space-y-2 text-[14px]">
            {headings.map((h) => (
              <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                <a
                  href={`#${h.id}`}
                  onClick={() => setTocOpen(false)}
                  className="text-[#C4C4CC] hover:text-[#FAFAFA]"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mobile documentation drawer */}
      {drawerOpen && !hideSidebar && (
        <div
          className="fixed inset-0 z-[90] lg:hidden bg-[#000000]/75 flex"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Documentation menu"
        >
          <div
            className="w-[300px] max-w-[85vw] h-full bg-[#080808] border-r border-[#262626] p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#262626]">
              <span className="font-display text-[16px] font-semibold text-[#FAFAFA]">
                Documentation
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1 text-[#A1A1AA] hover:text-[#FAFAFA]"
                aria-label="Close documentation menu"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Three-column desktop grid */}
      <div
        className={
          hideSidebar
            ? "max-w-[820px] mx-auto"
            : "grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] xl:grid-cols-[252px_minmax(0,1fr)_212px] gap-10 xl:gap-14 items-start"
        }
      >
        {/* Left: Sticky Sidebar */}
        {!hideSidebar && (
          <aside className="hidden lg:block sticky top-[100px] max-h-[calc(100vh-120px)] overflow-y-auto pr-2">
            {sidebarContent}
          </aside>
        )}

        {/* Center: Main Reading Column */}
        <article className="min-w-0 max-w-[760px]">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[13px] font-mono text-[#9E9EA8] mb-5"
          >
            <Link href="/" className="hover:text-[#FAFAFA] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#52525B]" aria-hidden="true" />
            {currentItem?.section && (
              <>
                <span>{currentItem.section}</span>
                <ChevronRight
                  className="w-3.5 h-3.5 text-[#52525B]"
                  aria-hidden="true"
                />
              </>
            )}
            <span className="text-[#FAFAFA] truncate">{title}</span>
          </nav>

          <header className="pb-8 mb-10 border-b border-[#262626]">
            {eyebrow && (
              <p className="type-eyebrow mb-3 text-[#9E9EA8]">{eyebrow}</p>
            )}
            <h1 className="font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#FAFAFA] [text-wrap:balance]">
              {title}
            </h1>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#C4C4CC]">
              {description}
            </p>
          </header>

          <div
            id="docs-article-content"
            className="space-y-10 text-[16px] leading-[1.72] text-[#D4D4D8]"
          >
            {children}
          </div>

          {/* Previous / Next Navigation */}
          {!hideSidebar && (prev || next) && (
            <nav
              aria-label="Previous and next pages"
              className="mt-14 pt-8 border-t border-[#262626] grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {prev ? (
                <Link
                  href={prev.href}
                  className="group p-4 border border-[#262626] hover:border-[#52525B] bg-[#0B0B0B] hover:bg-[#111111] rounded-[3px] transition-colors flex flex-col gap-1"
                >
                  <span className="inline-flex items-center gap-1 text-[12px] font-mono text-[#9E9EA8]">
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Previous
                  </span>
                  <span className="font-display text-[16px] font-medium text-[#FAFAFA]">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={next.href}
                  className="group p-4 border border-[#262626] hover:border-[#52525B] bg-[#0B0B0B] hover:bg-[#111111] rounded-[3px] transition-colors flex flex-col items-end text-right gap-1"
                >
                  <span className="inline-flex items-center gap-1 text-[12px] font-mono text-[#9E9EA8]">
                    Next
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-[16px] font-medium text-[#FAFAFA]">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          )}
        </article>

        {/* Right: Sticky On This Page TOC */}
        {!hideSidebar && (
          <aside className="hidden xl:block sticky top-[100px] max-h-[calc(100vh-120px)] overflow-y-auto">
            {headings.length > 0 && (
              <nav aria-label="On this page">
                <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#9E9EA8] mb-3">
                  On this page
                </p>
                <ul className="space-y-2 border-l border-[#262626]">
                  {headings.map((h) => {
                    const active = activeId === h.id;
                    return (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className={`block text-[13.5px] leading-[1.4] transition-colors -ml-[1px] border-l ${
                            h.level === 3 ? "pl-5" : "pl-3.5"
                          } ${
                            active
                              ? "border-[#FAFAFA] text-[#FAFAFA] font-medium"
                              : "border-transparent text-[#9E9EA8] hover:text-[#FAFAFA]"
                          }`}
                        >
                          {h.text}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
