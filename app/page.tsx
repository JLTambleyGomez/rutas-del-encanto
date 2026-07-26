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
  // Obtenemos Tours, Tour Destacado y Experiencias de la DB
  const [tours, experiences, featuredTour] = await Promise.all([
    prisma.tour.findMany({ where: { active: true }, take: 6 }),
    prisma.experience.findMany(),
    prisma.tour.findFirst({ where: { featured: true, active: true } })
  ]);
  return {
    tours: tours ?? [],
    experiences: experiences ?? [],
    featuredTour: featuredTour ?? null
  };
}

export default async function HomePage() {
  const { tours, experiences, featuredTour } = await getData();

  // JSON-LD para SEO (Homepage con múltiples schemas)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        "name": "Rutas del Encanto",
        "url": siteUrl,
        "description": "Agencia de viajes colombiana especializada en tours privados y experiencias VIP.",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${siteUrl}/?s={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        },
        "inLanguage": "es-CO"
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": siteUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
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
          },
          {
            "@type": "Question",
            "name": "¿Cómo puedo cotizar un tour?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Puedes cotizar tu tour contactándonos directamente por WhatsApp o llenando el formulario de contacto en nuestra página. Te responderemos en minutos."
            }
          },
          {
            "@type": "Question",
            "name": "¿Hacen gestión de visas?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sí, ofrecemos asesoría y gestión especializada para visas de México y Canadá, incluyendo la revisión de requisitos y acompañamiento en el proceso."
            }
          }
        ]
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#tour-list`,
        "name": "Catálogo de Tours Destacados",
        "description": "Nuestros tours privados más populares en Bogotá, Medellín y San Andrés.",
        "numberOfItems": tours.length,
        "itemListElement": tours.map((t, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "item": {
            "@type": "Trip",
            "@id": `${siteUrl}/tours/${t.slug}#tour`,
            "name": t.name,
            "description": t.description,
            "url": `${siteUrl}/tours/${t.slug}`,
            "itinerary": {
              "@type": "City",
              "name": t.location
            },
            "offers": {
              "@type": "Offer",
              "price": t.price,
              "priceCurrency": "COP"
            }
          }
        }))
      },
      {
        "@type": "TouristDestination",
        "@id": `${siteUrl}/#colombia-destination`,
        "name": "Colombia",
        "description": "Destino turístico con experiencias únicas en Bogotá, Medellín, San Andrés y más.",
        "touristType": ["Aventura", "Cultura", "Gastronomía", "Naturaleza", "Compras"],
        "includesAttraction": [
          { "@type": "City", "name": "Bogotá" },
          { "@type": "City", "name": "Medellín" },
          { "@type": "City", "name": "San Andrés" }
        ]
      }
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero featuredTour={featuredTour} />
      <FeaturedTour tour={featuredTour} />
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