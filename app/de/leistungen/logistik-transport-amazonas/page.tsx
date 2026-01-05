import Image from "next/image";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Audiovisuelle Logistik & Transport im Amazonas | Go Mad",
  description: "Transport von Filmausrüstung, Produktionsbooten und Versorgungslogistik in Leticia. Experten für Mobilität zu Wasser und zu Land im Dschungel.",
  keywords: [
    "Amazonas Flusstransport", "Produktionslogistik Dschungel", "Transport Filmausrüstung Leticia",
    "Grenzüberschreitende Mobilität", "Produktionsboote", "Kühlkettenlogistik Amazonas",
    "B2B Logistik Leticia", "Catering und Versorgung Filmset"
  ],
  alternates: makeAlternates("logistica-transporte", "de")
};

export default function LogisticaPageDE() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Production Logistics and Transport",
    "name":"Production Logistics and Transport",
    "description": "Umfassende Transportdienstleistungen zu Wasser und zu Land sowie Versorgungsmanagement für Produktionsteams im Amazonasgebiet.",
  "provider": {
        "@id": `${siteUrl}/#organization`
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${siteUrl}${hreflangRoutes["logistica-transporte"].de}`
      }
    };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Wie transportieren Sie empfindliche Ausrüstung (Kameras/Licht) auf dem Fluss?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wir gewährleisten eine professionelle Handhabung Ihrer Ausrüstung bei verschiedenen Transportarten und garantieren eine optimale Behandlung für ihre Sicherheit."
        }
      },
      {
        "@type": "Question",
        "name": "Verfügen Sie über eine Kühlkettenlogistik für das Catering?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ja, wir garantieren die Lebensmittelsicherheit der Crew durch Kühllogistik für Vorräte an abgelegenen Orten, um hochwertige Verpflegung sicherzustellen."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].de}`},
      { "@type": "ListItem", position: 2, name: "Produktionslogistik & Flusstransport", item: `${siteUrl}${hreflangRoutes["logistica-transporte"].de}` }
    ]
  };

  return (
    <article className="max-w-5xl mx-auto px-6 py-16 text-slate-800 leading-relaxed">
      <div className="fixed inset-0 -z-10 h-screen w-full overflow-hidden">
        <Image
          src="/filming.jpg"
          alt="Amazonas Hintergrund Go Mad"
          fill
          priority
          className="object-cover opacity-20 select-none pointer-events-none"
          quality={85}
        />
      </div>
      <header className="mb-16 border-b pb-10">
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Operative Stärke im Dschungel</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Produktionslogistik & <span className="text-green-700">Flusstransport</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Wir verwandeln die geografischen Herausforderungen des Amazonas in effiziente Routen. Wir mobilisieren Personal, Technik und Vorräte mit höchster Verantwortung.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="mobility-matrix-de" className="text-3xl text-slate-400 font-bold mb-8">Matrix der Mobilität und Kapazitäten</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-4 border">Fahrzeugtyp</th>
                <th scope="col" className="p-4 border">Kapazität / Nutzung</th>
                <th scope="col" className="p-4 border">Ideal für...</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Schnellboote (200PS+ Motoren)</td>
                <td className="p-4 border italic text-slate-600">8 - 14 Passagiere + leichtes Gepäck</td>
                <td className="p-4 border">Schnelle Crew-Transporte und Scouting.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Frachtboote (Flachplattform)</td>
                <td className="p-4 border italic text-slate-600">Bis zu 5 Tonnen</td>
                <td className="p-4 border">Licht-Equipment, Generatoren, Grip und Szenenbild.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Peque-Peque (Flachwasserboot)</td>
                <td className="p-4 border italic text-slate-600">4 Passagiere</td>
                <td className="p-4 border">Zugang zu engen Kanälen und überschwemmten Wäldern.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">4x4 Pickups (Leticia)</td>
                <td className="p-4 border italic text-slate-600">5 Passagiere</td>
                <td className="p-4 border">Stadtlogistik und Leticia-Tarapacá-Straße.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-3xl font-bold mb-6 text-slate-400">Versorgungsmanagement & Base Camp</h2>
          <p className="text-lg text-slate-500 mb-6">
            Ein Produktionsteam im Dschungel einsatzbereit zu halten, erfordert eine lückenlose Lieferkette. Wir verwalten alles vom Treibstoff für Generatoren bis hin zu Hydrationsstationen.
          </p>
          <ul className="space-y-4 font-semibold text-green-800">
            <li>• Spezialisiertes Catering (internationale Diäten).</li>
            <li>• Abfallmanagement und Bio-Protokolle.</li>
            <li>• Sichere Lagerung der Ausrüstung.</li>
          </ul>
        </div>
        <div className="bg-green-50 p-10 rounded-3xl border border-green-100 flex items-center shadow-lg">
          <div>
            <h3 className="text-2xl font-bold mb-4">Grenzüberschreitende Logistik</h3>
            <p className="text-slate-700 italic">
              &quot;Wir arbeiten am Schnittpunkt dreier Länder. Unsere Logistik umfasst die Zollabfertigung zwischen Leticia (Kolumbien), Tabatinga (Brasilien) und Santa Rosa (Peru).&quot;
            </p>
          </div>
        </div>
      </section>

      <section className="border-t pt-12">
        <h2 className="text-3xl text-slate-400 font-bold mb-8 text-center">Häufig gestellte Fragen</h2>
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