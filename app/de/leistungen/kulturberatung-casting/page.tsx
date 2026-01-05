import React from 'react';
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from 'next/image';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Kulturberatung & Indigenes Casting im Amazonas | Go Mad",
  description: "Spezialisten für ethnographisches Casting und Kulturprotokolle mit Ticuna, Yukuna, Uitoto, Korubo, Cocama und Yagua. Authentizität und Ethik im Amazonas.",
  keywords: [
    "Indigenes Casting Amazonas",
    "Kulturberatung Filmproduktion",
    "Lokales Talent Leticia",
    "Ticuna Yagua Cocama Yukuna Uitoto Korubo Gemeinschaften",
    "Ethnographisches Casting Kolumbien",
    "Indigene Kulturprotokolle",
    "Ethische audiovisuelle Produktion",
    "Laien-Schauspieler Amazonas"
  ],
  alternates: makeAlternates("casting-cultura", "de")
};

export default function CastingPageDE() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Ethnographic Casting and Cultural Consulting",
    "name":"Ethnographisches Casting und Kulturberatung",
    "description": "Casting lokaler Talente und Beratung zu Kulturprotokollen mit indigenen Völkern des Amazonasbeckens.",
    "provider": {
           "@id": `${siteUrl}/#organization` 
         },
         "mainEntityOfPage": {
           "@type": "WebPage",
           "@id": `${siteUrl}${hreflangRoutes["casting-cultura"].de}`
         }
   };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Mit welchen indigenen Ethnien arbeitet Go Mad Productions zusammen?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wir pflegen gefestigte Beziehungen und gegenseitigen Respekt mit den Ethnien der Ticuna, Cocama, Yagua, Uitoto, Korubo, Yukuna sowie Gemeinschaften im Javari-Tal in Brasilien (wie den Matis)."
        }
      },
      {
        "@type": "Question",
        "name": "Was bedeutet inklusives und repräsentatives Casting im Amazonas?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Es ist der Prozess der Auswahl von Laiendarstellern und lokalen Talenten, die die kulturelle Identität der Region präzise widerspiegeln, Stereotypen vermeiden und das geistige Eigentum ihrer Traditionen respektieren."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].de}`},
      { "@type": "ListItem", position: 2, name: "Kulturberatung & Lokales Casting", item: `${siteUrl}${hreflangRoutes["casting-cultura"].de}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Identität & Audiovisuelle Ethik</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Kulturberatung & <span className="text-green-700">Lokales Casting</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Wir ermöglichen eine respektvolle und authentische Verbindung zum menschlichen Herzen des Amazonas und stellen sicher, dass Ihre Produktion kulturell verantwortlich und repräsentativ ist.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="etno-matrix" className="text-3xl text-slate-400 font-bold mb-8">Matrix der ethnischen und linguistischen Repräsentation</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-green-900 text-white">
              <tr>
                <th scope="col" className="p-4 border border-green-800">Ethnische Gruppe</th>
                <th scope="col" className="p-4 border border-green-800">Hauptstandort</th>
                <th scope="col" className="p-4 border border-green-800">Sprachbereich</th>
                <th scope="col" className="p-4 border border-green-800">Dreh-Spezialisierung</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Ticuna (Magüta)</td>
                <td className="p-4 border italic">Amazonas / Leticia</td>
                <td className="p-4 border">Ticuna / Spanisch / Portugiesisch</td>
                <td className="p-4 border text-slate-600">Laiendarsteller, Kunsthandwerk, Dschungelszenen.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Yagua</td>
                <td className="p-4 border italic">Reservate nahe Leticia</td>
                <td className="p-4 border">Yagua / Spanisch</td>
                <td className="p-4 border text-slate-600">Kulturelle Darbietungen, traditionelle Kleidung.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Cocama</td>
                <td className="p-4 border italic">Uferzonen / Puerto Nariño</td>
                <td className="p-4 border">Spanisch / Cocama</td>
                <td className="p-4 border text-slate-600">Navigation, Fischerei, Flusslogistik.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Yukuna</td>
                <td className="p-4 border italic">Caquetá / Mirití-Fluss</td>
                <td className="p-4 border">Spanisch / Yukuna</td>
                <td className="p-4 border text-slate-600">Traditionelle Tänze, Kostüme und Masken.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Uitoto</td>
                <td className="p-4 border italic">La Chorrera</td>
                <td className="p-4 border">Spanisch / Murui / Muinane</td>
                <td className="p-4 border text-slate-600">Ambil-, Coca-, Mambe- und Tabaktraditionen.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Korubo</td>
                <td className="p-4 border italic">Javari-Tal (Brasilien)</td>
                <td className="p-4 border">Spanisch / Korubo / Pano</td>
                <td className="p-4 border text-slate-600">Dschungelüberleben und tiefes kulturelles Wissen.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Matis / Mayoruna</td>
                <td className="p-4 border italic">Javari-Tal (Brasilien)</td>
                <td className="p-4 border">Pano / Portugiesisch</td>
                <td className="p-4 border text-slate-600">Tiefdschungel-Dokumentationen, Expeditionen.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-20 bg-slate-50 p-10 rounded-3xl border border-slate-200 shadow-inner">
        <div className="max-w-3xl">
          <h2 id="casting-prozess" className="text-3xl font-bold mb-6">Unser ethnographisches Casting-Verfahren</h2>
          <p className="mb-8 text-lg">
            Wir suchen nicht nur Gesichter, sondern authentische Geschichten und Fähigkeiten. Unser lokales Netzwerk ermöglicht den Zugang zu Talenten außerhalb konventioneller Agenturen.
          </p>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-700 text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-bold text-xl">Talentsuche (Scouting)</h4>
                <p className="text-slate-600">Aktive Suche in entlegenen Gemeinschaften und städtischen Gebieten von Leticia und Tabatinga.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-700 text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-bold text-xl">Sprachliche Vermittlung</h4>
                <p className="text-slate-600">Simultanübersetzung und Beratung bei Dialogen in Landessprachen für Drehbücher.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-20">
        <h2 id="ethik-protokolle" className="text-3xl text-slate-400 font-bold mb-6">Kulturprotokolle & Drehethik</h2>
        <div className="bg-green-50 p-8 rounded-xl border-l-8 border-green-700">
          <p className="text-lg italic text-green-900 mb-4">
            &quot;Die Darstellung des Amazonas muss sich von kolonialistischen Sichtweisen distanzieren. Wir stellen sicher, dass jedes Bild das immaterielle Erbe der Völker respektiert.&quot;
          </p>
          <p className="text-slate-700">
            Wir arbeiten nach dem Prinzip der <strong>freien, vorherigen und informierten Zustimmung (FPIC)</strong>. Wir beraten Regisseure bei Kostümen, Ritualen und heiligen Orten, um kulturelle Aneignung zu vermeiden.
          </p>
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