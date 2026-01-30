import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import PuzzleGallery from "./components/PuzzleGallery";
import ServicesSection from "./components/ServicesSection";
import Founders from "./components/Founders";
import ExtraServices from "./components/ExtraServices";
import ArrivalExperience from "./components/ArrivalExperience";
import { siteUrl, telephone } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Îkü Reserve | Eco-Lodges, Tours & Amazon Logistics in Leticia",
  description: "Experience the Amazon with Îkü Reserve. We manage your full itinerary: Pink Dolphin watching, Triple Frontier, Zip-lining, Kayaking, and seamless jungle logistics.",
  keywords: [
    "Amazon Eco-lodge",
    "Leticia Colombia Cabins",
    "Sustainable Tourism Amazon",
    "Leticia transport logistics",
    "Pink Dolphin watching Leticia",
    "Triple Frontier Amazon tour",
    "Puerto Nariño day trip",
    "Jungle trekking Leticia",
    "Zip-lining Amazon",
    "Monkey Island Leticia",
    "Herping tours Amazonas"
  ],
  openGraph: {
    title: "Îkü Reserve | Sustainable Amazon Lodging & Tailor-Made Tours",
    description: "Bioclimatic cabins and full adventure management in the heart of the jungle.",
    images: ["/cabana.jpg"],
    type: "website",
    url: siteUrl,
  },
  alternates: {
    canonical: siteUrl,
  }
};

async function getData() {
  const [cabins, services] = await Promise.all([
    prisma.cabana.findMany({ where: { active: true } }),
    prisma.service.findMany({ include: { cabanas: true } }),
  ]);
  return {
    cabins: cabins ?? [],
    services: services ?? []
  };
}

export default async function HomePage() {
  const { cabins, services } = await getData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Îkü Reserve",
    "alternateName": "Iku Amazon Reserve",
    "image": [`${siteUrl}/cabana.jpg`],
    "description": "Luxury eco-friendly cabins in Leticia. We manage your full Amazon adventure: tours, activities, and reliable jungle transportation.",
    "url": siteUrl,
    "telephone": telephone,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Kilómetro 18, Sector El Pichuna", // Aquí va la descripción de la ubicación
      "addressLocality": "Leticia",
      "addressRegion": "Amazonas",
      "postalCode": "910001", // Código postal general para Leticia, Amazonas
      "addressCountry": "CO"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "-4.0954",
      "longitude": "-70.0163"
    },
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "Transportation Logistics Management", "value": "true" },
      { "@type": "LocationFeatureSpecification", "name": "Adventure Tour Concierge", "value": "true" },
      { "@type": "LocationFeatureSpecification", "name": "Eco-friendly Bioclimatic Cabins", "value": "true" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Îkü Amazon Experience Catalog",
      "itemListElement": [
        // 1. Servicios de la DB (Cabañas/Planes propios)
        ...services.map((s) => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": s.name,
            "description": s.description ?? "Authentic Amazonian experience."
          },
          "price": s.price,
          "priceCurrency": "COP"
        })),
        // 2. Gestión de Actividades de Aventura (EXTRA_ACTIVITIES)
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Amazon Adventure Management",
            "description": "We coordinate Zip-lining, Kayaking, Jungle Camping, and Monkey Island visits with trusted local providers."
          }
        },
        // 3. Gestión de Tours de Naturaleza y Fronteras
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Wildlife & Cultural Tours",
            "description": "Logistics for Pink Dolphin watching, Bird Watching, Herping, Triple Frontier, and Puerto Nariño tours."
          }
        },
        // 4. Gestión de Transporte
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Leticia - Reserve Logistics",
            "description": "Private transport coordination from Leticia to the Reserve and tour departure points."
          }
        }
      ]
    },
    "containsPlace": cabins.map((c) => ({
      "@type": "Accommodation",
      "name": c.name,
      "description": c.description ?? "Sustainable luxury cabin.",
      "occupancy": {
        "@type": "QuantitativeValue",
        "maxValue": c.capacity
      }
    })),
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do I get to Îkü Reserve from Leticia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We act as your local concierge, coordinating private transport from Leticia to the Reserve with our network of trusted drivers."
        }
      },
      {
        "@type": "Question",
        "name": "Can you organize activities like Zip-lining or Dolphin watching?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We manage all logistics for a wide range of activities including Zip-lining, Kayaking, Pink Dolphin watching, Triple Frontier tours, and Jungle Camping."
        }
      },
      {
        "@type": "Question",
        "name": "Is there a service for Bird Watching or Herping?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we connect our guests with specialized guides for Bird Watching and Herpetology (Reptiles & Amphibians) tours."
        }
      }
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero />
      <About id="about" />
      <PuzzleGallery />
      <ServicesSection services={services} />
      <ExtraServices />
      <ArrivalExperience />
      <Founders />
    </main>
  );
}