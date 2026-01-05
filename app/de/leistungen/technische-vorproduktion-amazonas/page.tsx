import React from 'react';
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from 'next/image';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Audiovisuelle Vorproduktion im Amazonas | Planung & Budgets",
  description: "Technische Vorproduktion in Leticia. Drehbuch-Breakdown, Sicherheitsplanung, Kalkulationen und taktische Zeitpläne für den Dschungel.",
  keywords: [
    "Amazonas Vorproduktion", "Drehplanung Kolumbien", "Produktionsbudgets Dschungel",
    "Sicherheit am Set Amazonas", "Technisches Drehbuch-Breakdown", "Production Management Leticia",
    "Risikomanagement Film", "Amazonas Drehplan"
  ],
  alternates: makeAlternates("preproduccion-tecnica", "de")
};

export default function PreproductionPageDE() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Audiovisual Pre-production and Planning",
    "name":"Audiovisual Pre-production and Planning",
    "description": "Beratung und technisches Management vor dem Dreh, konzentriert auf wirtschaftliche und operative Machbarkeit in Dschungelumgebungen.",  
     "provider": {
             "@id": `${siteUrl}/#organization` 
           },
           "mainEntityOfPage": {
             "@type": "WebPage",
             "@id": `${siteUrl}${hreflangRoutes["preproduccion-tecnica"].de}`
           }
    
    };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Wie werden die Drehkosten im Amazonas berechnet?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Die Budgets basieren auf der Zugänglichkeit der Drehorte, der Crew-Größe und der Jahreszeit (Regen- vs. Trockenzeit). Wir erstellen detaillierte Breakdowns, um Ressourcen im Dreiländereck zu optimieren."
        }
      },
      {
        "@type": "Question",
        "name": "Welche Sicherheitsprotokolle gibt es für das technische Team?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wir bieten Notfall-Krankenversicherungen, Management von Gegengiften und die Begleitung durch erfahrene Dschungel-Sanitäter an."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].de}`},
      { "@type": "ListItem", position: 2, name: "Audiovisuelle Vorproduktions-Unterstützung", item: `${siteUrl}${hreflangRoutes["preproduccion-tecnica"].de}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Produktionstechnik</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Audiovisuelle <span className="text-green-700">Vorproduktion</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Der Dschungel verzeiht keine Improvisation. Wir entwerfen den technischen Fahrplan, damit Ihr Projekt machbar und sicher ist.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="tactical-planning-de" className="text-3xl font-bold mb-8 text-slate-400">Beratungs- und Planungsleistungen</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-green-900 text-white">
              <tr>
                <th scope="col" className="p-4 border border-green-800">Support-Phase</th>
                <th scope="col" className="p-4 border border-green-800">Technisches Ergebnis</th>
                <th scope="col" className="p-4 border border-green-800">Projektauswirkung</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Drehbuchanalyse</td>
                <td className="p-4 border text-slate-600">Detailliertes Breakdown</td>
                <td className="p-4 border text-slate-700 font-medium">Frühzeitige Erkennung logistischer Herausforderungen.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Budgetplanung</td>
                <td className="p-4 border text-slate-600">Top-Sheet und Detailbudget</td>
                <td className="p-4 border text-slate-700 font-medium">Vollständige Kontrolle über lokale Investitionen.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Risikomanagement</td>
                <td className="p-4 border text-slate-600">Sicherheitsmatrix & Krisenplan</td>
                <td className="p-4 border text-slate-700 font-medium">Sicherheit für Crew und Equipment.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Drehplan</td>
                <td className="p-4 border text-slate-600">Optimierter Shooting Schedule</td>
                <td className="p-4 border text-slate-700 font-medium">Maximierung von Lichtstunden und Wetterfenstern.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl text-slate-400 font-bold mb-6">Set-Sicherheit (Safety)</h2>
          <p className="text-lg text-slate-500 mb-6">
            Vorproduktion im Amazonas bedeutet, biologische und klimatische Faktoren vorauszusehen. Wir integrieren spezifische Arbeitsschutzprotokolle (HSE) für tropische Umgebungen.
          </p>
          <div className="bg-slate-100 p-6 rounded-xl border-r-4 border-slate-900">
            <p className="text-sm italic">
              &quot;Wir reduzieren Unsicherheit. Ein professionelles Pre-production Breakdown spart bis zu 25 % an Mehrkosten während der Dreharbeiten.&quot;
            </p>
          </div>
        </div>
        <div className="bg-slate-900 p-10 rounded-3xl text-white">
          <h3 className="text-2xl font-bold mb-6 text-green-400">Administrative Dienste</h3>
          <ul className="space-y-4 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="text-green-500">✓</span>
              <span>Anwerbung lokaler Crew und Spezialversicherungen.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500">✓</span>
              <span>Partnerschaften mit Equipment-Verleih in Bogotá/Manaus.</span>
            </li>
          </ul>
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