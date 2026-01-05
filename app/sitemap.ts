import { MetadataRoute } from "next";
import { hreflangRoutes, HreflangRouteKey } from "@/lib/hreflangRoutes";
import { siteUrl } from "@/lib/seo";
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
  const languages = ['en', 'es', 'de'] as const;
  
  // .flatMap crea un array plano con las versiones de cada idioma
  return (Object.keys(hreflangRoutes) as HreflangRouteKey[]).flatMap((key) => {
    const config = pageConfig[key];
    const routes = hreflangRoutes[key];
    const rootEntry = {
  url: siteUrl, // La raíz pura
  lastModified: now,
  priority: 1,
  changeFrequency: "weekly" as const,
  alternates: {
    languages: {
      es: `${siteUrl}/es`,
      en: `${siteUrl}/en`,
      de: `${siteUrl}/de`,
      "x-default": siteUrl,
    },
  },
};


    const resto= languages.map((lang) => ({
      // Cada idioma aparece como una URL principal aquí
      url: `${siteUrl}${routes[lang]}`, 
      lastModified: now,
      priority: config?.priority ?? 0.5,
      changeFrequency: config?.changeFrequency ?? "monthly",
      alternates: {
        languages: {
          es: `${siteUrl}${routes.es}`,
          en: `${siteUrl}${routes.en}`,
          de: `${siteUrl}${routes.de}`,
          "x-default": key === "inicio" ? siteUrl : `${siteUrl}${routes.en}`,
        },
      },
    }));
      return [rootEntry, ...resto];

  });

}