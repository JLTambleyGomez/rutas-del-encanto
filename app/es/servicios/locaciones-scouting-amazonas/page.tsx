import Image from "next/image";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Locaciones y Scouting en el Amazonas | Reservas Privadas y Selva Virgen",
  description: "Servicios de scouting profesional en Leticia y la triple frontera. Acceso exclusivo a selva primaria, casas en árboles, ríos negros y comunidades locales.",
  keywords: [
    "Scouting Amazonas", "Locaciones rodaje Leticia", "Film locations Amazon rainforest",
    "Selva primaria locaciones", "Scouting técnico audiovisual", "Reserva natural para rodajes",
    "Locaciones transfronterizas", "Go Mad Productions scouting"
  ],
   alternates: makeAlternates("locaciones-scouting","es")

};

export default function ScoutingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Scouting Locations",
    "serviceType": "Location Scouting and Management",
    "description": "Búsqueda y gestión de locaciones exclusivas para producciones de cine, televisión y fotografía en la región amazónica.",
    "provider": {
       "@id": `${siteUrl}/#organization` 
     },
     "mainEntityOfPage": {
       "@type": "WebPage",
       "@id": `${siteUrl}${hreflangRoutes["locaciones-scouting"].es}`
     }
      };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Go Mad Productions cuenta con locaciones privadas?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sí, disponemos de acceso exclusivo a una reserva privada con selva primaria preservada, incluyendo senderos vírgenes y estructuras de casas en los árboles ideales para producciones de alta gama."
        }
      },
      {
        "@type": "Question",
        "name": "¿Qué incluye un servicio de scouting técnico?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Evaluación de luz solar (golden hour), accesibilidad para equipos pesados, disponibilidad de energía, conectividad y análisis de riesgos del terreno."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].es}`},
      { "@type": "ListItem", position: 2, name: "Manejo de Locaciones y Scouting Profesional", item: `${siteUrl}${hreflangRoutes["locaciones-scouting"].es}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Exploración y Gestión de Espacios</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Manejo de Locaciones y <span className="text-green-700">Scouting Profesional</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Desde selvas primarias impenetrables hasta la arquitectura colonial de la triple frontera. Encontramos el escenario perfecto para su historia, garantizando viabilidad técnica y logística.
        </p>
      </header>

      {/* TABLA TÉCNICA DE ECOSISTEMAS: Factor clave para SEO Semántico */}
      <section className="mb-20">
        <h2 id="matriz-locaciones" className="text-3xl font-bold mb-8 text-slate-400">Catálogo de Ecosistemas y Escenarios</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-green-900 text-white">
              <tr>
                <th scope="col" className="p-4 border border-green-800 text-sm uppercase">Tipo de Ecosistema</th>
                <th scope="col" className="p-4 border border-green-800 text-sm uppercase">Características Visuales</th>
                <th scope="col" className="p-4 border border-green-800 text-sm uppercase">Accesibilidad Técnica</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Selva Primaria (Terra Firme)</td>
                <td className="p-4 border text-slate-600">Árboles centenarios (Ceibas), luz filtrada, densidad alta.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Complejidad Alta / Requiere Porteadores</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Várzea (Selva Inundable)</td>
                <td className="p-4 border text-slate-600">Espejos de agua, vegetación acuática, aves exóticas.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Acceso Fluvial / Lanchas Scouting</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Ríos de Aguas Negras y Blancas</td>
                <td className="p-4 border text-slate-600">Contrastes cromáticos, horizontes amplios, playas de arena blanca.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Media / Plataformas de Rodaje</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Arquitectura Fronteriza</td>
                <td className="p-4 border text-slate-600">Mercados locales, muelles, estética urbana de selva.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Baja / Conectividad Total</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECCIÓN DE VALOR ÚNICO: RESERVA PRIVADA */}
      <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="bg-slate-900 p-10 rounded-3xl text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-6 text-green-400 font-mono tracking-tighter">Acceso Exclusivo</h2>
          <p className="text-slate-300 text-lg mb-6 leading-relaxed">
            Contamos con el manejo exclusivo de una <strong>reserva privada</strong> cerca de Leticia. Esto permite rodar en entornos de selva virgen con la seguridad y privacidad que una producción de cine requiere, sin interferencias externas.
          </p>
          <ul className="space-y-3 border-t border-slate-700 pt-6">
            <li className="flex items-center gap-2 text-sm text-green-300">✓ Casas en los árboles acondicionadas.</li>
            <li className="flex items-center gap-2 text-sm text-green-300">✓ Seguridad perimetral controlada.</li>
            <li className="flex items-center gap-2 text-sm text-green-300">✓ Estaciones de carga y base de campamento.</li>
          </ul>
        </div>
        <div>
          <h3 className="text-3xl font-bold mb-6 text-slate-400">Scouting Técnico y Avanzada</h3>
          <p className="text-slate-500 mb-6">
            No solo tomamos fotos. Entregamos reportes detallados que incluyen <strong>coordenadas GPS</strong> y factibilidad de señal para streaming o comunicación satelital (Starlink).
          </p>
          <div className="border-l-4 border-green-600 pl-6 py-2 italic text-slate-500">
            "Transformamos la selva salvaje en un set de producción controlado."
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