import Image from "next/image";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Logística y Transporte Audiovisual en el Amazonas | Go Mad",
  description: "Transporte de equipos cinematográficos, lanchas de producción y logística de suministros en Leticia. Expertos en movilidad fluvial y terrestre en la selva.",
  keywords: [
    "Transporte fluvial Amazonas", "Logística rodaje selva", "Transporte equipos cine Leticia",
    "Movilidad transfronteriza Amazonas", "Lanchas para producción", "Cadena de frío Amazonas",
    "Logística B2B Leticia", "Catering y suministros rodaje"
  ],
  alternates: makeAlternates("logistica-transporte", "es")
};

export default function LogisticaPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Logística transporte amazonas",
    "serviceType": "Production Logistics and Transport",
    "description": "Servicios integrales de transporte fluvial, terrestre y gestión de suministros para equipos de producción en el Amazonas.",
     "provider": {
      "@id": `${siteUrl}/#organization`
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteUrl}${hreflangRoutes["logistica-transporte"].es}`
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Cómo transportan equipos delicados (cámaras/luces) por el río?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Gestionamos un buen manejo de tus equipos en diferentes tipos de transportes garantizando un trato óptimo para su cuidado ."
        }
      },
      {
        "@type": "Question",
        "name": "¿Cuentan con logística de cadena de frío para catering?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sí, garantizamos la seguridad alimentaria del crew mediante logística de refrigeración para suministros en locaciones remotas, asegurando hidratación y alimentación de calidad."
        }
      }
    ]
  };


  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].es}` },
      { "@type": "ListItem", position: 2, name: "Logística de Producción y transporte Fluvial", item: `${siteUrl}${hreflangRoutes["logistica-transporte"].es}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Músculo Operativo en Selva</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Logística de Producción y <span className="text-green-700">Transporte Fluvial</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Convertimos los desafíos geográficos del Amazonas en rutas eficientes. Movilizamos personal, equipos técnicos y suministros con responsabilidad.
        </p>
      </header>

      {/* TABLA DE CAPACIDADES: El imán para el SEO técnico */}
      <section className="mb-20">
        <h2 id="tabla-flota" className="text-3xl text-slate-400 font-bold mb-8">Matriz de Movilidad y Capacidades</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-4 border">Tipo de Vehículo</th>
                <th scope="col" className="p-4 border">Capacidad / Uso</th>
                <th scope="col" className="p-4 border">Ideal para...</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Lanchas Rápidas (Motores 200HP+)</td>
                <td className="p-4 border italic text-slate-600">8 - 14 pasajeros + Gear ligero</td>
                <td className="p-4 border">Desplazamientos rápidos de Crew y Scouting.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Barcos de Carga (Plataforma Plana)</td>
                <td className="p-4 border italic text-slate-600">Hasta 5 toneladas</td>
                <td className="p-4 border">Equipos de luces, generadores, grip y escenografía.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Peque-Peque (Bajo Calado)</td>
                <td className="p-4 border italic text-slate-600">4 pasajeros</td>
                <td className="p-4 border">Acceso a caños estrechos y selva inundada.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Camionetas 4x4 Leticia</td>
                <td className="p-4 border italic text-slate-600">5 pasajeros</td>
                <td className="p-4 border">Logística urbana y vía Leticia-Tarapacá.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECCIÓN DE OPERACIONES ESPECIALES */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-3xl font-bold mb-6 text-slate-400">Gestión de Suministros y Base Camp</h2>
          <p className="text-lg text-slate-500 mb-6">
            Mantener un equipo de producción operativo en la selva requiere una cadena de suministros ininterrumpida. Gestionamos desde combustible para generadores hasta estaciones de hidratación.      </p>
          <ul className="space-y-4 font-semibold text-green-800">
            <li>• Catering especializado (dietas internacionales).</li>
            <li>• Gestión de desechos sólidos y bio-protocolos.</li>
            <li>• Almacenamiento seguro de equipos.</li>
          </ul>
        </div>
        <div className="bg-green-50 p-10 rounded-3xl border border-green-100 flex items-center shadow-lg">
          <div>
            <h3 className="text-2xl font-bold mb-4">Logística Transfronteriza</h3>
            <p className="text-slate-700 italic">
              "Operamos en el vértice de tres países. Nuestra logística incluye el despacho aduanero fluvial entre Leticia (Colombia), Tabatinga (Brasil) y Santa Rosa (Perú), garantizando que los equipos técnicos no se detengan en trámites migratorios."
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t pt-12">
        <h2 className="text-3xl text-slate-400 font-bold mb-8 text-center">Preguntas Frecuentes</h2>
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