/**
 * Centralized release configuration for Unbreak.
 * Flip `stage` from "private-beta" -> "public-beta" -> "stable"
 * and `npmPublished` to true only once npm registry publication is confirmed.
 */
export type ReleaseStage = "private-beta" | "public-beta" | "stable";

export const RELEASE = {
  stage: "private-beta" as ReleaseStage,
  stageLabel: "Private Beta",
  version: "v0.5.0-beta.1",
  statusLine: "Private Beta — v0.5.0-beta.1",
  npmPackage: "unbreak-cli@beta",
  npmInstallCommand: "npm install -g unbreak-cli@beta",
  npmPublished: false,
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
