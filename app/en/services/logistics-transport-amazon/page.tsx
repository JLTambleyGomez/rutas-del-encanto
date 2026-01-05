import Image from "next/image";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Audiovisual Logistics & Transport in the Amazon | Go Mad",
  description: "Film equipment transport, production boats, and supply logistics in Leticia. Experts in fluvial and land mobility within the jungle.",
  keywords: [
    "Amazon river transport", "Jungle production logistics", "Film equipment transport Leticia",
    "Cross-border mobility Amazon", "Production boats", "Cold chain logistics Amazon",
    "B2B logistics Leticia", "Production catering and supplies"
  ],
  alternates: makeAlternates("logistica-transporte", "en")
};

export default function LogisticsPageEN() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Production Logistics and Transport",
    "name":"Production Logistics and Transport",
    "description": "Comprehensive fluvial and land transport services and supply management for production crews in the Amazon.",
  "provider": {
      "@id": `${siteUrl}/#organization`
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteUrl}${hreflangRoutes["logistica-transporte"].en}`
    } };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do you transport delicate equipment (cameras/lights) by river?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We ensure professional handling of your gear across various transport modes, guaranteeing optimal treatment for its safety."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide cold chain logistics for catering?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we guarantee crew food safety through refrigeration logistics for supplies in remote locations, ensuring high-quality hydration and nutrition."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].en}`},
      { "@type": "ListItem", position: 2, name: "Production Logistics & Fluvial Transport", item: `${siteUrl}${hreflangRoutes["logistica-transporte"].en}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Operational Muscle in the Jungle</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Production Logistics & <span className="text-green-700">Fluvial Transport</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          We turn the Amazon&apos;s geographical challenges into efficient routes. We mobilize personnel, technical gear, and supplies with full responsibility.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="mobility-matrix" className="text-3xl text-slate-400 font-bold mb-8">Mobility & Capacity Matrix</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-4 border">Vehicle Type</th>
                <th scope="col" className="p-4 border">Capacity / Use</th>
                <th scope="col" className="p-4 border">Ideal for...</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Speedboats (200HP+ Engines)</td>
                <td className="p-4 border italic text-slate-600">8 - 14 passengers + Light gear</td>
                <td className="p-4 border">Rapid Crew movements and Scouting.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Cargo Boats (Flat Platform)</td>
                <td className="p-4 border italic text-slate-600">Up to 5 tons</td>
                <td className="p-4 border">Lighting kits, generators, grip, and sets.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Peque-Peque (Shallow Draft)</td>
                <td className="p-4 border italic text-slate-600">4 passengers</td>
                <td className="p-4 border">Access to narrow creeks and flooded forest.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">4x4 Trucks (Leticia)</td>
                <td className="p-4 border italic text-slate-600">5 passengers</td>
                <td className="p-4 border">Urban logistics and Leticia-Tarapacá road.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-3xl font-bold mb-6 text-slate-400">Supply Management & Base Camp</h2>
          <p className="text-lg text-slate-500 mb-6">
            Keeping a production crew operational in the jungle requires an uninterrupted supply chain. We manage everything from fuel for generators to hydration stations.
          </p>
          <ul className="space-y-4 font-semibold text-green-800">
            <li>• Specialized catering (international diets).</li>
            <li>• Waste management and bio-protocols.</li>
            <li>• Secure equipment storage.</li>
          </ul>
        </div>
        <div className="bg-green-50 p-10 rounded-3xl border border-green-100 flex items-center shadow-lg">
          <div>
            <h3 className="text-2xl font-bold mb-4">Cross-Border Logistics</h3>
            <p className="text-slate-700 italic">
              &quot;We operate at the vertex of three countries. Our logistics include fluvial customs clearance between Leticia (Colombia), Tabatinga (Brazil), and Santa Rosa (Peru), ensuring technical teams are not delayed by migration paperwork.&quot;
            </p>
          </div>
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