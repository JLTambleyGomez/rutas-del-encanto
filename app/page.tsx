import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import  Hero  from "@/app/components/Hero";
import About from "@/app/components/About";
import PuzzleGallery from "./components/PuzzleGallery";
import ServicesSection from "./components/ServicesSection";
import Founders from "./components/Founders";

export const metadata: Metadata = {
  title: "Reserva Îkü | Eco-Lodges & Ancestral Experience in the Amazon",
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
    title: "Reserva Îkü | Sustainable Amazon Lodging",
    description: "Experience the heart of the jungle in our bioclimatic cabins.",
    images: ["/og-image.jpg"], // Asegúrate de tener esta imagen en /public
    type: "website",
  },
  robots: "index, follow",
};

// 2. DATA FETCHING (SSR - Ejecutado en el servidor)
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
   
  console.log(services)
  console.log(cabins)

  // 3. ESTRUCTURA DE DATOS SCHEMA.ORG (JSON-LD)
  // Esto le dice a Google exactamente qué vendes y cuánto cuesta.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Reserva Îkü",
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
          "description": s.description
        },
        "price": s.price,
        "priceCurrency": "COP"
      }))
    },
    "containsPlace": cabins.map((c) => ({
      "@type": "Accommodation",
      "name": c.name,
      "description": c.description,
      "occupancy": {
        "@type": "QuantitativeValue",
        "maxValue": c.capacity
      },
      "priceRange": `$${c.pricePerNight} COP`
    }))
  };

return (
    <main>
      {/* CORRECCIÓN DEL ERROR: 
          Colocamos el script dentro del main o usamos un componente de script 
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero />
      <About id="about" />
      <PuzzleGallery />
      <ServicesSection services={services} />
      <Founders />
      {/* Aquí irán el resto de secciones. 
          Al ser Server Components, el SEO es máximo 
      */}
      {/* <About /> */}
      {/* <ServicesSection services={services} /> */}
    </main>
  );

}