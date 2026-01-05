import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';
import Image from "next/image";
export const metadata: Metadata = {
  title: "Alojamiento y Base Camp en el Amazonas | Logística de Campo",
  description: "Gestión de alojamiento para crews de cine en Leticia y selva profunda. Base camps con energía, conectividad Starlink y catering en locaciones remotas.",
  keywords: [
    "Alojamiento para rodajes Amazonas", "Base camp rodaje selva", "Hoteles para crews Leticia",
    "Campamento de producción", "Catering audiovisual Amazonas", "Logística de estancia Leticia",
    "Glamping para producción cine", "Hospedaje técnico Amazonas"
  ],
  alternates: makeAlternates("alojamiento-basecamp","es")
};

export default function AlojamientoPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Alojamiento y Base Camp en el Amazonas",
    "serviceType": "Production Housing and Base Camp Management",
    "description": "Soluciones de hospedaje y gestión de campamentos base para equipos de producción audiovisual en entornos remotos.",
    "provider": {
    "@id": `${siteUrl}/#organization` 
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${siteUrl}${hreflangRoutes["alojamiento-basecamp"].es}`
  }
  };
const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Cómo garantizan la conectividad en campamentos de selva profunda?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Utilizamos terminales Starlink de alta movilidad para garantizar internet de banda ancha estable, permitiendo el envío de proxies, comunicación con producción y streaming en tiempo real desde cualquier punto del Amazonas."
        }
      },
      {
        "@type": "Question",
        "name": "¿Qué medidas de salud implementan en los base camps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nuestros campamentos incluyen suministro de agua potable filtrada, gestión de residuos y personal capacitado en primeros auxilios en entornos silvestres."
        }
      },
      {
        "@type": "Question",
        "name": "¿Es posible gestionar dietas especiales en locaciones remotas?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sí, nuestro servicio de catering en locación está diseñado para cumplir con dietas internacionales (veganas, gluten-free, etc.)."
        }
      }
    ]
  };

  const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].es}` },
    { "@type": "ListItem", position: 2, name: "Alojamiento y Apoyo", item: `${siteUrl}${hreflangRoutes["alojamiento-basecamp"].es}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Bienestar y Operatividad</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Alojamiento y <span className="text-green-700">Apoyo en Locación</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Garantizamos que su equipo humano descanse y opere en condiciones óptimas, sin importar qué tan profunda sea la locación en la selva.
        </p>
      </header>

      {/* TABLA TÉCNICA DE ALOJAMIENTO: Oro para el SEO de logística stancia */}
      <section className="mb-20">
        <h2 id="tipos-alojamiento" className="text-3xl font-bold mb-8 text-slate-400">Soluciones de Estancia para Crews</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-4 border">Nivel de Servicio</th>
                <th scope="col" className="p-4 border">Infraestructura Táctica</th>
                <th scope="col" className="p-4 border">Capacidad Recomendada</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Hotelería en Leticia</td>
                <td className="p-4 border text-slate-600">A/C, WiFi de alta velocidad, salas de reuniones para Dailies.</td>
                <td className="p-4 border font-medium">Crews grandes (20-50 pax)</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Eco-Lodges Estratégicos</td>
                <td className="p-4 border text-slate-600">Cerca a locaciones fluviales, balance entre confort y selva.</td>
                <td className="p-4 border font-medium">Equipos técnicos (10-20 pax)</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Base Camp (Selva Virgen)</td>
                <td className="p-4 border text-slate-600">Carpas técnicas, estaciones de carga, gestión de residuos.</td>
                <td className="p-4 border font-medium">Unidades pequeñas / Documental</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Casas en los Árboles</td>
                <td className="p-4 border text-slate-600">Experiencia inmersiva en nuestra reserva privada.</td>
                <td className="p-4 border font-medium">Talento / VIP / Directores</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECCIÓN DE APOYO EN LOCACIÓN */}
      <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-green-50 p-10 rounded-3xl border border-green-100 shadow-sm">
          <h2 className="text-3xl font-bold mb-6 text-green-900">Gestión de Base Camp</h2>
          <p className="text-slate-700 mb-6">
            Instalamos infraestructuras temporales para que el set sea eficiente. No solo es dormir; es tener un centro de operaciones funcional en medio de la nada.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-2 font-semibold">
              <span className="text-green-600 font-black">✔</span> Energía mediante generadores eléctricos.
            </li>
            <li className="flex items-center gap-2 font-semibold">
              <span className="text-green-600 font-black">✔</span> Conectividad Satelital (Starlink) para streaming.
            </li>
            <li className="flex items-center gap-2 font-semibold">
              <span className="text-green-600 font-black">✔</span> Zonas de hidratación y catering especializado.
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl font-bold mb-4 text-slate-400 italic">"Un crew que duerme bien, rueda mejor."</h3>
          <p className="text-lg text-slate-500">
            En <strong>Go Mad Productions</strong> entendemos que el Amazonas puede ser agotador. Nuestra logística de apoyo incluye la mitigación de riesgos biológicos (mosquiteros técnicos, desinfección) y una dieta equilibrada adaptada a las altas temperaturas.
          </p>
        </div>
      </section>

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


      {/* SCRIPTS DE DATOS ESTRUCTURADOS */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </article>
  );
}