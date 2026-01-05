import React from 'react';
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from 'next/image';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Audiovisual Pre-production in the Amazon | Planning & Budgeting",
  description: "Technical pre-production services in Leticia. Script breakdown, safety planning, filming budgets, and tactical schedules for the jungle.",
  keywords: [
    "Amazon Pre-production", "Film planning Colombia", "Jungle production budgets",
    "Film safety Amazon", "Technical script breakdown", "Production management Leticia",
    "Audiovisual risk management", "Amazon shooting schedule"
  ],
  alternates: makeAlternates("preproduccion-tecnica", "en")
};

export default function PreproductionPageEN() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Audiovisual Pre-production and Planning",
    "name":"Audiovisual Pre-production and Planning",
    "description": "Consultancy and technical management prior to filming, focused on economic and operational feasibility in jungle environments.",  "provider": {
             "@id": `${siteUrl}/#organization` 
           },
           "mainEntityOfPage": {
             "@type": "WebPage",
             "@id": `${siteUrl}${hreflangRoutes["preproduccion-tecnica"].en}`
           }

  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How are filming costs calculated in the Amazon?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Budgets are based on location accessibility, crew size, and season (rainy vs. dry). We provide detailed breakdowns to optimize every resource at the triple border."
        }
      },
      {
        "@type": "Question",
        "name": "What safety protocols do you handle for the technical crew?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide emergency medical insurance, antivenom management, and the option for expert jungle paramedic accompaniment."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].en}`},
      { "@type": "ListItem", position: 2, name: "Audiovisual Pre-production Support", item: `${siteUrl}${hreflangRoutes["preproduccion-tecnica"].en}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Production Engineering</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Audiovisual <span className="text-green-700">Pre-production</span> Support
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          The jungle does not forgive improvisation. We design the technical roadmap to ensure your project is feasible and safe.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="tactical-planning" className="text-3xl font-bold mb-8 text-slate-400">Consultancy & Planning Services</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-green-900 text-white">
              <tr>
                <th scope="col" className="p-4 border border-green-800">Support Phase</th>
                <th scope="col" className="p-4 border border-green-800">Technical Deliverable</th>
                <th scope="col" className="p-4 border border-green-800">Project Impact</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Script Analysis</td>
                <td className="p-4 border text-slate-600">Detailed Breakdown</td>
                <td className="p-4 border text-slate-700 font-medium">Early detection of logistical challenges.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Budget Design</td>
                <td className="p-4 border text-slate-600">Top-sheet and detailed budget</td>
                <td className="p-4 border text-slate-700 font-medium">Total control of local investment.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Risk Management</td>
                <td className="p-4 border text-slate-600">Safety Matrix & Crisis Plan</td>
                <td className="p-4 border text-slate-700 font-medium">Security for crew and equipment.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Shooting Plan</td>
                <td className="p-4 border text-slate-600">Optimized Shooting Schedule</td>
                <td className="p-4 border text-slate-700 font-medium">Maximization of daylight and weather windows.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl text-slate-400 font-bold mb-6">Audiovisual Safety</h2>
          <p className="text-lg text-slate-500 mb-6">
            Pre-producing in the Amazon means anticipating biological and climatic factors. We integrate specific **Health and Safety (HSE)** protocols for tropical environments.
          </p>
          <div className="bg-slate-100 p-6 rounded-xl border-r-4 border-slate-900">
            <p className="text-sm italic">
              &quot;We reduce uncertainty. A professional pre-production breakdown saves up to 25% in cost overruns during jungle filming.&quot;
            </p>
          </div>
        </div>
        <div className="bg-slate-900 p-10 rounded-3xl text-white">
          <h3 className="text-2xl font-bold mb-6 text-green-400">Administrative Services</h3>
          <ul className="space-y-4 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="text-green-500">✓</span>
              <span>Local crew hiring and specialized insurance.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500">✓</span>
              <span>Partnerships with equipment vendors in Bogotá/Manaus.</span>
            </li>
          </ul>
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