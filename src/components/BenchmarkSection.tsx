"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Check } from "lucide-react";
import { EASE_OUT } from "./MotionPrimitives";
import { RELEASE } from "@/lib/release";

const PRINCIPLES = [
  "Local execution on your machine",
  "No required cloud account",
  "No required AI API key",
  "No required hosted dashboard",
  "No core telemetry",
  "MIT licensed",
] as const;

function useCountUp(target: number, inView: boolean, duration = 850) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!inView) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setValue(target);
      return;
    }

    let frame = 0;
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
      else setValue(target);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, inView, duration]);

  return value;
}

export function BenchmarkSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const latency = useCountUp(898, inView, 820);
  const reduction = useCountUp(89.3, inView, 880);

  return (
    <div ref={ref}>
      {/* Main visual headline: 898 ms */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-10 lg:gap-16 items-end">
        <div>
          <p className="type-eyebrow mb-4">Verification &amp; benchmark results</p>
          <div className="type-metric-hero text-[#FAFAFA] tabular-nums">
            {Math.round(latency)}{" "}
            <span className="text-[#8B8B95] font-medium">ms</span>
          </div>
          <p className="mt-4 text-[17px] sm:text-[18px] text-[#C4C4CC] leading-[1.55] max-w-[40ch]">
            Median edit-to-report watch latency across{" "}
            <span className="text-[#FAFAFA] font-mono">
              {RELEASE.stats.watchBenchmarkFiles}
            </span>{" "}
            files — an{" "}
            <span className="text-[#4ADE80] font-mono tabular-nums">
              {reduction.toFixed(1)}%
            </span>{" "}
            improvement vs the earlier Phase 5 implementation.
          </p>
        </div>

        {/* Proportioned animated comparison bars */}
        <div className="bg-[#111111] border border-[#262626] rounded-[3px] p-5 sm:p-8">
          <p className="font-mono text-[12px] text-[#C4C4CC] mb-6">
            5,000-file watch benchmark — lower is faster
          </p>

          <div className="space-y-6">
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2 font-mono text-[13px]">
                <span className="text-[#B4B4BC]">Before (Phase 5)</span>
                <span className="text-[#B4B4BC] tabular-nums">
                  {RELEASE.stats.watchBeforeSeconds}
                </span>
              </div>
              <div className="h-9 w-full bg-[#080808] border border-[#262626] rounded-[2px] overflow-hidden">
                <motion.div
                  className="h-full bg-[#3F3F46]"
                  style={{ transformOrigin: "left center" }}
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: EASE_OUT }}
                  role="img"
                  aria-label="Earlier Phase 5 implementation: 8.42 seconds"
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2 font-mono text-[13px]">
                <span className="text-[#FAFAFA] font-medium">
                  After (Phase 5.5)
                </span>
                <span className="text-[#FAFAFA] font-medium tabular-nums">
                  {RELEASE.stats.watchAfterSeconds}
                </span>
              </div>
              <div className="h-9 w-full bg-[#080808] border border-[#262626] rounded-[2px] overflow-hidden">
                <motion.div
                  className="h-full bg-[#FAFAFA]"
                  style={{ width: "10.67%", transformOrigin: "left center" }}
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.68, delay: 0.22, ease: EASE_OUT }}
                  role="img"
                  aria-label="Phase 5.5 implementation: 0.898 seconds"
                />
              </div>
            </div>
          </div>

          <p className="mt-6 pt-5 border-t border-[#262626] font-mono text-[12px] leading-[1.55] text-[#9E9EA8]">
            Measured on Windows with Node 24.20.0 using disposable Git
            repositories (1 KiB files, no scripts or browser). Does not imply
            universal detection accuracy or represent full browser/test suites.
          </p>
        </div>
      </div>

      {/* Verified test & CI counts */}
      <dl className="mt-10 pt-8 border-t border-[#262626] grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <dt className="font-mono text-[12px] text-[#9E9EA8]">
            Automated tests passed
          </dt>
          <dd className="mt-1 font-display text-[32px] font-semibold tracking-[-0.03em] text-[#FAFAFA] tabular-nums">
            {RELEASE.stats.automatedTests}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[12px] text-[#9E9EA8]">
            Controlled validation scenarios matched
          </dt>
          <dd className="mt-1 font-display text-[32px] font-semibold tracking-[-0.03em] text-[#FAFAFA] tabular-nums">
            {RELEASE.stats.validationScenarios}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[12px] text-[#9E9EA8]">
            Cross-platform CI configurations passed
          </dt>
          <dd className="mt-1 font-display text-[32px] font-semibold tracking-[-0.03em] text-[#4ADE80] tabular-nums">
            {RELEASE.stats.ciMatrix}
          </dd>
        </div>
      </dl>

      {/* Local-first Principles Strip */}
      <ul className="mt-10 pt-8 border-t border-[#262626] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
        {PRINCIPLES.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2.5 text-[15px] text-[#E4E4E7]"
          >
            <Check
              className="w-4 h-4 text-[#A1A1AA] shrink-0"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
