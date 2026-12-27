"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import { TerminalSnowCap } from "./SnowCap";

type LineKind =
  | "cmd"
  | "comment"
  | "dim"
  | "pass"
  | "fail"
  | "warn"
  | "prompt"
  | "spacer";

interface DemoLine {
  phase: 1 | 2 | 3 | 4 | 5 | 6;
  kind: LineKind;
  text: string;
}

const PHASES = [
  { id: 1, label: "Baseline", status: "CAPTURING", dot: "bg-[#FAFAFA]" },
  { id: 2, label: "AI Edit", status: "MODIFIED", dot: "bg-[#FBBF24]" },
  { id: 3, label: "Detect", status: "EXIT 1", dot: "bg-[#F87171]" },
  { id: 4, label: "Prompt", status: "EVIDENCE", dot: "bg-[#E4E4E7]" },
  { id: 5, label: "Repair", status: "FIXING", dot: "bg-[#FBBF24]" },
  { id: 6, label: "Verified", status: "EXIT 0", dot: "bg-[#4ADE80]" },
] as const;

const DEMO_LINES: DemoLine[] = [
  { phase: 1, kind: "comment", text: "# 1. Capture a baseline before editing" },
  { phase: 1, kind: "cmd", text: "unbreak snapshot --trust" },
  { phase: 1, kind: "dim", text: "hashed SHA-256 · protected: package.json" },
  { phase: 1, kind: "pass", text: "test exit 0 · baseline saved" },
  { phase: 1, kind: "spacer", text: "" },

  { phase: 2, kind: "comment", text: "# 2. AI agent introduces a regression" },
  { phase: 2, kind: "dim", text: "modified  verify.cjs" },
  { phase: 2, kind: "warn", text: "modified  package.json (protected)" },
  { phase: 2, kind: "spacer", text: "" },

  { phase: 3, kind: "comment", text: "# 3. Unbreak detects the regression" },
  { phase: 3, kind: "cmd", text: "unbreak check --trust" },
  { phase: 3, kind: "fail", text: 'PROTECTED modified "package.json"' },
  { phase: 3, kind: "dim", text: '  modified "verify.cjs"' },
  { phase: 3, kind: "fail", text: "test failed 1 · NEW FAILURE" },
  { phase: 3, kind: "fail", text: "Regression detected (exit 1)" },
  { phase: 3, kind: "spacer", text: "" },

  { phase: 4, kind: "comment", text: "# 4. Generate an evidence-based corrective prompt" },
  { phase: 4, kind: "cmd", text: "unbreak prompt" },
  { phase: 4, kind: "prompt", text: "Restore protected file package.json to baseline state." },
  { phase: 4, kind: "prompt", text: "Fix new test failure in verify.cjs (baseline exit 0 -> exit 1)." },
  { phase: 4, kind: "spacer", text: "" },

  { phase: 5, kind: "comment", text: "# 5. Regression is repaired" },
  { phase: 5, kind: "dim", text: "restored  package.json" },
  { phase: 5, kind: "dim", text: "fixed     verify.cjs" },
  { phase: 5, kind: "spacer", text: "" },

  { phase: 6, kind: "comment", text: "# 6. Verification passes" },
  { phase: 6, kind: "cmd", text: "unbreak check --trust" },
  { phase: 6, kind: "pass", text: "protected files unchanged · test exit 0" },
  { phase: 6, kind: "pass", text: "No new verified failures (exit 0)" },
];

