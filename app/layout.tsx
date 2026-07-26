import type { Metadata } from "next";
import { siteUrl, telephone } from "@/lib/seo";
import AOSProvider from "@/app/AOSProvider";
import { Providers } from "@/app/AuthProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NewsletterPopup from "./components/NewsletterPopup";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { prisma } from "@/lib/prisma";
import "@/app/globals.css";

// 1. CONFIGURACIÓN DE METADATOS (SEO)
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || 'https://rutasdelencanto.com'),
  title: {
    default: "Rutas del Encanto | Tours Privados y Experiencias VIP en Colombia",
    template: "%s | Rutas del Encanto"
  },
  description: "Agencia de viajes líder en tours privados por Bogotá, Medellín y San Andrés. Especialistas en turismo para mexicanos, traslados de lujo y gestión de visas.",
  keywords: [
    "Tours privados Colombia", 
    "Agencia de viajes Bogotá", 
    "Tour Medellín Comuna 13", 
    "Catedral de Sal Zipaquirá", 
    "Guatapé tour privado", 
    "Visa mexicana para colombianos",
    "Turismo VIP Colombia"
  ],
  authors: [{ name: "Rutas del Encanto Col Travel" }],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Rutas del Encanto | Tu Aventura en Colombia Comienza Aquí",
    description: "Experiencias personalizadas con transporte privado, guías bilingües y asistencia total en destino.",
    url: siteUrl,
    siteName: "Rutas del Encanto",
    images: [
      {
        url: 'logo-rutas-del-encanto.png', // Asegúrate de tener esta imagen en /public
        width: 1200,
        height: 630,
        alt: 'Rutas del Encanto - Tours en Colombia',
      },
    ],
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rutas del Encanto | Tours Privados en Colombia',
    description: 'Descubre Bogotá, Medellín y el Caribe con el mejor servicio privado.',
    images: ['/og-main.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  
  // 2. OBTENCIÓN DE DATOS PARA COMPONENTES GLOBALES
  const [services, tours,] = await Promise.all([
    prisma.service.findMany({ select: { name: true, slug: true } }),
    prisma.tour.findMany({ where: { active: true }, select: { name: true, slug: true } })
  ]);

  // 3. ESTRUCTURA DE DATOS (JSON-LD) PARA GOOGLE
  const agencySchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": `${siteUrl}/#agency`,
        "name": "Rutas del Encanto Col Travel",
        "alternateName": "Rutas del Encanto",
        "url": siteUrl,
        "logo": `${siteUrl}/logo-rutas-del-encanto.png`,
        "image": `${siteUrl}/og-main.jpg`,
        "telephone": telephone,
        "email": "rutasdelencantocoltravel@gmail.com",
        "priceRange": "$$$",
        "currenciesAccepted": ["COP", "MXN", "USD"],
        "paymentAccepted": ["Efectivo", "Transferencia Bancaria", "Tarjeta de Crédito", "Nequi", "Bold"],
        "areaServed": [
          { "@type": "City", "name": "Bogotá" },
          { "@type": "City", "name": "Medellín" },
          { "@type": "City", "name": "San Andrés" }
        ],
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bogotá",
          "addressRegion": "Cundinamarca",
          "addressCountry": "CO"
        },
        "description": "Agencia especializada en tours privados, logística de transporte VIP y trámites de visa mexicana y canadiense.",
        "openingHours": "Mo-Su 00:00-23:59",
        "sameAs": [
          "https://www.instagram.com/rutasdelencanto",
          "https://www.facebook.com/rutasdelencanto"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": telephone,
          "contactType": "customer service",
          "availableLanguage": ["Spanish", "English"]
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Tours y Experiencias en Colombia",
          "itemListElement": tours.map(t => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Trip",
              "name": t.name
            }
          }))
        }
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        "name": "Rutas del Encanto Col Travel",
        "url": siteUrl,
        "logo": `${siteUrl}/logo-rutas-del-encanto.png`,
        "description": "Agencia de viajes colombiana especializada en turismo receptivo, tours privados y logística VIP.",
        "foundingDate": "2023",
        "numberOfEmployees": {
          "@type": "QuantitativeValue",
          "minValue": 2,
          "maxValue": 10
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bogotá",
          "addressCountry": "CO"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": telephone,
          "contactType": "customer service",
          "availableLanguage": ["Spanish", "English"]
        },
        "sameAs": [
          "https://www.instagram.com/rutasdelencanto",
          "https://www.facebook.com/rutasdelencanto"
        ]
      }
    ]
  };

  return (
    <html lang="es" className="scroll-smooth">
      <head>
        {/* Preconnect para orígenes externos críticos */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://rutas-del-encanto.vercel.app" />
        
        {/* Schema.org dinámico */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(agencySchema) }}
        />
      </head>
      <body className="antialiased bg-white selection:bg-[#EB268F] selection:text-white">
        
        {/* Navbar ahora recibe ambos datos para un menú completo */}
        <Navbar dynamicServices={services} dynamicTours={tours} />
        
        <AOSProvider>
          <Providers>
            {/* Wrapper para espaciado por el Navbar fijo */}
            <div className="pt-[72px]"> 
              {children}
            </div>
          </Providers>
        </AOSProvider>

        <SpeedInsights />
        
        <Footer  />

        <NewsletterPopup />

        {/* Botón Flotante de WhatsApp (Opcional pero recomendado para conversión) */}
        <a
          href={`https://wa.me/${telephone.replace(/\+/g, '')}?text=${encodeURIComponent('👋 ¡Hola! ¿Planeamos tu próximo viaje?')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-[99] bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
          aria-label="Contactar por WhatsApp"
        >
          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.875 1.218 3.074.151.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>

      </body>
    </html>
  );
}