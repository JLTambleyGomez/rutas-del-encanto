import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from 'next/image';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Permisos de Rodaje en el Amazonas | Legislación Audiovisual y Drones",
  description: "Gestión legal de filmación en la triple frontera. Expertos en permisos de Parques Nacionales, consulta previa indígena y aduanas para equipos de cine en Leticia.",
  keywords: [
    "Permisos de rodaje Amazonas", "Filmación Parques Nacionales Colombia", "Registro drones Leticia",
    "Consulta previa comunidades indígenas", "Importación temporal equipos cine", "Cuaderno ATA Colombia",
    "Permiso filmación Brasil Amazonas", "Trámites audiovisuales Perú selva", "Fixer legal Amazonas"
  ],

   alternates: makeAlternates("permisos-legalidad","es")
};

export default function PermisosPage() {
  // ESQUEMA DE SERVICIO: Conecta tu negocio con entidades de autoridad
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Permisos de Rodaje en el Amazonas",
    "serviceType": "Legal Production Support & Filming Permits",
    "provider": {
       "@id": `${siteUrl}/#organization` 
     },
     "mainEntityOfPage": {
       "@type": "WebPage",
       "@id": `${siteUrl}${hreflangRoutes["permisos-legalidad"].es}`
     },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Catálogo de Permisos Amazonas",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Permisos Aerocivil Drones" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Avales de Comunidades Indígenas" } }
      ]
    }
  };

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Qué normativas rigen los drones en la frontera amazónica?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Se rige por el RAC 91 de la Aeronáutica Civil en Colombia. Al ser frontera, coordinamos con el Grupo Aéreo del Amazonas (GAAMA) para vuelos en áreas restringidas."
        }
      },
      {
        "@type": "Question",
        "name": "¿Cuánto tiempo toma tramitar un permiso de rodaje en el Amazonas?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Dependiendo de la zona, puede tomar entre 15 y 45 días hábiles. Los rodajes en Parques Nacionales Naturales o territorios indígenas requieren tiempos adicionales para protocolos de consulta y avales ambientales."
        }
      },
      {
        "@type": "Question",
        "name": "¿Se requiere permiso especial para drones en Leticia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sí, al ser zona fronteriza, se requiere registro ante la Aeronáutica Civil y, en ocasiones, coordinación con la Fuerza Aérea Colombiana y el grupo de guardacostas si se vuela sobre el río Amazonas."
        }
      },
      {
        "@type": "Question",
        "name": "¿Qué es la consulta previa para rodajes audiovisuales?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Es el proceso legal y ético de concertación con las autoridades tradicionales de los resguardos indígenas para asegurar que la producción respeta sus sitios sagrados y tradiciones."
        }
      }
    ]
  };
     const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].es}`},
          { "@type": "ListItem", position: 2, name: "Permisos de Rodaje y Gestión Legal",  item: `${siteUrl}${hreflangRoutes["permisos-legalidad"].es}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Servicios Legales Especializados</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Permisos de Rodaje y <span className="text-green-700">Gestión Legal</span> en el Amazonas
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Garantizamos la seguridad jurídica de su producción mediante la gestión de licencias ante autoridades gubernamentales, ambientales y étnicas en Colombia, Brasil y Perú.
        </p>
      </header>

      {/* TABLA TÉCNICA: Esto es oro para el SEO */}
      <section className="mb-20">
        <h2 id="guia-tramites" className="text-3xl text-slate-400 font-bold mb-8">Guía de Tiempos y Trámites</h2>
        <div className="overflow-x-auto shadow-xl rounded-xl">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-4 border">Tipo de Permiso</th>
                <th className="p-4 border">Entidad Reguladora</th>
                <th className="p-4 border">Tiempo Estimado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border font-bold">Uso de Drones (UAV)</td>
                <td className="p-4 border italic">Aerocivil / Fuerza Aérea</td>
                <td className="p-4 border">5 - 20 días</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold">Filmación en Parques Naturales</td>
                <td className="p-4 border italic">PNN Colombia / MinAmbiente</td>
                <td className="p-4 border">10 - 45 días</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold">Ingreso a Resguardos Indígenas</td>
                <td className="p-4 border italic">Autoridades Tradicionales / MinInterior</td>
                <td className="p-4 border">Variable (Consultivo)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECCIÓN SEMÁNTICA: Glosario de Términos para Productores */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 bg-slate-50 p-10 rounded-3xl">
        <div>
          <h3 className="text-2xl font-bold mb-4">Aduanas y Equipamiento</h3>
          <p className="text-slate-600">
            Gestionamos el <strong>Cuaderno ATA</strong> para la admisión temporal de cámaras RED, ARRI y ópticas de alta gama, evitando retenciones en el puerto fluvial de Leticia o el aeropuerto Vásquez Cobo.
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-4">Seguros y Responsabilidad</h3>
          <p className="text-slate-600">
            Asesoramos en la contratación de pólizas de responsabilidad civil exigidas por el Ministerio de Cultura y las entidades territoriales para rodajes en espacios públicos.
          </p>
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

      {/* Mantener FAQ y Scripts */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </article>
  );
}