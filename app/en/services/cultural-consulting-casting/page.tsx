import React from 'react';
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from 'next/image';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Cultural Consulting & Indigenous Casting in the Amazon | Go Mad",
  description: "Specialists in ethnographic casting and cultural protocols with Ticuna, Yukuna, Uitoto, Korubo, Cocama, and Yagua communities. Authenticity and ethics for Amazonian productions.",
  keywords: [
    "Indigenous casting Amazon",
    "Cultural consulting film",
    "Local talent Leticia",
    "Ticuna Yagua Cocama Yukuna Uitoto Korubo communities",
    "Ethnographic casting Colombia",
    "Indigenous cultural protocols",
    "Ethical audiovisual production",
    "Non-professional actors Amazon"
  ],
  alternates: makeAlternates("casting-cultura", "en")
};

export default function CastingPageEN() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Ethnographic Casting and Cultural Consulting",
    "name":"Casting and Cultural Consulting",
    "description": "Local talent casting and cultural protocol consulting with indigenous peoples of the Amazon basin.",
         "provider": {
         "@id": `${siteUrl}/#organization` 
       },
       "mainEntityOfPage": {
         "@type": "WebPage",
         "@id": `${siteUrl}${hreflangRoutes["casting-cultura"].en}`
       }

  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which indigenous groups does Go Mad Productions work with?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We maintain consolidated relationships and mutual respect with the Ticuna, Cocama, Yagua, Uitoto, Korubo, and Yukuna ethnicities, as well as communities in Brazil's Javari Valley (such as the Matis)."
        }
      },
      {
        "@type": "Question",
        "name": "What is inclusive and representative casting in the Amazon?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It is the process of selecting non-professional actors and local talent who accurately reflect the region's cultural identity, avoiding stereotypes while respecting the intellectual property of their traditions."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].en}`},
      { "@type": "ListItem", position: 2, name: "Cultural Consulting & Local Casting", item: `${siteUrl}${hreflangRoutes["casting-cultura"].en}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Identity & Audiovisual Ethics</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Cultural Consulting & <span className="text-green-700">Local Casting</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          We facilitate a respectful and authentic connection with the human heart of the Amazon, ensuring your production is culturally responsible and representative.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="ethnic-matrix" className="text-3xl text-slate-400 font-bold mb-8">Ethnic and Linguistic Representation Matrix</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-green-900 text-white">
              <tr>
                <th scope="col" className="p-4 border border-green-800">Ethnic Group</th>
                <th scope="col" className="p-4 border border-green-800">Main Location</th>
                <th scope="col" className="p-4 border border-green-800">Linguistic Domain</th>
                <th scope="col" className="p-4 border border-green-800">Filming Specialty</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Ticuna (Magüta)</td>
                <td className="p-4 border italic">Amazon River / Leticia</td>
                <td className="p-4 border">Ticuna / Spanish / Portuguese</td>
                <td className="p-4 border text-slate-600">Non-professional actors, crafts, jungle skills.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Yagua</td>
                <td className="p-4 border italic">Reserves near Leticia</td>
                <td className="p-4 border">Yagua / Spanish</td>
                <td className="p-4 border text-slate-600">Cultural demonstrations, traditional attire.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Cocama</td>
                <td className="p-4 border italic">Riverside zones / Puerto Nariño</td>
                <td className="p-4 border">Spanish / Cocama</td>
                <td className="p-4 border text-slate-600">Navigation, fishing, river logistics.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Yukuna</td>
                <td className="p-4 border italic">Caquetá / Mirití River</td>
                <td className="p-4 border">Spanish / Yukuna</td>
                <td className="p-4 border text-slate-600">Traditional dances, costumes, and masks.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Uitoto</td>
                <td className="p-4 border italic">La Chorrera</td>
                <td className="p-4 border">Spanish / Murui / Muinane</td>
                <td className="p-4 border text-slate-600">Ambil, Coca, Mambe, and Tobacco traditions.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Korubo</td>
                <td className="p-4 border italic">Javari Valley (Brazil)</td>
                <td className="p-4 border">Spanish / Korubo / Pano</td>
                <td className="p-4 border text-slate-600">Jungle survival and deep cultural knowledge.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Matis / Mayoruna</td>
                <td className="p-4 border italic">Javari Valley (Brazil)</td>
                <td className="p-4 border">Pano / Portuguese</td>
                <td className="p-4 border text-slate-600">Deep jungle documentary, expeditions.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-20 bg-slate-50 p-10 rounded-3xl border border-slate-200 shadow-inner">
        <div className="max-w-3xl">
          <h2 id="casting-process" className="text-3xl font-bold mb-6">Our Ethnographic Casting Process</h2>
          <p className="mb-8 text-lg">
            We don&apos;t just look for faces; we look for authentic stories and skills. Our local network provides access to talents outside conventional agencies.
          </p>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-700 text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-bold text-xl">Talent Scouting</h4>
                <p className="text-slate-600">Active search in remote communities and urban areas of Leticia and Tabatinga.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-700 text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-bold text-xl">Linguistic Mediation</h4>
                <p className="text-slate-600">Simultaneous translation and dialogue coaching in native languages for scripts.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-20">
        <h2 id="ethical-protocols" className="text-3xl text-slate-400 font-bold mb-6">Cultural Protocols & Filming Ethics</h2>
        <div className="bg-green-50 p-8 rounded-xl border-l-8 border-green-700">
          <p className="text-lg italic text-green-900 mb-4">
            &quot;The representation of the Amazon must move away from colonialist views. At Go Mad Productions, we ensure every frame respects the intangible heritage of the peoples.&quot;
          </p>
          <p className="text-slate-700">
            We operate under the principle of <strong>Free, Prior, and Informed Consent (FPIC)</strong>. We advise directors on costumes, rituals, and sacred locations to avoid cultural appropriation.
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