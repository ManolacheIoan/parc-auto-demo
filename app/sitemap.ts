import type { MetadataRoute } from "next";
import { masini } from "@/content/site";
import { SITE_URL, carUrl } from "@/lib";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const d = new Date("2026-11-27");
  return [
    { url: `${SITE_URL}/`, lastModified: d, priority: 1 },
    ...masini.map((m) => ({ url: `${SITE_URL}${carUrl(m)}`, lastModified: new Date(m.adaugata), priority: 0.8 })),
    { url: `${SITE_URL}/confidentialitate/`, lastModified: d, priority: 0.2 },
    { url: `${SITE_URL}/cookies/`, lastModified: d, priority: 0.2 },
  ];
}
