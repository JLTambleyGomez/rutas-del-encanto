import { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteUrl

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",              // No indexar endpoints de la base de datos
          "/admin",             // Panel de administración
          "/login",             // Página de login
          "/thanks-you",        // Páginas de agradecimiento
        ],
      },
      // Respetar Crawl-Delay para no saturar el servidor
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin", "/login"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}