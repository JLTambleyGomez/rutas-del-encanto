import { MetadataRoute } from "next";
import { hreflangRoutes, makeAlternates, HreflangRouteKey } from "@/lib/hreflangRoutes";

const now = new Date();

const pageConfig: Record<HreflangRouteKey, { priority: number; changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"] }> = {
  inicio: { priority: 1, changeFrequency: "weekly" },
  "sobre-nosotros": { priority: 0.7, changeFrequency: "monthly" },
  "fixer-bilingue": { priority: 0.7, changeFrequency: "monthly" },
  "permisos-legalidad": { priority: 0.7, changeFrequency: "monthly" },
  "locaciones-scouting": { priority: 0.7, changeFrequency: "monthly" },
  "logistica-transporte": { priority: 0.7, changeFrequency: "monthly" },
  "alojamiento-basecamp": { priority: 0.7, changeFrequency: "monthly" },
  "preproduccion-tecnica": { priority: 0.7, changeFrequency: "monthly" },
  "casting-cultura": { priority: 0.7, changeFrequency: "monthly" },
  "contacto": { priority: 0.7, changeFrequency: "monthly" },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const urls: MetadataRoute.Sitemap = [];

  (Object.keys(hreflangRoutes) as HreflangRouteKey[]).forEach((key) => {
    ["es", "en", "de"].forEach((lang) => {
      const alternates = makeAlternates(key, lang as "es" | "en" | "de");
      const config = pageConfig[key];

      urls.push({
        url: alternates.canonical,
        lastModified: now,
        priority: config?.priority ?? 0.5,
        changeFrequency: config?.changeFrequency ?? "monthly",
        alternates,
      });
    });
  });

  return urls;
}
