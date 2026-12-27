/**
 * Centralized release configuration for Unbreak.
 * Official Public Beta v0.5.0-beta.2 published on npm and GitHub.
 */
export type ReleaseStage = "private-beta" | "public-beta" | "stable";

export const RELEASE = {
  stage: "public-beta" as ReleaseStage,
  stageLabel: "Public Beta",
  version: "v0.5.0-beta.2",
  statusLine: "Public Beta — v0.5.0-beta.2",
  npmPackage: "unbreak-cli@beta",
  npmUrl: "https://www.npmjs.com/package/unbreak-cli/v/0.5.0-beta.2",
  githubReleaseUrl:
    "https://github.com/VijayKun/Unbreak/releases/tag/v0.5.0-beta.2",
  npmLocalInstallCommand:
    "npm install --ignore-scripts --save-dev unbreak-cli@beta",
  npmInstallCommand: "npm install -g unbreak-cli@beta",
  npxCommand: "npx --no-install unbreak",
  npmPublished: true,
  stats: {
    automatedTests: "60",
    validationScenarios: "36",
    ciMatrix: "9/9",
    watchLatencyReduction: "89.3%",
    watchMedianLatencyMs: "898 ms",
    watchBenchmarkFiles: "5,000",
    watchBeforeSeconds: "8.42 s",
    watchAfterSeconds: "0.898 s",
  },
} as const;
