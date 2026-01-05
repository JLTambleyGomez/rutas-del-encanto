import Image from "next/image";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Locations & Scouting in the Amazon | Private Reserves & Virgin Jungle",
  description: "Professional scouting services in Leticia and the triple border. Exclusive access to primary rainforest, treehouses, blackwater rivers, and local communities.",
  keywords: [
    "Amazon Scouting", "Filming locations Leticia", "Film locations Amazon rainforest",
    "Primary jungle locations", "Technical audiovisual scouting", "Nature reserve for filming",
    "Cross-border locations", "Go Mad Productions scouting"
  ],
  alternates: makeAlternates("locaciones-scouting", "en")
};

export default function ScoutingPageEN() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Location Scouting and Management",
    "name":"Location Scouting and Management",
    "description": "Excusive location scouting and management for film, television, and photography productions in the Amazon region.",
      "provider": {
       "@id": `${siteUrl}/#organization` 
     },
     "mainEntityOfPage": {
       "@type": "WebPage",
       "@id": `${siteUrl}${hreflangRoutes["locaciones-scouting"].en}`
     }
     };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Does Go Mad Productions have private locations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we have exclusive access to a private reserve with preserved primary jungle, including pristine trails and treehouse structures ideal for high-end productions."
        }
      },
      {
        "@type": "Question",
        "name": "What does a technical scouting service include?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Solar path assessment (golden hour), accessibility for heavy equipment, power availability, connectivity, and terrain risk analysis."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].en}`},
      { "@type": "ListItem", position: 2, name: "Location Management & Professional Scouting", item: `${siteUrl}${hreflangRoutes["locaciones-scouting"].en}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Exploration & Space Management</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Location Management & <span className="text-green-700">Professional Scouting</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          From impenetrable primary jungles to the colonial architecture of the triple border. We find the perfect stage for your story, ensuring technical and logistical feasibility.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="location-matrix" className="text-3xl font-bold mb-8 text-slate-400">Ecosystems & Scenery Catalog</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-green-900 text-white">
              <tr>
                <th scope="col" className="p-4 border border-green-800 text-sm uppercase">Ecosystem Type</th>
                <th scope="col" className="p-4 border border-green-800 text-sm uppercase">Visual Features</th>
                <th scope="col" className="p-4 border border-green-800 text-sm uppercase">Technical Accessibility</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Primary Jungle (Terra Firme)</td>
                <td className="p-4 border text-slate-600">Century-old Ceiba trees, dappled light, high density.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">High Complexity / Requires Porters</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Várzea (Flooded Forest)</td>
                <td className="p-4 border text-slate-600">Water mirrors, aquatic vegetation, exotic birds.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Fluvial Access / Scouting Boats</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Black & White Water Rivers</td>
                <td className="p-4 border text-slate-600">Chromatic contrasts, wide horizons, white sand beaches.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Medium / Filming Platforms</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Border Architecture</td>
                <td className="p-4 border text-slate-600">Local markets, docks, urban jungle aesthetics.</td>
                <td className="p-4 border text-slate-700 font-medium font-mono text-xs">Low / Full Connectivity</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="bg-slate-900 p-10 rounded-3xl text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-6 text-green-400 font-mono tracking-tighter">Exclusive Access</h2>
          <p className="text-slate-300 text-lg mb-6 leading-relaxed">
            We hold exclusive management of a <strong>private reserve</strong> near Leticia. This allows filming in virgin jungle environments with the safety and privacy a film production requires, without external interference.
          </p>
          <ul className="space-y-3 border-t border-slate-700 pt-6">
            <li className="flex items-center gap-2 text-sm text-green-300">✓ Fully equipped treehouses.</li>
            <li className="flex items-center gap-2 text-sm text-green-300">✓ Controlled perimeter security.</li>
            <li className="flex items-center gap-2 text-sm text-green-300">✓ Charging stations and base camp.</li>
          </ul>
        </div>
        <div>
          <h3 className="text-3xl font-bold mb-6 text-slate-400">Technical Scouting & Advanced Prep</h3>
          <p className="text-slate-500 mb-6">
            We don&apos;t just take photos. We deliver detailed reports including <strong>GPS coordinates</strong> and feasibility for streaming or satellite communication (Starlink).
          </p>
          <div className="border-l-4 border-green-600 pl-6 py-2 italic text-slate-500">
            &quot;We transform the wild jungle into a controlled production set.&quot;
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