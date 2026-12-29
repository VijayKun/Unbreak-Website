import { RELEASE } from "./release";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

const installAnswer = RELEASE.npmPublished
  ? `Unbreak ${RELEASE.version} is published on npm (experimental Public Beta). Recommended project-local install: ${RELEASE.npmLocalInstallCommand}, then run commands with ${RELEASE.npxCommand}. For global installation: ${RELEASE.npmInstallCommand}. You can also build from source on GitHub.`
  : `Unbreak is currently in ${RELEASE.statusLine} and has not been published to npm yet. Install from source by cloning https://github.com/VijayKun/Unbreak.`;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-unbreak",
    featuredOnHome: true,
    question: "What is Unbreak?",
    answer:
      "Unbreak is an open-source, local-first regression verification tool for AI-assisted software development. It captures a baseline before changes, then checks files, protected paths, script outcomes, individual Vitest cases, browser assertions and optional screenshots after changes to surface regressions with verifiable evidence.",
  },
  {
    id: "how-regression-detection-works",
    featuredOnHome: true,
    question: "How does regression detection work?",
    answer:
      "You run unbreak snapshot before editing to record SHA-256 working-byte file hashes and optional script, browser and visual baselines inside .unbreak/. After edits, unbreak check compares the current state against that baseline and flags newly failing checks separately from pre-existing failures.",
  },
  {
    id: "protected-files-prevention",
    featuredOnHome: true,
    question: "Does Unbreak prevent AI agents from editing protected files?",
    answer:
      "No. Unbreak detects and reports modifications to protected files and glob patterns using SHA-256 hashing, returning exit code 1 for critical violations. It does not lock files, block edits or automatically revert changes.",
  },
  {
    id: "ai-compatibility",
    featuredOnHome: true,
    question: "Which AI coding agents work with Unbreak?",
    answer:
      "Unbreak works via the CLI with any editor or coding agent. For the local MCP server in v0.5.0-beta.3, controlled integration tests have passed for Codex and Google Antigravity. Setup instructions are documented for Claude Code and Cursor, which remain untested.",
  },
  {
    id: "different-from-git",
    question: "How is Unbreak different from Git?",
    answer:
      "Git tracks file history and diffs, but it cannot tell you whether your build, tests, browser routes or rendered UI regressed compared to a known-good state. Unbreak layers baseline verification, protected-file alerts, script/test outcome comparison, optional Chromium checks and evidence-based prompts on top of Git.",
  },
  {
    id: "automatic-repair",
    question: "Does Unbreak automatically fix broken code?",
    answer:
      "No. Unbreak detects regressions and generates local evidence and corrective prompts via unbreak prompt. It does not automatically edit source code, apply patches or guarantee bug-free software.",
  },
  {
    id: "pricing",
    featuredOnHome: true,
    question: "Is Unbreak free and open source?",
    answer:
      "Yes. Unbreak is free, open source and released under the MIT License. It does not require a cloud account, subscription, hosted dashboard or AI provider API key.",
  },
  {
    id: "privacy-and-data",
    question: "Does Unbreak send my code or reports to any server?",
    answer:
      "No. Unbreak core runs locally on your machine with no telemetry and no upload feature. Baselines, hashes, JSON reports, screenshots and offline HTML reports stay inside your project's private .unbreak/ directory. Project scripts and visited apps you run may still access the network independently.",
  },
  {
    id: "security-model",
    question: "Is it safe to run Unbreak on untrusted repositories?",
    answer:
      "Never pass --trust on untrusted repositories. Trusted package scripts execute with your user permissions and environment. Browser checks block non-GET/HEAD requests, redirects and WebSockets as safeguards, not an OS sandbox, and interactions require both reviewed configuration and --interact.",
  },
  {
    id: "browser-testing",
    question: "Are Chromium and visual screenshot checks required?",
    answer:
      "No. Core file hashing, protected-path monitoring and package-script comparisons run without a browser. Browser and visual checks are optional and require running unbreak browser install once to download the pinned Chromium headless shell.",
  },
  {
    id: "system-requirements",
    question: "What are the system requirements?",
    answer:
      "Unbreak requires Node.js 22, 24 or 26, Git, and pnpm for source installation. The CI verification matrix covers Windows, Ubuntu and macOS (9/9 configurations passed).",
  },
  {
    id: "installation-and-npm",
    featuredOnHome: true,
    question: "How do I install Unbreak?",
    answer: installAnswer,
  },
  {
    id: "public-beta-feedback",
    question: "What does experimental Public Beta status mean?",
    answer:
      "Unbreak v0.5.0-beta.3 is publicly installable from npm and GitHub Releases, but it remains experimental. Independent developer acceptance remains outstanding while real-world feedback is gathered. Report bugs, false positives, missed regressions or MCP issues at https://github.com/VijayKun/Unbreak/issues.",
  },
];

export const HOME_FAQS: FaqItem[] = FAQ_ITEMS.filter(
  (item) => item.featuredOnHome
);

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
