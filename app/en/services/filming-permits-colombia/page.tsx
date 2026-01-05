import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from 'next/image';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Filming Permits in the Amazon | Audiovisual Law & Drones",
  description: "Legal management for filming at the triple border. Experts in National Parks permits, indigenous prior consultation, and customs for film equipment in Leticia.",
  keywords: [
    "Amazon filming permits", "National Parks filming Colombia", "Drone registration Leticia",
    "Indigenous prior consultation", "Temporary import film gear", "ATA Carnet Colombia",
    "Brazil Amazon filming permit", "Peru jungle audiovisual procedures", "Amazon legal fixer"
  ],
  alternates: makeAlternates("permisos-legalidad", "en")
};

export default function PermisosPageEN() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Legal Production Support & Filming Permits",
    "name":"Filming Permits & Legal Management",
    "description": "Legal management for filming at the triple frontier. Experts in national parks permits, indigenous prior consultation, and customs for film equipment in Leticia.",
      "provider": {
       "@id": `${siteUrl}/#organization` 
     },
     "mainEntityOfPage": {
       "@type": "WebPage",
       "@id": `${siteUrl}${hreflangRoutes["permisos-legalidad"].en}`
     },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Amazon Permits Catalog",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Civil Aviation Drone Permits" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Indigenous Community Clearances" } }
      ]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What regulations govern drones on the Amazon border?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It is governed by RAC 91 of the Civil Aeronautics in Colombia. Being a border zone, we coordinate with the Amazon Air Group (GAAMA) for flights in restricted areas."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to process a filming permit in the Amazon?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Depending on the zone, it can take between 15 and 45 business days. Shoots in National Natural Parks or indigenous territories require additional time for consultation protocols and environmental clearances."
        }
      },
      {
        "@type": "Question",
        "name": "Is a special permit required for drones in Leticia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, as it is a border zone, registration with Civil Aeronautics is required and, occasionally, coordination with the Colombian Air Force and Coast Guard if flying over the Amazon River."
        }
      },
      {
        "@type": "Question",
        "name": "What is 'Prior Consultation' for audiovisual shoots?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It is the legal and ethical process of reaching an agreement with the traditional authorities of indigenous reserves to ensure the production respects their sacred sites and traditions."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].en}`},
      { "@type": "ListItem", position: 2, name: "Filming Permits & Legal Management", item: `${siteUrl}${hreflangRoutes["permisos-legalidad"].en}` }
    ]
  };

  return (
    <article className="max-w-5xl mx-auto px-6 py-16 text-slate-800 leading-relaxed">
      <div className="fixed inset-0 -z-10 h-screen w-full overflow-hidden">
        <Image
          src="/filming.jpg"
          alt="Amazon Background Go Mad"
          fill
          priority
          className="object-cover opacity-20 select-none pointer-events-none"
          quality={85}
        />
      </div>

      <header className="mb-16 border-b pb-10">
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Specialized Legal Services</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Filming Permits & <span className="text-green-700">Legal Management</span> in the Amazon
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          We guarantee the legal certainty of your production by managing licenses with government, environmental, and ethnic authorities in Colombia, Brazil, and Peru.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="process-guide" className="text-3xl text-slate-400 font-bold mb-8">Timeline & Procedures Guide</h2>
        <div className="overflow-x-auto shadow-xl rounded-xl">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-4 border">Permit Type</th>
                <th className="p-4 border">Regulatory Body</th>
                <th className="p-4 border">Estimated Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border font-bold">Drone Usage (UAV)</td>
                <td className="p-4 border italic">Civil Aviation / Air Force</td>
                <td className="p-4 border">5 - 20 days</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold">National Park Filming</td>
                <td className="p-4 border italic">PNN Colombia / MinAmbiente</td>
                <td className="p-4 border">10 - 45 days</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold">Indigenous Territory Entry</td>
                <td className="p-4 border italic">Traditional Authorities / MinInterior</td>
                <td className="p-4 border">Variable (Consultative)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 bg-slate-50 p-10 rounded-3xl">
        <div>
          <h3 className="text-2xl font-bold mb-4">Customs & Equipment</h3>
          <p className="text-slate-600">
            We manage the <strong>ATA Carnet</strong> for the temporary admission of RED, ARRI cameras, and high-end optics, preventing delays at the Leticia river port or Vásquez Cobo airport.
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-4">Insurance & Liability</h3>
          <p className="text-slate-600">
            We advise on contracting the civil liability policies required by the Ministry of Culture and local entities for filming in public spaces.
          </p>
        </div>
      </section>

      <section className="border-t pt-12">
        <h2 className="text-3xl text-slate-400 font-bold mb-8 text-center">Frequently Asked Questions</h2>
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