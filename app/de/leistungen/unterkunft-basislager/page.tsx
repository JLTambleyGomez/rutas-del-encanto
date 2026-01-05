import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';
import Image from "next/image";

export const metadata: Metadata = {
  title: "Unterkunft & Basislager im Amazonas | Feldlogistik",
  description: "Unterkunftsmanagement für Filmcrews in Leticia und im tiefen Dschungel. Basislager mit Strom, Starlink und Catering an abgelegenen Orten.",
  keywords: [
    "Unterkunft Filmcrew Amazonas", "Basislager Dschungel", "Hotels Leticia Crews",
    "Produktionslager", "Audiovisuelles Catering Amazonas", "Logistik Aufenthalt Leticia",
    "Glamping Filmproduktion", "Technisches Hosting Amazonas"
  ],
  alternates: makeAlternates("alojamiento-basecamp", "de")
};

export default function UnterkunftPageDE() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Base Camp Management",
    "serviceType": "Production Housing and Base Camp Management",
    "description": "Unterkunftslösungen und Management von Basislagern für audiovisuelle Produktionsteams in entlegenen Regionen.",
    "provider": {
    "@id": `${siteUrl}/#organization` 
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${siteUrl}${hreflangRoutes["alojamiento-basecamp"].de}`
  }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Wie garantieren Sie Konnektivität in tiefen Dschungel-Camps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wir nutzen hochmobile Starlink-Terminals, um stabiles Breitband-Internet zu gewährleisten. Dies ermöglicht das Versenden von Proxys, die Kommunikation mit der Produktion und Echtzeit-Streaming von jedem Punkt im Amazonas aus."
        }
      },
      {
        "@type": "Question",
        "name": "Welche Gesundheitsmaßnahmen werden in den Basislagern umgesetzt?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Unsere Lager verfügen über gefiltertes Trinkwasser, Abfallmanagement und Personal, das in Erster Hilfe für Wildnisgebiete geschult ist."
        }
      },
      {
        "@type": "Question",
        "name": "Ist es möglich, spezielle Diäten an abgelegenen Orten zu berücksichtigen?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ja, unser Catering-Service vor Ort ist darauf ausgelegt, internationale Ernährungsanforderungen (vegan, glutenfrei usw.) zu erfüllen."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].de}` },
      { "@type": "ListItem", position: 2, name: "Unterkunft & Support", item: `${siteUrl}${hreflangRoutes["alojamiento-basecamp"].de}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Wohlbefinden & Einsatzbereitschaft</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Unterkunft & <span className="text-green-700">Support vor Ort</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Wir sorgen dafür, dass Ihr Team unter optimalen Bedingungen ruht und arbeitet, egal wie tief die Location im Dschungel liegt.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="unterkunftslösungen" className="text-3xl font-bold mb-8 text-slate-400">Unterkunftslösungen für Crews</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-4 border">Service-Level</th>
                <th scope="col" className="p-4 border">Taktische Infrastruktur</th>
                <th scope="col" className="p-4 border">Empfohlene Kapazität</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Hotels in Leticia</td>
                <td className="p-4 border text-slate-600">Klimaanlage, Highspeed-WLAN, Besprechungsräume für Dailies.</td>
                <td className="p-4 border font-medium">Große Crews (20-50 Pax)</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Strategische Eco-Lodges</td>
                <td className="p-4 border text-slate-600">Nah an Fluss-Locations, Balance zwischen Komfort und Natur.</td>
                <td className="p-4 border font-medium">Technische Teams (10-20 Pax)</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Basislager (Urwald)</td>
                <td className="p-4 border text-slate-600">Technische Zelte, Ladestationen, Abfallentsorgung.</td>
                <td className="p-4 border font-medium">Kleine Einheiten / Dokumentarfilm</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Baumhäuser</td>
                <td className="p-4 border text-slate-600">Immersives Erlebnis in unserem privaten Reservat.</td>
                <td className="p-4 border font-medium">Talent / VIP / Regie</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-green-50 p-10 rounded-3xl border border-green-100 shadow-sm">
          <h2 className="text-3xl font-bold mb-6 text-green-900">Basislager-Management</h2>
          <p className="text-slate-700 mb-6">
            Wir installieren temporäre Infrastrukturen, damit das Set effizient bleibt. Es geht nicht nur ums Schlafen, sondern um ein funktionales Operationszentrum mitten im Nirgendwo.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-2 font-semibold">
              <span className="text-green-600 font-black">✔</span> Energieversorgung durch Generatoren.
            </li>
            <li className="flex items-center gap-2 font-semibold">
              <span className="text-green-600 font-black">✔</span> Satellitenverbindung (Starlink) für Streaming.
            </li>
            <li className="flex items-center gap-2 font-semibold">
              <span className="text-green-600 font-black">✔</span> Hydrationszonen und spezialisiertes Catering.
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl font-bold mb-4 text-slate-400 italic">&quot;Eine Crew, die gut schläft, dreht besser.&quot;</h3>
          <p className="text-lg text-slate-500">
            Bei <strong>Go Mad Productions</strong> wissen wir, dass der Amazonas anstrengend sein kann. Unsere Logistik umfasst biologische Risikominderung (Moskitonetze, Desinfektion) und eine ausgewogene Ernährung.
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