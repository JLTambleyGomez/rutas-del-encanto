import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from "next/image";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';


export const metadata: Metadata = {
  title: "Fixer en el Amazonas | Productor de Campo y Equipo Bilingüe",
  description: "Fixers locales multilingües en Leticia (Español, Inglés, Alemán, Serbio, Portugués). Expertos en logística de campo, traducción y mediación cultural en la selva.",
  keywords: [
    "Fixer Amazonas", "Productor de campo Leticia", "Traductor audiovisual Amazonas",
    "Bilingual fixer Colombia", "Producción transfronteriza", "Local fixer Brazil Peru",
    "Coordinador de producción selva", "Traducción alemán serbio español"
  ],
  alternates: makeAlternates("fixer-bilingue", "es")

};

export default function FixerPage() {
 const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Professional Fixer and Production Support",
  "description": "Servicios de fixer profesional y traducción multilingüe para producciones internacionales en la cuenca del Amazonas.",
  "provider": {
    "@type": "LocalBusiness",
    "name": "GoMad Productions",
    "image": `${siteUrl}/filming.jpg`,
    "telephone": "+573123196246",
    "priceRange": "$$$",
    "logo": {
      "@type": "ImageObject",
      "url": `${siteUrl}/og-circular.png`
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Leticia, Amazonas",
      "addressLocality": "Leticia",
      "addressRegion": "Amazonas",
      "postalCode": "910001",
      "addressCountry": "CO"
    }
  },
  "areaServed": ["Colombia", "Brazil", "Peru"]
};

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Qué idiomas habla el equipo de Go Mad Productions?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nuestro equipo es políglota, con fluidez profesional en Español, Inglés, Alemán, Serbio y Portugués, además de mediación en lenguas indígenas locales."
        }
      },
      {
        "@type": "Question",
        "name": "¿Qué funciones cumple un fixer en la selva amazónica?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Un fixer actúa como productor local, gestionando desde la traducción y seguridad hasta la resolución de imprevistos logísticos, permisos rápidos y contacto con comunidades."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].es}` },
      { "@type": "ListItem", position: 2, name: "Fixer Profesional y Equipo Bilingüe", item: `${siteUrl}${hreflangRoutes["fixer-bilingue"].es}` }
    ]
  };


  return (
    <article className="max-w-5xl mx-auto px-6 py-16 text-slate-800 leading-relaxed">
      <div className="fixed inset-0 -z-10 h-screen w-full overflow-hidden">
        <Image
          src="/filming.jpg"
          alt="Fondo Amazonas Go Mad"
          fill
          priority // Recomendado para la imagen principal de fondo
          className="object-cover opacity-20 select-none pointer-events-none"
          quality={85}
        />
      </div>
      <header className="mb-16 border-b pb-10">


        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Soporte Multilingüe en Terreno</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Fixer Profesional y <span className="text-green-700">Equipo Bilingüe</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Somos el enlace vital entre su visión creativa y la compleja realidad del terreno amazónico. Comunicación fluida en cinco idiomas para producciones sin fricciones.
        </p>
      </header>

      {/* TABLA DE COMPETENCIAS LINGÜÍSTICAS Y TÉCNICAS */}
      <section className="mb-20">
        <h2 id="tabla-fixer" className="text-3xl text-slate-400 font-bold mb-8">Matriz de Idiomas y Soporte Regional</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-4 border">Idioma</th>
                <th scope="col" className="p-4 border">Nivel de Soporte</th>
                <th scope="col" className="p-4 border">Aplicación en Rodaje</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border font-bold">Español / Portugués</td>
                <td className="p-4 border">Nativo / Bilingüe</td>
                <td className="p-4 border text-slate-600">Negociación local en Colombia, Brasil y Perú.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold">Inglés / Alemán</td>
                <td className="p-4 border">Fluidez Profesional</td>
                <td className="p-4 border text-slate-600">Interfaz directa con directores y agencias de Europa y USA.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold">Serbio</td>
                <td className="p-4 border">Nativo</td>
                <td className="p-4 border text-slate-600">Soporte exclusivo para producciones de Europa del Este.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold">Lenguas Locales</td>
                <td className="p-4 border">Mediación Cultural</td>
                <td className="p-4 border text-slate-600">Traducción de conceptos éticos y técnicos con comunidades.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECCIÓN DE VALOR AGREGADO */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-green-900 text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-bold mb-6 text-green-400">Mucho más que traducción</h2>
          <p className="mb-6 text-slate-300">
            En la selva, un fixer no es solo un traductor. Es quien conoce el pulso del río, el humor de las nubes y las jerarquías de cada puerto.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 italic">
              <span className="text-green-400 font-bold">»</span> Solución de problemas en tiempo real (Crisis Management).
            </li>
            <li className="flex items-center gap-3 italic">
              <span className="text-green-400 font-bold">»</span> Gestión de seguridad y salud en selva profunda.
            </li>
            <li className="flex items-center gap-3 italic">
              <span className="text-green-400 font-bold">»</span> Local scouting basado en requerimientos estéticos.
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl text-slate-400 font-bold mb-4">Experiencia Transfronteriza</h3>
          <p className="text-lg text-slate-500">
            Nuestra base en Leticia nos permite operar con la misma agilidad en <strong>Tabatinga (Brasil)</strong> y <strong>Santa Rosa (Perú)</strong>. Conocemos las sutiles diferencias legales y culturales de cada lado de la frontera, asegurando que su equipo técnico se mueva sin obstáculos burocráticos.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t pt-12">
        <h2 className="text-3xl text-slate-400 font-bold mb-8 text-center">FAQ: Producción de Campo</h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          {faqSchema.mainEntity.map((faq, index) => (
            <div key={index} className="border-b pb-6">
              <h3 className="text-lg font-bold text-green-800 mb-2">{faq.name}</h3>
              <p className="text-slate-500">{faq.acceptedAnswer.text}</p>
            </div>
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </article>
  );
}