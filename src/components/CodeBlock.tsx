import type { ReactNode } from "react";
import { CopyButton } from "./CopyButton";

interface CodeBlockProps {
  code: string;
  label?: string;
  language?: "sh" | "json" | "text";
  className?: string;
}

function highlightJsonLine(line: string, key: number): ReactNode {
  // Highlight keys, strings, booleans/null, and numbers with subtle monochrome contrast
  const tokenRegex =
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const [full, str, colon, boolNull, num] = match;
    if (str && colon) {
      parts.push(
        <span key={idx++} className="text-[#FAFAFA]">
          {str}
        </span>
      );
      parts.push(colon);
    } else if (str) {
      parts.push(
        <span key={idx++} className="text-[#C4C4CC]">
          {str}
        </span>
      );
    } else if (boolNull) {
      parts.push(
        <span key={idx++} className="text-[#FAFAFA] font-medium">
          {boolNull}
        </span>
      );
    } else if (num) {
      parts.push(
        <span key={idx++} className="text-[#E4E4E7]">
          {num}
        </span>
      );
    } else {
      parts.push(full);
    }
    lastIndex = match.index + full.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return (
    <div key={key} className="whitespace-pre">
      {parts.length ? parts : " "}
    </div>
  );
}

function highlightShellLine(line: string, key: number): ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("#")) {
    return (
      <div key={key} className="whitespace-pre text-[#8B8B95]">
        {line}
      </div>
    );
  }

  const tokens = line.split(/(\s+)/);
  return (
    <div key={key} className="whitespace-pre">
      {tokens.map((tok, i) => {
        if (i === 0 && tok.length > 0 && !/^\s+$/.test(tok)) {
          return (
            <span key={i} className="text-[#FAFAFA] font-medium">
              {tok}
            </span>
          );
        }
        if (tok.startsWith("--") || (tok.startsWith("-") && tok.length === 2)) {
          return (
            <span key={i} className="text-[#E4E4E7]">
              {tok}
            </span>
          );
        }
        if (tok.startsWith('"') && tok.endsWith('"')) {
          return (
            <span key={i} className="text-[#C4C4CC]">
              {tok}
            </span>
          );
        }
        return (
          <span key={i} className="text-[#D4D4D8]">
            {tok}
          </span>
        );
      })}
    </div>
  );
}

function detectLanguage(
  code: string,
  language?: "sh" | "json" | "text"
): "sh" | "json" | "text" {
  if (language) return language;
  const trimmed = code.trim();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) return "json";
  if (
    trimmed.startsWith("PROTECTED") ||
    trimmed.includes("critical verified")
  ) {
    return "text";
  }
  return "sh";
}

export function CodeBlock({
  code,
  label,
  language,
  className = "",
}: CodeBlockProps) {
  const lang = detectLanguage(code, language);
  const lines = code.split("\n");

  return (
    <div
      className={`bg-[#111111] border border-[#262626] rounded-[3px] overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#262626] bg-[#0B0B0B]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-[12px] font-mono text-[#C4C4CC] truncate">
            {label || (lang === "json" ? "json" : lang === "text" ? "output" : "shell")}
          </span>
          {label && (
            <span className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#71717A] shrink-0">
              {lang}
            </span>
          )}
        </div>
        <CopyButton text={code} className="h-7 px-2.5 text-[11.5px]" />
      </div>
      <pre className="p-4 sm:p-5 overflow-x-auto text-[13.5px] sm:text-[14px] leading-[1.7] font-mono text-[#FAFAFA] scroll-x-clean">
        <code>
          {lang === "json"
            ? lines.map((l, i) => highlightJsonLine(l, i))
            : lang === "sh"
              ? lines.map((l, i) => highlightShellLine(l, i))
              : lines.map((l, i) => (
                  <div
                    key={i}
                    className={`whitespace-pre ${
                      l.startsWith("PROTECTED") ||
                      l.startsWith("critical") ||
                      l.startsWith("Regression") ||
                      l.includes("failed")
                        ? "text-[#F87171]"
                        : "text-[#D4D4D8]"
                    }`}
                  >
                    {l || " "}
                  </div>
                ))}
        </code>
      </pre>
    </div>
  );
}
