"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { ALL_SEARCH_ITEMS } from "@/lib/docs-nav";

export function DocsSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_SEARCH_ITEMS;
    return ALL_SEARCH_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery("");
    }
  }, [open]);

  function navigateTo(href: string) {
    setOpen(false);
    router.push(href);
  }

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) =>
        results.length ? (i - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter" && results[selectedIndex]) {
      e.preventDefault();
      navigateTo(results[selectedIndex].href);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-between gap-2 min-h-[44px] lg:min-h-0 lg:h-9 px-3 text-[14px] lg:text-[13.5px] text-[#B4B4BC] bg-[#111111] border border-[#262626] hover:border-[#3F3F46] hover:text-[#FAFAFA] transition-colors rounded-[3px]"
        aria-label="Search documentation"
      >
        <span className="inline-flex items-center gap-2 truncate">
          <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Search docs...</span>
        </span>
        <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[11px] font-mono text-[#8B8B95] bg-[#080808] border border-[#262626] rounded-[2px] shrink-0">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4 bg-[#000000]/75"
          role="dialog"
          aria-modal="true"
          aria-label="Search documentation"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[580px] bg-[#111111] border border-[#3F3F46] rounded-[3px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 h-12 border-b border-[#262626] bg-[#0B0B0B]">
              <Search
                className="w-4 h-4 text-[#9E9EA8] shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search pages, commands, flags..."
                className="flex-1 bg-transparent text-[15px] text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none"
                aria-label="Search query"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[#9E9EA8] hover:text-[#FAFAFA] p-1"
                aria-label="Close search"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto py-2">
              {results.length === 0 ? (
                <p className="px-4 py-8 text-center text-[14px] text-[#8B8B95]">
                  No documentation matches &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul role="listbox" aria-label="Search results">
                  {results.map((item, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <li key={item.href} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onClick={() => navigateTo(item.href)}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          className={`w-full text-left px-4 py-3 flex items-start justify-between gap-4 transition-colors ${
                            active ? "bg-[#1A1A1A]" : "bg-transparent"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-display text-[15px] font-medium text-[#FAFAFA]">
                                {item.title}
                              </span>
                              <span className="text-[11px] font-mono text-[#8B8B95]">
                                {item.section}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[13px] text-[#A1A1AA] truncate">
                              {item.summary}
                            </p>
                          </div>
                          <ArrowRight
                            className={`w-4 h-4 mt-1 shrink-0 transition-opacity ${
                              active
                                ? "text-[#FAFAFA] opacity-100"
                                : "opacity-0"
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="px-4 py-2 border-t border-[#262626] bg-[#0B0B0B] flex items-center justify-between text-[11.5px] font-mono text-[#8B8B95]">
              <span>↑↓ navigate · Enter open</span>
              <span>Esc close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
