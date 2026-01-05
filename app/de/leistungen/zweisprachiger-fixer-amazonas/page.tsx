import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from "next/image";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Amazonas Fixer | Field Producer & Zweisprachiges Team",
  description: "Mehrsprachige lokale Fixer in Leticia (Spanisch, Englisch, Deutsch, Serbisch, Portugiesisch). Experten für Feldlogistik, Übersetzung und Kulturvermittlung im Dschungel.",
  keywords: [
    "Amazonas Fixer", "Field Producer Leticia", "Audiovisueller Übersetzer Amazonas",
    "Zweisprachiger Fixer Kolumbien", "Grenzüberschreitende Produktion", "Lokal Fixer Brasilien Peru",
    "Produktionskoordinator Dschungel", "Übersetzung Deutsch Serbisch Spanisch"
  ],
  alternates: makeAlternates("fixer-bilingue", "de")
};

export default function FixerPageDE() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Professional Fixer and Production Support",
    "name":"Professional Fixer and Production Support",
    "description": "Professionelle Fixer-Dienste und mehrsprachige Übersetzung für internationale Produktionen im Amazonasbecken.",
    "provider": {
      "@id": `${siteUrl}/#organization` 
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteUrl}${hreflangRoutes["fixer-bilingue"].de}`
    } };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Welche Sprachen spricht das Team von Go Mad Productions?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Unser Team ist polyglott und beherrscht Spanisch, Englisch, Deutsch, Serbisch und Portugiesisch auf professionellem Niveau, ergänzt durch Vermittlung in lokalen indigenen Sprachen."
        }
      },
      {
        "@type": "Question",
        "name": "Was sind die Aufgaben eines Fixers im Amazonas-Regenwald?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ein Fixer fungiert als lokaler Produzent und kümmert sich um alles, von der Übersetzung und Sicherheit bis hin zur Lösung logistischer Probleme, schnellen Genehmigungen und dem Kontakt zu Gemeinden."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].de}`},
      { "@type": "ListItem", position: 2, name: "Professioneller Fixer & Zweisprachiges Team", item: `${siteUrl}${hreflangRoutes["fixer-bilingue"].de}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Mehrsprachiger Support vor Ort</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Professioneller Fixer & <span className="text-green-700">Zweisprachiges Team</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Wir sind das entscheidende Bindeglied zwischen Ihrer kreativen Vision und der komplexen Realität des Amazonas-Gebiets. Reibungslose Kommunikation in fünf Sprachen.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="sprachen-tabelle" className="text-3xl text-slate-400 font-bold mb-8">Sprach- & Regional-Support-Matrix</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-4 border">Sprache</th>
                <th scope="col" className="p-4 border">Support-Level</th>
                <th scope="col" className="p-4 border">Anwendung beim Dreh</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border font-bold">Spanisch / Portugiesisch</td>
                <td className="p-4 border">Muttersprachler / Zweisprachig</td>
                <td className="p-4 border text-slate-600">Lokale Verhandlungen in Kolumbien, Brasilien und Peru.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold">Englisch / Deutsch</td>
                <td className="p-4 border">Verhandlungssicher</td>
                <td className="p-4 border text-slate-600">Direkte Schnittstelle zu Regisseuren und Agenturen aus Europa und den USA.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold">Serbisch</td>
                <td className="p-4 border">Muttersprachler</td>
                <td className="p-4 border text-slate-600">Exklusiver Support für osteuropäische Produktionen.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold">Lokale Sprachen</td>
                <td className="p-4 border">Kulturelle Vermittlung</td>
                <td className="p-4 border text-slate-600">Übersetzung ethischer und technischer Konzepte mit Gemeinden.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-green-900 text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-bold mb-6 text-green-400">Viel mehr als nur Übersetzung</h2>
          <p className="mb-6 text-slate-300">
            Im Dschungel ist ein Fixer nicht nur ein Übersetzer. Er kennt den Puls des Flusses, die Launen der Wolken und die Hierarchien jedes Hafens.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 italic">
              <span className="text-green-400 font-bold">»</span> Problemlösung in Echtzeit (Krisenmanagement).
            </li>
            <li className="flex items-center gap-3 italic">
              <span className="text-green-400 font-bold">»</span> Sicherheits- und Gesundheitsmanagement im tiefen Urwald.
            </li>
            <li className="flex items-center gap-3 italic">
              <span className="text-green-400 font-bold">»</span> Location Scouting basierend auf ästhetischen Anforderungen.
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl text-slate-400 font-bold mb-4">Grenzüberschreitende Expertise</h3>
          <p className="text-lg text-slate-500">
            Unsere Basis in Leticia ermöglicht es uns, mit der gleichen Agilität in <strong>Tabatinga (Brasilien)</strong> und <strong>Santa Rosa (Peru)</strong> zu agieren. Wir kennen die feinen rechtlichen und kulturellen Unterschiede jeder Seite der Grenze.
          </p>
        </div>
      </section>

      <section className="border-t pt-12">
        <h2 className="text-3xl text-slate-400 font-bold mb-8 text-center">FAQ: Feldproduktion</h2>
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