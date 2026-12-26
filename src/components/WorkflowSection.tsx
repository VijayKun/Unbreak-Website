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
    <div ref={ref} className="mt-12">
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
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
