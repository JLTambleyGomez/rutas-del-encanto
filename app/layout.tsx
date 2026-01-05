import type { Metadata } from "next";
import { siteUrl, telephone } from "@/lib/seo";
import AOSProvider from "./AOSProvider";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), 
  title: {
    template: '%s | Go Mad Productions',
    default: 'Go Mad Productions', 
  },
  icons: {
    icon: '/favicon.ico', 
  },
};

// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
const mainOrganizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    "name": "Go Mad Productions",
    "alternateName": ["Go Mad Amazonas", "GoMad Productions"],
    "url": siteUrl,
    "logo": `${siteUrl}/logo.png`,
    "image": `${siteUrl}/og-image.jpg`,
    "telephone": telephone,
    "priceRange": "$$$",
    "currenciesAccepted": "USD, COP, BRL, EUR",
    "paymentAccepted": "Cash, Credit Card, Wire Transfer",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Leticia, Amazonas",
      "addressLocality": "Leticia",
      "addressRegion": "Amazonas",
      "postalCode": "910001",
      "addressCountry": "CO"
    },
    // Coordenadas aproximadas de Leticia para SEO Local
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-4.2123",
      "longitude": "-69.9406"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "20:00"
      }
    ],
    "areaServed": [
      { "@type": "Country", "name": "Colombia" },
      { "@type": "Country", "name": "Brazil" },
      { "@type": "Country", "name": "Peru" }
    ],
    "knowsAbout": [
      "Film Production", 
      "Logistics", 
      "Cultural Consulting", 
      "Location Scouting", 
      "Legal Permits",
      "Amazon Rainforest Fixer"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": telephone,
      "contactType": "customer service",
      "areaServed": ["CO", "BR", "PE"],
      "availableLanguage": ["Spanish", "English", "German", "Portuguese"]
    },
    "sameAs": [
      "https://www.instagram.com/gomadproductions",
    ]
  };

  return (
   <>
   <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(mainOrganizationSchema) }}
        />
      <AOSProvider>
        {children}
      </AOSProvider>
    </>
  );
}