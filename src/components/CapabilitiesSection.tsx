"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EASE_OUT } from "./MotionPrimitives";

const REPORT_LINES = [
  "{",
  '  "route": "package.json",',
  '  "method": "test",',
  '  "expected": "exit 0",',
  '  "actual": "NEW FAILURE exit 1",',
  '  "evidence": "baseline exit 0"',
  "}",
] as const;

export function CapabilitiesSection() {
  const protectRef = useRef<HTMLDivElement>(null);
  const detectRef = useRef<HTMLDivElement>(null);
  const understandRef = useRef<HTMLDivElement>(null);

  const protectInView = useInView(protectRef, { once: true, amount: 0.25 });
  const detectInView = useInView(detectRef, { once: true, amount: 0.25 });
  const understandInView = useInView(understandRef, { once: true, amount: 0.2 });

  const [pkgFlagged, setPkgFlagged] = useState(true);
  const [testFailed, setTestFailed] = useState(true);
  const [revealedLines, setRevealedLines] = useState<number>(REPORT_LINES.length);

  useEffect(() => {
    if (!protectInView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPkgFlagged(true);
      return;
    }
    setPkgFlagged(false);
    const t = window.setTimeout(() => setPkgFlagged(true), 650);
    return () => window.clearTimeout(t);
  }, [protectInView]);

  useEffect(() => {
    if (!detectInView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTestFailed(true);
      return;
    }
    setTestFailed(false);
    const t = window.setTimeout(() => setTestFailed(true), 720);
    return () => window.clearTimeout(t);
  }, [detectInView]);

  useEffect(() => {
    if (!understandInView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealedLines(REPORT_LINES.length);
      return;
    }
    setRevealedLines(1);
    let current = 1;
    const id = window.setInterval(() => {
      current += 1;
      setRevealedLines(current);
      if (current >= REPORT_LINES.length) window.clearInterval(id);
    }, 120);
    return () => window.clearInterval(id);
  }, [understandInView]);

  return (
    <div className="border-t border-[#262626] divide-y divide-[#262626]">
      {/* Group 1: Protect */}
      <div
        ref={protectRef}
        className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-14 items-center"
      >
        <div>
          <p className="font-mono text-[12.5px] text-[#9E9EA8] mb-2">01</p>
          <h3 className="font-display text-[30px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#FAFAFA]">
            Protect.
          </h3>
          <ul className="mt-4 space-y-2 text-[15.5px] leading-[1.6] text-[#C4C4CC]">
            <li>Project snapshots and baseline protection</li>
            <li>Incremental SHA-256 file hashing</li>
            <li>
              Continuous filesystem monitoring (
              <code className="font-mono text-[13.5px] text-[#FAFAFA]">
                unbreak watch
              </code>
              )
            </li>
          </ul>
          <Link
            href="/docs/concepts"
            className="mt-5 link-underline text-[14.5px] font-medium text-[#FAFAFA]"
          >
            Baselines &amp; watch mode
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="bg-[#111111] border border-[#262626] rounded-[3px] overflow-hidden font-mono text-[13px] sm:text-[13.5px]">
          <div className="px-4 py-2.5 border-b border-[#262626] bg-[#0B0B0B] flex items-center justify-between text-[12px] text-[#9E9EA8]">
            <span>protected rules · incremental SHA-256</span>
            <span>watch ready</span>
          </div>
          <div className="divide-y divide-[#262626]">
            <motion.div
              animate={{
                backgroundColor: pkgFlagged
                  ? "rgba(248, 113, 113, 0.08)"
                  : "rgba(0, 0, 0, 0)",
              }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className={`px-4 py-3 flex items-center justify-between gap-4 border-l-2 transition-colors ${
                pkgFlagged ? "border-l-[#F87171]" : "border-l-transparent"
              }`}
            >
              <span className="text-[#FAFAFA]">package.json</span>
              <span
                className={`text-[12px] font-medium transition-colors ${
                  pkgFlagged ? "text-[#F87171]" : "text-[#4ADE80]"
                }`}
              >
                {pkgFlagged ? "MODIFIED" : "UNCHANGED"}
              </span>
            </motion.div>
            <div className="px-4 py-3 flex items-center justify-between gap-4 border-l-2 border-l-transparent">
              <span className="text-[#D4D4D8]">src/auth/**</span>
              <span className="text-[#4ADE80] text-[12px]">UNCHANGED</span>
            </div>
            <div className="px-4 py-3 flex items-center justify-between gap-4 border-l-2 border-l-transparent">
              <span className="text-[#D4D4D8]">tsconfig.json</span>
              <span className="text-[#4ADE80] text-[12px]">UNCHANGED</span>
            </div>
          </div>
        </div>
      </div>

      {/* Group 2: Detect */}
      <div
        ref={detectRef}
        className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-14 items-center"
      >
        <div>
          <p className="font-mono text-[12.5px] text-[#9E9EA8] mb-2">02</p>
          <h3 className="font-display text-[30px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#FAFAFA]">
            Detect.
          </h3>
          <ul className="mt-4 space-y-2 text-[15.5px] leading-[1.6] text-[#C4C4CC]">
            <li>Functional browser regression detection</li>
            <li>Visual regression detection across screen sizes</li>
            <li>Individual test regression detection (Vitest JSON)</li>
          </ul>
          <Link
            href="/docs/verification"
            className="mt-5 link-underline text-[14.5px] font-medium text-[#FAFAFA]"
          >
            Verification layers &amp; flags
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="bg-[#111111] border border-[#262626] rounded-[3px] overflow-hidden font-mono text-[13px] sm:text-[13.5px]">
          <div className="px-4 py-2.5 border-b border-[#262626] bg-[#0B0B0B] flex items-center justify-between text-[12px] text-[#9E9EA8]">
            <span>verification matrix</span>
            <span>baseline vs current</span>
          </div>
          <div className="divide-y divide-[#262626]">
            <div className="px-4 py-3 grid grid-cols-[100px_1fr_auto] gap-3 items-center border-l-2 border-l-transparent">
              <span className="text-[#9E9EA8]">script</span>
              <span className="text-[#FAFAFA]">build</span>
              <span className="text-[#4ADE80] text-[12px]">exit 0</span>
            </div>
            <motion.div
              animate={{
                backgroundColor: testFailed
                  ? "rgba(248, 113, 113, 0.08)"
                  : "rgba(0, 0, 0, 0)",
              }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className={`px-4 py-3 grid grid-cols-[100px_1fr_auto] gap-3 items-center border-l-2 transition-colors ${
                testFailed ? "border-l-[#F87171]" : "border-l-transparent"
              }`}
            >
              <span className="text-[#9E9EA8]">vitest</span>
              <span className="text-[#FAFAFA]">auth.spec</span>
              <span
                className={`text-[12px] font-medium transition-colors ${
                  testFailed ? "text-[#F87171]" : "text-[#4ADE80]"
                }`}
              >
                {testFailed ? "NEW exit 1" : "exit 0"}
              </span>
            </motion.div>
            <div className="px-4 py-3 grid grid-cols-[100px_1fr_auto] gap-3 items-center border-l-2 border-l-transparent">
              <span className="text-[#9E9EA8]">--browser</span>
              <span className="text-[#D4D4D8]">GET /api/health</span>
              <span className="text-[#4ADE80] text-[12px]">200 OK</span>
            </div>
            <div className="px-4 py-3 grid grid-cols-[100px_1fr_auto] gap-3 items-center border-l-2 border-l-transparent">
              <span className="text-[#9E9EA8]">--visual</span>
              <span className="text-[#D4D4D8]">desktop / mobile</span>
              <span className="text-[#FBBF24] text-[12px]">REVIEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* Group 3: Understand */}
      <div
        ref={understandRef}
        className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-14 items-center"
      >
        <div>
          <p className="font-mono text-[12.5px] text-[#9E9EA8] mb-2">03</p>
          <h3 className="font-display text-[30px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#FAFAFA]">
            Understand.
          </h3>
          <ul className="mt-4 space-y-2 text-[15.5px] leading-[1.6] text-[#C4C4CC]">
            <li>Deterministic failure grouping</li>
            <li>
              Evidence-based corrective prompts (
              <code className="font-mono text-[13.5px] text-[#FAFAFA]">
                unbreak prompt
              </code>
              )
            </li>
            <li>Terminal, JSON, offline HTML reports &amp; local MCP server</li>
          </ul>
          <Link
            href="/docs/cli"
            className="mt-5 link-underline text-[14.5px] font-medium text-[#FAFAFA]"
          >
            Reports, prompts &amp; CLI
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="bg-[#111111] border border-[#262626] rounded-[3px] overflow-hidden font-mono text-[12.5px] sm:text-[13.5px] leading-[1.7]">
          <div className="px-4 py-2.5 border-b border-[#262626] bg-[#0B0B0B] flex items-center justify-between text-[12px] text-[#9E9EA8]">
            <span>.unbreak/report.json (excerpt)</span>
            <span className="text-[#F87171]">critical</span>
          </div>
          <pre className="p-4 sm:p-5 overflow-x-auto text-[#E4E4E7] min-h-[196px]">
            {REPORT_LINES.slice(0, revealedLines).map((line, i) => (
              <div
                key={i}
                className={
                  line.includes("NEW FAILURE") ? "text-[#F87171]" : "text-[#E4E4E7]"
                }
              >
                {line}
              </div>
            ))}
          </pre>
        </div>
      </div>
    </div>
  );
}
