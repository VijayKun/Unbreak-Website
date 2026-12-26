"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EASE_OUT } from "./MotionPrimitives";

const PIPELINE = [
  {
    id: "01",
    label: "Baseline",
    command: "unbreak snapshot --trust",
    detail: "Hash files & record script exits",
    dot: "bg-[#FAFAFA]",
  },
  {
    id: "02",
    label: "AI changes",
    command: "agent edits code",
    detail: "Any editor, CLI or coding agent",
    dot: "bg-[#FBBF24]",
  },
  {
    id: "03",
    label: "Verification",
    command: "unbreak check --trust",
    detail: "Flag regressions & protected edits",
    dot: "bg-[#F87171]",
  },
  {
    id: "04",
    label: "Correction",
    command: "unbreak report",
    detail: "Evidence ready to fix & re-run",
    dot: "bg-[#4ADE80]",
  },
] as const;

export function WorkflowSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div ref={ref} className="mt-8 md:mt-12">
      {/* Mobile-only (<768px): compact vertical timeline */}
      <ol className="md:hidden space-y-0">
        {PIPELINE.map((step, idx) => (
          <motion.li
            key={`mobile-${step.id}`}
            initial={{ opacity: 0.99, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.99, y: 10 }}
            transition={{ duration: 0.36, delay: idx * 0.06, ease: EASE_OUT }}
            className="grid grid-cols-[32px_minmax(0,1fr)] gap-4"
          >
            {/* Left timeline rail: numbered node + vertical connector */}
            <div className="flex flex-col items-center">
              <span className="inline-flex items-center justify-center w-8 h-8 bg-[#080808] border border-[#3F3F46] rounded-[2px] font-mono text-[11px] text-[#FAFAFA] shrink-0 relative">
                {step.id}
                <span
                  className={`absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full ${step.dot}`}
                  aria-hidden="true"
                />
              </span>
              {idx < PIPELINE.length - 1 && (
                <span
                  className="w-[1px] flex-1 min-h-[24px] bg-[#262626] my-1.5"
                  aria-hidden="true"
                />
              )}
            </div>

            {/* Right content column */}
            <div
              className={`min-w-0 ${
                idx < PIPELINE.length - 1 ? "pb-6" : "pb-0"
              }`}
            >
              <h3 className="font-display text-[19px] font-medium tracking-[-0.02em] leading-[1.2] text-[#FAFAFA] pt-1">
                {step.label}
              </h3>
              <p className="mt-1 text-[14.5px] leading-[1.5] text-[#B4B4BC]">
                {step.detail}
              </p>
              <code className="mt-2.5 inline-block max-w-full overflow-x-auto scroll-x-clean font-mono text-[12px] text-[#FAFAFA] bg-[#111111] border border-[#262626] px-2.5 py-1.5 rounded-[2px] whitespace-nowrap">
                <span className="text-[#71717A] select-none mr-1.5">$</span>
                {step.command}
              </code>
            </div>
          </motion.li>
        ))}
      </ol>

      {/* Tablet & Desktop (≥768px): preserved unchanged */}
      <ol className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
        {PIPELINE.map((step, idx) => (
          <motion.li
            key={step.id}
            initial={{ opacity: 0.99, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.99, y: 12 }}
            transition={{ duration: 0.44, delay: idx * 0.08, ease: EASE_OUT }}
            className="flex flex-col min-w-0"
          >
            {/* Node box + step number + clean segment connector ONLY between steps */}
            <div className="flex items-center gap-3 mb-5 min-w-0">
              <span className="relative inline-flex items-center justify-center w-9 h-9 bg-[#080808] border border-[#3F3F46] rounded-[2px] shrink-0">
                <span
                  className={`w-2 h-2 rounded-full ${step.dot}`}
                  aria-hidden="true"
                />
              </span>
              <span className="font-mono text-[12px] text-[#8B8B95] shrink-0">
                {step.id}
              </span>

              {idx < PIPELINE.length - 1 && (
                <>
                  <span
                    className="hidden lg:block flex-1 h-[1px] bg-[#262626] relative overflow-hidden ml-1"
                    aria-hidden="true"
                  >
                    <motion.span
                      className="block w-full h-full bg-[#52525B]"
                      style={{ transformOrigin: "left center" }}
                      initial={{ scaleX: 0 }}
                      animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{
                        duration: 0.52,
                        delay: 0.14 + idx * 0.18,
                        ease: EASE_OUT,
                      }}
                    />
                    <span
                      className="workflow-pulse absolute top-0 left-0 h-full w-1/4 bg-[#FAFAFA]"
                      style={{ animationDelay: `${idx * 0.55}s` }}
                    />
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#52525B] lg:hidden ml-auto shrink-0"
                    aria-hidden="true"
                  />
                </>
              )}
            </div>

            <h3 className="font-display text-[22px] font-medium tracking-[-0.025em] text-[#FAFAFA]">
              {step.label}
            </h3>
            <p className="mt-1.5 text-[15px] text-[#B4B4BC] leading-[1.55]">
              {step.detail}
            </p>
            <code className="mt-4 inline-block self-start max-w-full overflow-x-auto font-mono text-[12.5px] text-[#FAFAFA] bg-[#111111] border border-[#262626] px-3 py-1.5 rounded-[2px] whitespace-nowrap">
              {step.command}
            </code>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
