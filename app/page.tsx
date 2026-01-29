import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import PuzzleGallery from "./components/PuzzleGallery";
import ServicesSection from "./components/ServicesSection";
import Founders from "./components/Founders";
import { siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Îkü Reserve | Eco-Lodges & Ancestral Experience in the Amazon",
  description: "Stay in eco-friendly cabins in the Colombian Amazon. Discover artisanal fishing, jungle treks, and deep connection with the Tikuna community in Leticia.",
  keywords: [
    "Amazon Eco-lodge", 
    "Leticia Colombia Cabins", 
    "Sustainable Tourism Amazon", 
    "Jungle Trekking Leticia", 
    "Ancestral Wisdom", 
    "Tikuna Community Experience"
  ],
  openGraph: {
    title: "Îkü Reserve | Sustainable Amazon Lodging",
    description: "Experience the heart of the jungle in our bioclimatic cabins.",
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
    "image": [`${siteUrl}/cabana.jpg`],
    "description": "Eco-friendly cabins in Leticia, Colombia. Connection with jungle and ancestral wisdom.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Leticia",
      "addressRegion": "Amazonas",
      "addressCountry": "CO"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Jungle Experiences",
      "itemListElement": services.map((s) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": s.name,
          "description": s.description ?? "Experience the Amazon magic." // Fallback para null
        },
        "price": s.price,
        "priceCurrency": "USD" // Si buscas extranjeros, mejor mostrar USD o ser claro
      }))
    },
    "containsPlace": cabins.map((c) => ({
      "@type": "Accommodation",
      "name": c.name,
      "description": c.description ?? "Bioclimatic cabin in the heart of the jungle.",
      "occupancy": {
        "@type": "QuantitativeValue",
        "maxValue": c.capacity
      }
    }))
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
      <Founders />
    </main>
  );
}

