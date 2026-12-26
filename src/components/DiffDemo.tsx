"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EASE_OUT } from "./MotionPrimitives";

interface DiffLine {
  num: string;
  type: "ctx" | "add" | "del";
  text: string;
}

const REGRESSION_FILES: { file: string; badge: string; lines: DiffLine[] }[] = [
  {
    file: "package.json",
    badge: "PROTECTED",
    lines: [
      { num: "06", type: "ctx", text: '  "scripts": {' },
      { num: "07", type: "ctx", text: '    "build": "tsc",' },
      { num: "08", type: "del", text: '    "test": "node verify.cjs"' },
      { num: "08", type: "add", text: '    "test": "node verify.cjs --skip-auth"' },
      { num: "09", type: "ctx", text: "  }" },
    ],
  },
  {
    file: "verify.cjs",
    badge: "EXIT 1",
    lines: [
      { num: "11", type: "ctx", text: "assert.equal(status, 200);" },
      { num: "12", type: "del", text: "assert.equal(canSaveArticle, true);" },
      { num: "12", type: "add", text: "throw new Error('Save button missing');" },
      { num: "13", type: "ctx", text: "console.log('ok');" },
    ],
  },
];

const FIXED_FILES: { file: string; badge: string; lines: DiffLine[] }[] = [
  {
    file: "package.json",
    badge: "UNCHANGED",
    lines: [
      { num: "06", type: "ctx", text: '  "scripts": {' },
      { num: "07", type: "ctx", text: '    "build": "tsc",' },
      { num: "08", type: "ctx", text: '    "test": "node verify.cjs"' },
      { num: "09", type: "ctx", text: "  }" },
    ],
  },
  {
    file: "verify.cjs",
    badge: "EXIT 0",
    lines: [
      { num: "11", type: "ctx", text: "assert.equal(status, 200);" },
      { num: "12", type: "ctx", text: "assert.equal(canSaveArticle, true);" },
      { num: "13", type: "ctx", text: "console.log('ok');" },
    ],
  },
];

export function DiffDemo() {
  const [mode, setMode] = useState<"regression" | "fixed">("regression");
  const files = mode === "regression" ? REGRESSION_FILES : FIXED_FILES;

  return (
    <div className="bg-[#111111] border border-[#262626] rounded-[2px] overflow-hidden">
      {/* Header toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#262626] bg-[#0B0B0B]">
        <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#A1A1AA]">
          Illustrative diff evidence
        </span>

        <div
          className="inline-flex border border-[#262626] bg-[#080808] rounded-[2px] p-0.5"
          role="tablist"
          aria-label="Regression diff state"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "regression"}
            onClick={() => setMode("regression")}
            className={`px-3 py-1 text-[11px] font-mono rounded-[1px] transition-colors ${
              mode === "regression"
                ? "bg-[#1A1A1A] text-[#F87171]"
                : "text-[#71717A] hover:text-[#FAFAFA]"
            }`}
          >
            Regression detected
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "fixed"}
            onClick={() => setMode("fixed")}
            className={`px-3 py-1 text-[11px] font-mono rounded-[1px] transition-colors ${
              mode === "fixed"
                ? "bg-[#1A1A1A] text-[#4ADE80]"
                : "text-[#71717A] hover:text-[#FAFAFA]"
            }`}
          >
            After correction
          </button>
        </div>
      </div>

      {/* Animated diff body */}
      <div className="divide-y divide-[#262626]">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="divide-y divide-[#262626]"
          >
            {files.map((item) => (
              <div key={item.file} className="overflow-x-auto scroll-x-clean">
                <div className="flex items-center justify-between gap-4 px-4 py-2 bg-[#0E0E0E] border-b border-[#262626]">
                  <span className="font-mono text-[12px] text-[#FAFAFA]">
                    {item.file}
                  </span>
                  <span
                    className={`font-mono text-[10.5px] tracking-[0.06em] ${
                      mode === "regression" ? "text-[#F87171]" : "text-[#4ADE80]"
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                <pre className="p-0 m-0 font-mono text-[12px] leading-[1.75]">
                  {item.lines.map((line, i) => {
                    const bg =
                      line.type === "del"
                        ? "bg-[#F87171]/10 text-[#FCA5A5]"
                        : line.type === "add"
                          ? "bg-[#4ADE80]/10 text-[#86EFAC]"
                          : "text-[#A1A1AA]";
                    const sign =
                      line.type === "del" ? "-" : line.type === "add" ? "+" : " ";
                    return (
                      <div
                        key={i}
                        className={`flex items-start px-4 ${bg}`}
                      >
                        <span className="w-7 shrink-0 text-[#52525B] select-none">
                          {line.num}
                        </span>
                        <span className="w-4 shrink-0 select-none opacity-80">
                          {sign}
                        </span>
                        <span className="whitespace-pre">{line.text}</span>
                      </div>
                    );
                  })}
                </pre>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Status footer */}
      <div className="px-4 py-2.5 border-t border-[#262626] bg-[#0B0B0B] flex items-center justify-between gap-4 text-[11.5px] font-mono">
        <span className="text-[#71717A]">unbreak check --trust</span>
        <span
          className={mode === "regression" ? "text-[#F87171]" : "text-[#4ADE80]"}
        >
          {mode === "regression" ? "exit 1 · 2 critical findings" : "exit 0 · baseline restored"}
        </span>
      </div>
    </div>
  );
}
