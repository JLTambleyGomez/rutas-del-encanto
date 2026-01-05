import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from 'next/image';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Drehgenehmigungen im Amazonas | Audiovisuelle Gesetzgebung & Drohnen",
  description: "Rechtliches Management für Dreharbeiten im Dreiländereck. Experten für Genehmigungen in Nationalparks und Zollabwicklung für Filmausrüstung in Leticia.",
  keywords: [
    "Drehgenehmigungen Amazonas", "Filmen Nationalparks Kolumbien", "Drohnen Registrierung Leticia",
    "Konsultation indigene Gemeinschaften", "Temporäre Einfuhr Filmequipment", "ATA-Carnet Kolumbien",
    "Drehgenehmigung Brasilien Amazonas", "Audiovisuelle Verfahren Peru", "Rechtlicher Fixer Amazonas"
  ],
  alternates: makeAlternates("permisos-legalidad", "de")
};

export default function PermisosPageDE() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Legal Production Support & Filming Permits",
    "name":"Filming Permits & Legal Management",
    "description": "Rechtliches Management für Dreharbeiten im Dreiländereck. Experten für Genehmigungen in Nationalparks und Zollabwicklung für Filmausrüstung in Leticia.",
      "provider": {
       "@id": `${siteUrl}/#organization` 
     },
     "mainEntityOfPage": {
       "@type": "WebPage",
       "@id": `${siteUrl}${hreflangRoutes["permisos-legalidad"].de}`
     },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Amazonas Genehmigungs-Katalog",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Drohnengenehmigungen Zivilluftfahrt" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Zustimmungen indigener Gemeinschaften" } }
      ]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Welche Vorschriften gelten für Drohnen an der Amazonasgrenze?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Es gilt die RAC 91 der Zivilluftfahrtbehörde in Kolumbien. Da es sich um ein Grenzgebiet handelt, koordinieren wir Flüge in Sperrgebieten mit der Amazon Air Group (GAAMA)."
        }
      },
      {
        "@type": "Question",
        "name": "Wie lange dauert die Bearbeitung einer Drehgenehmigung im Amazonas?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Je nach Zone kann es zwischen 15 und 45 Werktage dauern. Dreharbeiten in Nationalparks oder indigenen Gebieten erfordern zusätzliche Zeit für Konsultationsprotokolle."
        }
      },
      {
        "@type": "Question",
        "name": "Ist für Drohnen in Leticia eine spezielle Genehmigung erforderlich?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ja, als Grenzzone ist eine Registrierung bei der Zivilluftfahrtbehörde und gelegentlich eine Koordination mit der Luftwaffe erforderlich, falls über den Amazonas geflogen wird."
        }
      },
      {
        "@type": "Question",
        "name": "Was ist die 'Vorherige Konsultation' für audiovisuelle Dreharbeiten?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Dies ist der rechtliche und ethische Prozess der Abstimmung mit den traditionellen Autoritäten indigener Gebiete, um sicherzustellen, dass die Produktion heilige Stätten respektiert."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].de}`},
      { "@type": "ListItem", position: 2, name: "Drehgenehmigungen & Rechtliches Management", item: `${siteUrl}${hreflangRoutes["permisos-legalidad"].de}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Spezialisierte Rechtsdienstleistungen</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Drehgenehmigungen & <span className="text-green-700">Rechtliches Management</span> im Amazonas
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Wir garantieren die Rechtssicherheit Ihrer Produktion durch die Verwaltung von Lizenzen bei Regierungs-, Umwelt- und ethnischen Behörden in Kolumbien, Brasilien und Peru.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="process-guide-de" className="text-3xl text-slate-400 font-bold mb-8">Leitfaden für Zeiten und Verfahren</h2>
        <div className="overflow-x-auto shadow-xl rounded-xl">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-4 border">Art der Genehmigung</th>
                <th className="p-4 border">Regulierungsbehörde</th>
                <th className="p-4 border">Geschätzte Zeit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border font-bold">Drohnennutzung (UAV)</td>
                <td className="p-4 border italic">Zivilluftfahrt / Luftwaffe</td>
                <td className="p-4 border">5 - 20 Tage</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold">Dreharbeiten in Nationalparks</td>
                <td className="p-4 border italic">PNN Kolumbien / Umweltministerium</td>
                <td className="p-4 border">10 - 45 Tage</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold">Zutritt zu indigenen Gebieten</td>
                <td className="p-4 border italic">Traditionelle Autoritäten</td>
                <td className="p-4 border">Variabel (Konsultativ)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 bg-slate-50 p-10 rounded-3xl">
        <div>
          <h3 className="text-2xl font-bold mb-4">Zoll & Ausrüstung</h3>
          <p className="text-slate-600">
            Wir verwalten das <strong>ATA-Carnet</strong> für die vorübergehende Einfuhr von RED-, ARRI-Kameras und High-End-Optiken, um Verzögerungen am Flusshafen oder Flughafen zu vermeiden.
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-4">Versicherung & Haftung</h3>
          <p className="text-slate-600">
            Wir beraten beim Abschluss der Haftpflichtversicherungen, die vom Kulturministerium und lokalen Behörden für Dreharbeiten im öffentlichen Raum gefordert werden.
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