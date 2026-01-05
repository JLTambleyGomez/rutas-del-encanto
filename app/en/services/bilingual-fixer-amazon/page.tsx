import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from "next/image";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Amazon Fixer | Field Producer & Bilingual Crew",
  description: "Multilingual local fixers in Leticia (Spanish, English, German, Serbian, Portuguese). Experts in field logistics, translation, and cultural mediation in the jungle.",
  keywords: [
    "Amazon Fixer", "Field producer Leticia", "Audiovisual translator Amazon",
    "Bilingual fixer Colombia", "Cross-border production", "Local fixer Brazil Peru",
    "Jungle production coordinator", "German Serbian Spanish translation"
  ],
  alternates: makeAlternates("fixer-bilingue", "en")
};

export default function FixerPageEN() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Professional Fixer and Production Support",
    "name":"Professional Fixer and Production Support",
    "description": "Professional fixer services and multilingual translation for international productions in the Amazon basin.",
    "provider": {
    "@id": `${siteUrl}/#organization` 
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${siteUrl}${hreflangRoutes["fixer-bilingue"].en}`
  }
 };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which languages does the Go Mad Productions team speak?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our team is polyglot, with professional fluency in Spanish, English, German, Serbian, and Portuguese, plus mediation in local indigenous languages."
        }
      },
      {
        "@type": "Question",
        "name": "What are the functions of a fixer in the Amazon rainforest?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A fixer acts as a local producer, managing everything from translation and safety to resolving logistical contingencies, fast-tracking permits, and community relations."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].en}`},
      { "@type": "ListItem", position: 2, name: "Professional Fixer & Bilingual Crew", item: `${siteUrl}${hreflangRoutes["fixer-bilingue"].en}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">On-Ground Multilingual Support</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Professional Fixer & <span className="text-green-700">Bilingual Crew</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          We are the vital link between your creative vision and the complex reality of the Amazonian terrain. Fluid communication in five languages for frictionless productions.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="fixer-table" className="text-3xl text-slate-400 font-bold mb-8">Language & Regional Support Matrix</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-4 border">Language</th>
                <th scope="col" className="p-4 border">Support Level</th>
                <th scope="col" className="p-4 border">Production Application</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border font-bold">Spanish / Portuguese</td>
                <td className="p-4 border">Native / Bilingual</td>
                <td className="p-4 border text-slate-600">Local negotiations in Colombia, Brazil, and Peru.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold">English / German</td>
                <td className="p-4 border">Professional Fluency</td>
                <td className="p-4 border text-slate-600">Direct interface with directors and agencies from Europe and USA.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold">Serbian</td>
                <td className="p-4 border">Native</td>
                <td className="p-4 border text-slate-600">Exclusive support for Eastern European productions.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold">Local Languages</td>
                <td className="p-4 border">Cultural Mediation</td>
                <td className="p-4 border text-slate-600">Translation of ethical and technical concepts with communities.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-green-900 text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-bold mb-6 text-green-400">More than just translation</h2>
          <p className="mb-6 text-slate-300">
            In the jungle, a fixer is not just a translator. They are the ones who know the river&apos;s pulse, the mood of the clouds, and the hierarchies of every port.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 italic">
              <span className="text-green-400 font-bold">»</span> Real-time problem solving (Crisis Management).
            </li>
            <li className="flex items-center gap-3 italic">
              <span className="text-green-400 font-bold">»</span> Safety and health management in deep jungle.
            </li>
            <li className="flex items-center gap-3 italic">
              <span className="text-green-400 font-bold">»</span> Local scouting based on aesthetic requirements.
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl text-slate-400 font-bold mb-4">Cross-Border Expertise</h3>
          <p className="text-lg text-slate-500">
            Our base in Leticia allows us to operate with the same agility in <strong>Tabatinga (Brazil)</strong> and <strong>Santa Rosa (Peru)</strong>. We know the subtle legal and cultural differences on each side of the border, ensuring your technical crew moves without bureaucratic hurdles.
          </p>
        </div>
      </section>

      <section className="border-t pt-12">
        <h2 className="text-3xl text-slate-400 font-bold mb-8 text-center">FAQ: Field Production</h2>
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