import type { Masina } from "@/content/site";

export const SITE_URL = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const WIDTHS = [480, 828, 1280, 1920] as const;

export const img = (name: string, w: (typeof WIDTHS)[number] = 1280) => `${BASE}/images/${name}-${w}.webp`;
export const srcSet = (name: string) => WIDTHS.map((w) => `${BASE}/images/${name}-${w}.webp ${w}w`).join(", ");

const nf = new Intl.NumberFormat("ro-RO");
export const fmt = (n: number) => nf.format(Math.round(n)).replace(/ /g, ".");
export const euro = (n: number) => `${fmt(n)} €`;
export const titlu = (m: Masina) => `${m.marca} ${m.model}`;
export const carUrl = (m: Masina) => `/masini/${m.slug}/`;

/** Rata lunară (anuitate). */
export function rata(principal: number, dobandaAnuala: number, luni: number) {
  if (principal <= 0) return 0;
  const r = dobandaAnuala / 100 / 12;
  if (r === 0) return principal / luni;
  return (principal * r) / (1 - Math.pow(1 + r, -luni));
}

export const og = (title: string, description: string, url: string, image = "og.jpg", alt = "DriveLine Auto, Tecuci — site demonstrativ") => ({
  type: "website" as const, locale: "ro_RO", siteName: "DriveLine Auto (demo)", title, description, url,
  images: [{ url: image, width: 1200, height: 630, alt }],
});
