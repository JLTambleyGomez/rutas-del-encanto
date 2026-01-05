// lib/hreflangRoutes.ts
import { siteUrl } from "@/lib/seo";

export const hreflangRoutes = {
  // 🌐 Home
  "inicio": {
    es: "/es",
    en: "/en",
    de: "/de",
  },

  // 📄 Sobre Nosotros
  "sobre-nosotros": {
    es: "/es/sobre-nosotros",
    en: "/en/about",
    de: "/de/uber-uns",
  },

  // 🛠️ SERVICIOS
  "fixer-bilingue": {
    es: "/es/servicios/fixer-bilingue-amazonas",
    en: "/en/services/bilingual-fixer-amazon",
    de: "/de/leistungen/zweisprachiger-fixer-amazonas",
  },
  "permisos-legalidad": {
    es: "/es/servicios/permisos-rodaje-colombia",
    en: "/en/services/filming-permits-colombia",
    de: "/de/leistungen/drehgenehmigungen-kolumbien",
  },
  "locaciones-scouting": {
    es: "/es/servicios/locaciones-scouting-amazonas",
    en: "/en/services/location-scouting-amazon",
    de: "/de/leistungen/motivsuche-amazonas",
  },
  "logistica-transporte": {
    es: "/es/servicios/logistica-transporte-amazonas",
    en: "/en/services/logistics-transport-amazon",
    de: "/de/leistungen/logistik-transport-amazonas",
  },
  "alojamiento-basecamp": {
    es: "/es/servicios/alojamiento-apoyo-locacion",
    en: "/en/services/accommodation-base-camp",
    de: "/de/leistungen/unterkunft-basislager",
  },
  "preproduccion-tecnica": {
    es: "/es/servicios/preproduccion-amazonas",
    en: "/en/services/technical-preproduction-amazon",
    de: "/de/leistungen/technische-vorproduktion-amazonas",
  },
  "casting-cultura": {
    es: "/es/servicios/asesoria-cultural-casting",
    en: "/en/services/cultural-consulting-casting",
    de: "/de/leistungen/kulturberatung-casting",
  },
  
  // ✉️ Contacto
  "contacto": {
    es: "/es/contacto",
    en: "/en/contact",
    de: "/de/kontakt",
  }
} as const;

export type HreflangRouteKey = keyof typeof hreflangRoutes;

export function makeAlternates(key: HreflangRouteKey, currentLang: "es" | "en" | "de") {
  const routes = hreflangRoutes[key];
  const languages: Record<string, string> = {
    es: `${siteUrl}${routes.es}`,
    en: `${siteUrl}${routes.en}`,
    de: `${siteUrl}${routes.de}`,
    "x-default": `${siteUrl}${routes.en}`, 
  };

  // SI es la página de inicio, añade la raíz como referencia válida
  if (key === "inicio") {
    languages["x-default"] = `${siteUrl}`;
  }

  return {
    canonical: `${siteUrl}${routes[currentLang]}`,
    languages: languages,
  };
}