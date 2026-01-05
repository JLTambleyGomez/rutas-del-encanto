import Image from "next/image";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Drehorte & Scouting im Amazonas | Privatreservate & Urwald",
  description: "Professionelle Scouting-Dienste in Leticia und im Dreiländereck. Exklusiver Zugang zu Primärwald, Baumhäusern, Schwarzwasserflüssen und Gemeinden.",
  keywords: [
    "Amazonas Scouting", "Drehorte Leticia", "Film locations Amazon rainforest",
    "Primärwald Drehorte", "Technisches Scouting", "Naturreservat für Dreharbeiten",
    "Grenzüberschreitende Locations", "Go Mad Productions scouting"
  ],
  alternates: makeAlternates("locaciones-scouting", "de")
};

export default function ScoutingPageDE() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Location Scouting and Management",
    "name":"Location Scouting and Management",
    "description": "Suche und Verwaltung exklusiver Drehorte für Film-, Fernseh- und Fotoproduktionen in der Amazonasregion.",
      "provider": {
       "@id": `${siteUrl}/#organization` 
     },
     "mainEntityOfPage": {
       "@type": "WebPage",
       "@id": `${siteUrl}${hreflangRoutes["locaciones-scouting"].de}`
     }
    };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Verfügt Go Mad Productions über private Drehorte?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ja, wir haben exklusiven Zugang zu einem Privatreservat mit erhaltenem Primärwald, einschließlich unberührter Pfade und Baumhaus-Strukturen, ideal für High-End-Produktionen."
        }
      },
      {
        "@type": "Question",
        "name": "Was beinhaltet ein technisches Scouting?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bewertung des Sonnenstands (Golden Hour), Zugänglichkeit für schweres Gerät, Stromverfügbarkeit, Konnektivität und Risikoanalyse des Geländes."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].de}`},
      { "@type": "ListItem", position: 2, name: "Location Management & Professionelles Scouting", item: `${siteUrl}${hreflangRoutes["locaciones-scouting"].de}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Exploration & Flächenmanagement</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Location Management & <span className="text-green-700">Professionelles Scouting</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Von undurchdringlichen Primärwäldern bis hin zur Kolonialarchitektur des Dreiländerecks. Wir finden die perfekte Bühne für Ihre Geschichte und garantieren technische und logistische Machbarkeit.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="ecosystem-matrix" className="text-3xl font-bold mb-8 text-slate-400">Katalog der Ökosysteme und Szenarien</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-green-900 text-white">
              <tr>
                <th scope="col" className="p-4 border border-green-800 text-sm uppercase">Ökosystem-Typ</th>
                <th scope="col" className="p-4 border border-green-800 text-sm uppercase">Visuelle Merkmale</th>
                <th scope="col" className="p-4 border border-green-800 text-sm uppercase">Technische Zugänglichkeit</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Primärwald (Terra Firme)</td>
                <td className="p-4 border text-slate-600">Jahrhundertealte Ceiba-Bäume, gefiltertes Licht, hohe Dichte.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Hohe Komplexität / Erfordert Träger</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Várzea (Überschwemmungswald)</td>
                <td className="p-4 border text-slate-600">Wasserspiegelungen, aquatische Vegetation, exotische Vögel.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Flusszugang / Scouting-Boote</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Schwarz- und Weißwasserflüsse</td>
                <td className="p-4 border text-slate-600">Farbkontraste, weite Horizonte, weiße Sandstrände.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Mittel / Drehplattformen</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Grenzarchitektur</td>
                <td className="p-4 border text-slate-600">Lokale Märkte, Docks, urbane Dschungel-Ästhetik.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Niedrig / Volle Konnektivität</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="bg-slate-900 p-10 rounded-3xl text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-6 text-green-400 font-mono tracking-tighter">Exklusiver Zugang</h2>
          <p className="text-slate-300 text-lg mb-6 leading-relaxed">
            Wir verwalten exklusiv ein <strong>Privatreservat</strong> bei Leticia. Dies ermöglicht Dreharbeiten in unberührter Dschungelumgebung mit der für Filmproduktionen erforderlichen Sicherheit und Privatsphäre.
          </p>
          <ul className="space-y-3 border-t border-slate-700 pt-6">
            <li className="flex items-center gap-2 text-sm text-green-300">✓ Ausgestattete Baumhäuser.</li>
            <li className="flex items-center gap-2 text-sm text-green-300">✓ Kontrollierte Perimetersicherheit.</li>
            <li className="flex items-center gap-2 text-sm text-green-300">✓ Ladestationen und Basislager.</li>
          </ul>
        </div>
        <div>
          <h3 className="text-3xl font-bold mb-6 text-slate-400">Technisches Scouting & Vorbereitung</h3>
          <p className="text-slate-500 mb-6">
            Wir machen nicht nur Fotos. Wir liefern detaillierte Berichte inklusive <strong>GPS-Koordinaten</strong> und Machbarkeitsanalysen für Streaming oder Satellitenkommunikation (Starlink).
          </p>
          <div className="border-l-4 border-green-600 pl-6 py-2 italic text-slate-500">
            &quot;Wir verwandeln wilden Dschungel in ein kontrolliertes Filmset.&quot;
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