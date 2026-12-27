export interface DocNavItem {
  href: string;
  title: string;
  section: string;
  summary: string;
  keywords: string[];
}

export interface DocNavGroup {
  title: string;
  items: DocNavItem[];
}

export const DOCS_TREE: DocNavGroup[] = [
  {
    title: "Getting started",
    items: [
      {
        href: "/docs",
        title: "Overview",
        section: "Getting started",
        summary: "Introduction to Unbreak, first check workflow, and exit codes.",
        keywords: ["overview", "quick start", "intro", "first check", "exit codes", "readme"],
      },
      {
        href: "/docs/installation",
        title: "Installation",
        section: "Getting started",
        summary: "Step-by-step source installation using Node.js, Git, and pnpm.",
        keywords: ["install", "clone", "pnpm", "npm link", "prerequisites", "chromium", "node"],
      },
    ],
  },
  {
    title: "Core concepts",
    items: [
      {
        href: "/docs/concepts",
        title: "Core concepts",
        section: "Core concepts",
        summary: "Baselines, SHA-256 inventories, protected paths, and script trust.",
        keywords: ["baseline", "snapshot", "sha-256", "protected", "trust", "architecture"],
      },
    ],
  },
  {
    title: "Verification",
    items: [
      {
        href: "/docs/verification",
        title: "Verification layers",
        section: "Verification",
        summary: "Files, package scripts, optional Chromium browser, visual diffs, and interactions.",
        keywords: ["browser", "visual", "playwright", "chromium", "screenshot", "interact", "flows", "validation"],
      },
    ],
  },
  {
    title: "CLI reference",
    items: [
      {
        href: "/docs/cli",
        title: "CLI commands",
        section: "CLI reference",
        summary: "Commands and flags for init, protect, snapshot, diff, check, report, scan, flows, and visual.",
        keywords: ["cli", "init", "protect", "status", "snapshot", "diff", "check", "report", "scan", "flows", "visual"],
      },
    ],
  },
  {
    title: "Configuration",
    items: [
      {
        href: "/docs/configuration",
        title: "Configuration",
        section: "Configuration",
        summary: "Reference for .unbreak/config.json including checks, browser, visual, and interactions.",
        keywords: ["config.json", "timeoutMs", "protected", "routes", "apis", "mask", "views", "threshold"],
      },
    ],
  },
  {
    title: "Integrations",
    items: [
      {
        href: "/docs/integrations",
        title: "Agent integrations",
        section: "Integrations",
        summary: "Planned MCP client directory (Codex, Claude Code, Cursor, Antigravity) and CLI usage today.",
        keywords: ["mcp", "codex", "claude code", "cursor", "antigravity", "agents", "planned"],
      },
    ],
  },
  {
    title: "Troubleshooting",
    items: [
      {
        href: "/docs/troubleshooting",
        title: "Troubleshooting",
        section: "Troubleshooting",
        summary: "Verified fixes for lock files, exit code 2, Chromium setup, masks, and Windows path resolution.",
        keywords: ["error", "lock", "config.lock", "visual.lock", "exit 2", "hydration", "mask", "windows", "git"],
      },
    ],
  },
  {
    title: "Security",
    items: [
      {
        href: "/docs/security",
        title: "Security policy",
        section: "Security",
        summary: "Trust boundaries for scripts, browser checks, screenshots, and read-only interactions.",
        keywords: ["security", "privacy", "trust", "secrets", "gitignore", "allow-origin", "interact"],
      },
    ],
  },
  {
    title: "Contributing",
    items: [
      {
        href: "/docs/contributing",
        title: "Contributing",
        section: "Contributing",
        summary: "Local dev checks, Biome lint, Vitest suites, and reproducible validation fixtures.",
        keywords: ["contributing", "vitest", "lint", "typecheck", "validation", "fixtures"],
      },
      {
        href: "/faq",
        title: "FAQ",
        section: "Resources",
        summary: "Detailed technical questions covering regression detection, privacy, MCP, and beta access.",
        keywords: ["faq", "questions", "git", "pricing", "privacy", "npm", "beta", "requirements"],
      },
    ],
  },
];

export const DOCS_FLAT: DocNavItem[] = DOCS_TREE.flatMap((group) => group.items);

export const EXTRA_SEARCH_ITEMS: DocNavItem[] = [
  {
    href: "/changelog",
    title: "Changelog",
    section: "Project",
    summary: "Release timeline synchronized with CHANGELOG.md (latest: 0.3.0 alpha, unreleased).",
    keywords: ["changelog", "releases", "0.3.0", "0.2.0", "0.1.0", "history"],
  },
  {
    href: "/about",
    title: "About Unbreak",
    section: "Project",
    summary: "Why Unbreak exists, local-first architecture, principles, and creator VijayKun.",
    keywords: ["about", "creator", "vijaykun", "mit", "open source", "philosophy"],
  },
  {
    href: "/developer",
    title: "Developer",
    section: "Project",
    summary: "Vijay Singh Kushwah — Developer, Indie Hacker, and Creator of Unbreak.",
    keywords: ["developer", "creator", "vijay", "kushwah", "vijaykun", "linkedin", "github", "philosophy"],
  },
];

export const ALL_SEARCH_ITEMS: DocNavItem[] = [...DOCS_FLAT, ...EXTRA_SEARCH_ITEMS];

export function getPrevNext(pathname: string): {
  prev: DocNavItem | null;
  next: DocNavItem | null;
} {
  const index = DOCS_FLAT.findIndex((item) => item.href === pathname);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? DOCS_FLAT[index - 1] : null,
    next: index < DOCS_FLAT.length - 1 ? DOCS_FLAT[index + 1] : null,
  };
}

export function getDocItem(pathname: string): DocNavItem | null {
  return ALL_SEARCH_ITEMS.find((item) => item.href === pathname) ?? null;
}
