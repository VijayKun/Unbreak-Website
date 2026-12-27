import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/docs",
    "/docs/installation",
    "/docs/concepts",
    "/docs/verification",
    "/docs/cli",
    "/docs/configuration",
    "/docs/integrations",
    "/docs/troubleshooting",
    "/docs/security",
    "/docs/contributing",
    "/changelog",
    "/about",
    "/developer",
    "/faq",
  ];

  return routes.map((route) => ({
    url: `${SITE.baseUrl.replace(/\/$/, "")}${route}`,
    changeFrequency:
      route === "" || route === "/changelog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
