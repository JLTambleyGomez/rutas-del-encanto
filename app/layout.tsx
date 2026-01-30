import type { Metadata } from "next";
import { siteUrl, telephone } from "@/lib/seo";
import AOSProvider from "@/app/AOSProvider";
import { Providers } from "@/app/AuthProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { prisma } from "@/lib/prisma";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || 'http://localhost:3000'),
  title: {
    default: "Îkü Amazon Reserve | Luxury Eco-Lodge in Leticia",
    template: "%s | Îkü Amazon Reserve" // Esto hace que si una página se llama "About", el título sea "About | Îkü Amazon Reserve"
  },
  description: "Experience the Amazon jungle in luxury. Ancestral wisdom, sustainable cabins, and unforgettable adventures in Leticia, Colombia.", alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const services = await prisma.service.findMany({
    select: { name: true, slug: true },
  });

  const mainOrganizationSchema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": `${siteUrl}/#organization`,
    "name": "Îkü Reserve",
    "alternateName": "Iku Amazon Reserve",
    "url": siteUrl,
    "logo": `${siteUrl}/logo.png`,
    "image": [`${siteUrl}/cabana.jpg`, `${siteUrl}/dormitorio.jpg`],
    "telephone": telephone, // Asegúrate de que incluya el +57
    "email": "contacto@reservaiku.com", // Cambia por el real
    "priceRange": "$$",
    "currenciesAccepted": "USD, COP",
    "paymentAccepted": "Cash, Credit Card, Bank Transfer",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Kilómetro 18 via Tarapacá", // Ajusta la dirección real si la tienes
      "addressLocality": "Leticia",
      "addressRegion": "Amazonas",
      "postalCode": "910001",
      "addressCountry": "CO"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-4.0954",
      "longitude": "-70.0163"
    },
    "hasMap": "https://maps.app.goo.gl/uhqu7wgQP1sCcGAR9",

    "starRating": {
      "@type": "Rating",
      "ratingValue": "5"
    },
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "Solar Powered", "value": "true" },
      { "@type": "LocationFeatureSpecification", "name": "Eco-friendly Cabins", "value": "true" },
      { "@type": "LocationFeatureSpecification", "name": "Free Water", "value": "true" },
      { "@type": "LocationFeatureSpecification", "name": "Jungle Trails", "value": "true" },
      { "@type": "LocationFeatureSpecification", "name": "Ancestral Experience", "value": "true" }
    ],
    "checkinTime": "14:00:00",
    "checkoutTime": "11:00:00",
    "knowsLanguage": ["Spanish", "English"],
    "sameAs": [
      "https://www.instagram.com/amazonas_iku",
      "https://www.facebook.com/reservaiku"
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(mainOrganizationSchema) }}
        />
        <Navbar dynamicServices={services} />
        <AOSProvider>
          <Providers>
          {children}
          </Providers>
        </AOSProvider>
        <SpeedInsights />
        <Footer id="contact" />
      </body>
    </html>
  );
}