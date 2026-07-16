import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Hero from "@/app/components/Hero";
import FeaturedTour from "@/app/components/FeaturedTour";
import StatsStrip from "@/app/components/StatsStrip";
import WhyChooseUs from "@/app/components/WhyChooseUs";
import HowItWorks from "@/app/components/HowItWorks";
import About from "@/app/components/About";
import ToursSection from "./components/ToursSection";
import ContactSection from "./components/ContactSection";
import ExperiencesSection from "./components/ExperiencesSection";
import { siteUrl, telephone } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Rutas del Encanto | Tours Privados en Bogotá, Medellín y San Andrés",
  description: "Descubre lo mejor de Colombia con experiencias personalizadas. Tours a la Catedral de Sal de Zipaquirá, Guatapé, Comuna 13 y gestión de visas para México y Canadá.",
  keywords: [
    "Tours privados Bogotá",
    "Excursión Zipaquirá desde Bogotá",
    "Tour Comuna 13 Medellín",
    "Guatapé y Piedra del Peñol",
    "Planes San Andrés Islas",
    "Trámite visa mexicana Colombia",
    "Agencia de viajes Bogotá",
    "Experiencias VIP Colombia",
    "Turismo personalizado para mexicanos"
  ],
  openGraph: {
    title: "Rutas del Encanto | Tu Agencia de Experiencias VIP en Colombia",
    description: "Viajes a medida, transporte de lujo y asistencia personalizada en los destinos más icónicos de Colombia.",
    images: ["/banner2.png"], // Imagen representativa de Colombia
    type: "website",
    url: siteUrl,
  },
  alternates: {
    canonical: siteUrl,
  }
};

async function getData() {
  // Obtenemos Tours y Experiencias de la DB
  const [tours, experiences] = await Promise.all([
    prisma.tour.findMany({ where: { active: true }, take: 6 }),
    prisma.experience.findMany()
  ]);
  return {
    tours: tours ?? [],
    experiences: experiences ?? []
  };
}

export default async function HomePage() {
  const { tours, experiences } = await getData();

  // JSON-LD para SEO (TravelAgency)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Rutas del Encanto Col Travel",
    "alternateName": "Rutas del Encanto",
    "image": [`${siteUrl}/logo-rutas-del-encanto.png`],
    "description": "Agencia de viajes especializada en tours privados y logística de viajes en Bogotá, Medellín y el Caribe colombiano.",
    "url": siteUrl,
    "telephone": telephone,
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bogotá",
      "addressCountry": "CO"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Catálogo de Experiencias Rutas del Encanto",
      "itemListElement": [
        ...tours.map((t) => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Trip",
            "name": t.name,
            "description": t.description,
            "itinerary": {
              "@type": "City",
              "name": t.location
            }
          },
          "price": t.price,
          "priceCurrency": "COP"
        })),
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Asesoría Migratoria y Visas",
            "description": "Gestión especializada de visas para México y Canadá."
          }
        }
      ]
    },
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Los tours son privados?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sí, todos nuestros servicios operan en servicio privado con vehículos de lujo y guías profesionales certificados."
        }
      },
      {
        "@type": "Question",
        "name": "¿Qué incluyen las experiencias?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nuestras experiencias incluyen transporte privado, entradas, almuerzo típico, hidratación, tarjeta de asistencia médica y un souvenir de bienvenida."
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
      <FeaturedTour />
      <StatsStrip />
      <WhyChooseUs />
      <About id="about" />
      <HowItWorks />
      <ToursSection tours={tours} />
      <ExperiencesSection experiences={experiences} />
      <ContactSection  />
    </main>
  );
}