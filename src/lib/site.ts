import { RELEASE } from "./release";

/**
 * Toggle the subtle seasonal winter snowfall and snow accumulation effect.
 * When false, the site renders cleanly without snowfall or snow caps.
 */
export const WINTER_THEME_ENABLED = true;

export const SITE = {
  name: "Unbreak",
  tagline: "Build more. Break less.",
  positioning: "Open-source regression protection for AI-assisted software development.",
  description:
    "Open-source regression protection for AI-assisted software development. Detect broken functionality, visual changes and failing tests before they become bigger problems.",
  githubUrl: "https://github.com/VijayKun/Unbreak",
  githubIssuesUrl: "https://github.com/VijayKun/Unbreak/issues",
  githubReleaseUrl: RELEASE.githubReleaseUrl,
  npmUrl: RELEASE.npmUrl,
  githubActionsUrl: "https://github.com/VijayKun/Unbreak/actions",
  githubLicenseUrl: "https://github.com/VijayKun/Unbreak/blob/main/LICENSE",
  githubSecurityUrl: "https://github.com/VijayKun/Unbreak/blob/main/SECURITY.md",
  cloneCommand: `git clone https://github.com/VijayKun/Unbreak.git
cd Unbreak
pnpm install --frozen-lockfile
pnpm run build
npm link`,
  version: RELEASE.version,
  statusLine: RELEASE.statusLine,
  license: "MIT",
  // Set NEXT_PUBLIC_SITE_URL once the production domain is confirmed.
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://unbreakcli.pages.dev",
} as const;

export const NAV_LINKS = [
  { href: "/docs", label: "Docs" },
  { href: "/docs/integrations", label: "Integrations" },
  { href: "/changelog", label: "Changelog" },
] as const;

export const DOCS_SIDEBAR = [
  {
    title: "Getting started",
    items: [
      { href: "/docs", label: "Overview" },
      { href: "/docs/installation", label: "Installation" },
      { href: "/docs/integrations", label: "Integrations (Planned)" },
    ],
  },
  {
    title: "Project",
    items: [
      { href: "/changelog", label: "Changelog" },
      { href: "/about", label: "About" },
    ],
  },
] as const;