export function TerminalDemo() {
  const [lineIndex, setLineIndex] = useState<number>(DEMO_LINES.length);
  const [typedChars, setTypedChars] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const reducedMotionRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    if (!mq.matches) {
      setLineIndex(4);
      setTypedChars(0);
      setIsPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying || !scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lineIndex, typedChars, isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    if (lineIndex >= DEMO_LINES.length) {
      setIsPlaying(false);
      return;
    }

    const active = DEMO_LINES[lineIndex];
    if (active.kind === "cmd" && typedChars < active.text.length) {
      const timer = window.setTimeout(() => {
        setTypedChars((c) => c + 1);
      }, 24);
      return () => window.clearTimeout(timer);
    }

    const delay =
      active.kind === "cmd"
        ? 230
        : active.kind === "comment"
          ? 190
          : active.kind === "spacer"
            ? 120
            : active.kind === "fail"
              ? 170
              : 140;

    const timer = window.setTimeout(() => {
      setLineIndex((idx) => idx + 1);
      setTypedChars(0);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isPlaying, lineIndex, typedChars]);

  const activePhaseObj = useMemo(() => {
    const id =
      lineIndex >= DEMO_LINES.length
        ? 6
        : DEMO_LINES[Math.min(lineIndex, DEMO_LINES.length - 1)].phase;
    return PHASES.find((p) => p.id === id) ?? PHASES[5];
  }, [lineIndex]);

  function handleReplay() {
    if (reducedMotionRef.current) {
      setLineIndex(DEMO_LINES.length);
      setTypedChars(0);
      setIsPlaying(false);
      return;
    }
    setLineIndex(0);
    setTypedChars(0);
    setIsPlaying(true);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }

  function handleToggle() {
    if (lineIndex >= DEMO_LINES.length) {
      handleReplay();
      return;
    }
    setIsPlaying((p) => !p);
  }

  function jumpToPhase(phaseId: number) {
    const endIdx = DEMO_LINES.reduce(
      (last, item, idx) => (item.phase <= phaseId ? idx + 1 : last),
      0
    );
    setIsPlaying(false);
    setLineIndex(endIdx);
    setTypedChars(0);
  }

  function renderLine(line: DemoLine, idx: number, isTypingCmd: boolean) {
    if (line.kind === "spacer") {
      return <div key={idx} className="h-2" aria-hidden="true" />;
    }

    if (line.kind === "cmd") {
      const text = isTypingCmd ? line.text.slice(0, typedChars) : line.text;
      return (
        <div key={idx} className="flex items-start gap-2.5 text-[#FAFAFA] font-medium">
          <span className="text-[#8B8B95] select-none shrink-0">$</span>
          <span className="break-words">
            {text}
            {isTypingCmd && (
              <span
                className="terminal-cursor inline-block w-[7px] h-[15px] bg-[#FAFAFA] align-middle ml-0.5"
                aria-hidden="true"
              />
            )}
          </span>
        </div>
      );
    }

    const colorClass =
      line.kind === "comment"
        ? "text-[#8B8B95]"
        : line.kind === "dim"
          ? "text-[#B4B4BC]"
          : line.kind === "pass"
            ? "text-[#4ADE80]"
            : line.kind === "fail"
              ? "text-[#F87171]"
              : line.kind === "warn"
                ? "text-[#FBBF24]"
                : line.kind === "prompt"
                  ? "text-[#FAFAFA] border-l-2 border-[#3F3F46] pl-3 my-0.5"
                  : "text-[#FAFAFA]";

    return (
      <div key={idx} className={`${colorClass} break-words`}>
        {line.text}
      </div>
    );
  }

  const completedLines = DEMO_LINES.slice(0, lineIndex);
  const currentLine =
    isPlaying && lineIndex < DEMO_LINES.length ? DEMO_LINES[lineIndex] : null;
  const isTypingCurrentCmd = currentLine?.kind === "cmd";

  return (
    <div className="w-full min-w-0">
      <div className="relative">
        <TerminalSnowCap />
        <div className="bg-[#111111] border border-[#262626] rounded-[3px] overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-4 h-12 border-b border-[#262626] bg-[#0B0B0B]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-[12.5px] font-mono font-medium text-[#FAFAFA] truncate">
                unbreak
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono tracking-[0.06em] border border-[#262626] bg-[#141414] text-[#D4D4D8] rounded-[2px] shrink-0"
                aria-live="polite"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${activePhaseObj.dot}`}
                  aria-hidden="true"
                />
                {activePhaseObj.status}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleToggle}
                aria-label={
                  isPlaying
                    ? "Pause terminal demonstration"
                    : lineIndex >= DEMO_LINES.length
                      ? "Play terminal demonstration"
                      : "Resume terminal demonstration"
                }
                className="btn-press inline-flex items-center gap-1.5 h-8 px-3 text-[12px] font-mono text-[#D4D4D8] hover:text-[#FAFAFA] border border-[#262626] hover:border-[#3F3F46] bg-[#080808] rounded-[2px]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay terminal demonstration"
                className="btn-press inline-flex items-center gap-1.5 h-8 px-3 text-[12px] font-mono text-[#D4D4D8] hover:text-[#FAFAFA] border border-[#262626] hover:border-[#3F3F46] bg-[#080808] rounded-[2px]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Replay</span>
              </button>
            </div>
          </div>

          {/* 6-step interactive tab bar — horizontally scrollable on narrow phones */}
          <div
            className="flex sm:grid sm:grid-cols-6 overflow-x-auto scroll-x-clean border-b border-[#262626] bg-[#0D0D0D]"
            role="tablist"
            aria-label="Terminal demonstration steps"
          >
            {PHASES.map((phase) => {
              const isCurrent = activePhaseObj.id === phase.id;
              const isDone =
                activePhaseObj.id > phase.id || lineIndex >= DEMO_LINES.length;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => jumpToPhase(phase.id)}
                  className={`relative py-3 sm:py-2.5 px-3 sm:px-1 min-w-[70px] sm:min-w-0 shrink-0 sm:shrink text-[11px] sm:text-[11.5px] font-mono transition-colors text-center whitespace-nowrap ${
                    isCurrent
                      ? "text-[#FAFAFA] bg-[#161616] font-medium"
                      : isDone
                        ? "text-[#B4B4BC] hover:text-[#FAFAFA]"
                        : "text-[#71717A] hover:text-[#B4B4BC]"
                  }`}
                >
                  {phase.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] transition-colors ${
                      isCurrent
                        ? phase.id === 3
                          ? "bg-[#F87171]"
                          : phase.id === 6
                            ? "bg-[#4ADE80]"
                            : "bg-[#FAFAFA]"
                        : "bg-transparent"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div
            ref={scrollRef}
            className="p-4 sm:p-5 font-mono text-[13px] sm:text-[13.5px] leading-[1.68] h-[400px] sm:h-[426px] overflow-y-auto overflow-x-auto scroll-x-clean"
            role="region"
            aria-label="Illustrative Unbreak CLI terminal session"
            aria-live="off"
          >
            <div className="space-y-0.5 min-w-0">
              {completedLines.map((line, i) => renderLine(line, i, false))}
              {isTypingCurrentCmd && currentLine
                ? renderLine(currentLine, lineIndex, true)
                : null}
              {!isPlaying && lineIndex >= DEMO_LINES.length && (
                <div className="flex items-center gap-2.5 pt-2 text-[#FAFAFA]">
                  <span className="text-[#8B8B95] select-none">$</span>
                  <span
                    className="terminal-cursor inline-block w-[7px] h-[15px] bg-[#FAFAFA]"
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[12.5px] font-mono text-[#8B8B95]">
        Illustrative demonstration based on{" "}
        <a
          href="https://github.com/VijayKun/Unbreak#example-from-a-local-verification"
          target="_blank"
          rel="noreferrer"
          className="text-[#D4D4D8] link-underline hover:text-[#FAFAFA]"
        >
          README.md
        </a>
        . Timestamps, baseline IDs and prompt wording are representative.
      </p>
    </div>
  );
}
