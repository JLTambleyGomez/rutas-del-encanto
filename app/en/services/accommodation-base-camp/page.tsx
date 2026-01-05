import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';
import Image from "next/image";

export const metadata: Metadata = {
  title: "Accommodation & Base Camp in the Amazon | Field Logistics",
  description: "Housing management for film crews in Leticia and deep jungle. Base camps with power, Starlink connectivity, and catering in remote locations.",
  keywords: [
    "Amazon film crew accommodation", "Jungle base camp", "Leticia crew hotels",
    "Production camp", "Audiovisual catering Amazon", "Leticia stay logistics",
    "Film production glamping", "Technical lodging Amazon"
  ],
  alternates: makeAlternates("alojamiento-basecamp", "en")
};

export default function AccommodationPageEN() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Production Housing and Base Camp Management",
    "name": "Base Camp Management" ,
    "description": "Lodging solutions and base camp management for audiovisual production teams in remote environments.",
   "provider": {
    "@id": `${siteUrl}/#organization` 
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${siteUrl}${hreflangRoutes["alojamiento-basecamp"].en}`
  }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do you guarantee connectivity in deep jungle camps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We use high-mobility Starlink terminals to ensure stable broadband internet, allowing the transmission of proxies, communication with production, and real-time streaming from any point in the Amazon."
        }
      },
      {
        "@type": "Question",
        "name": "What health measures are implemented in the base camps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our camps include filtered potable water supply, waste management, and personnel trained in wilderness first aid."
        }
      },
      {
        "@type": "Question",
        "name": "Is it possible to manage special diets in remote locations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our on-location catering service is designed to meet international dietary requirements (vegan, gluten-free, etc.)."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].en}` },
      { "@type": "ListItem", position: 2, name: "Accommodation & Support", item: `${siteUrl}${hreflangRoutes["alojamiento-basecamp"].en}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Well-being & Operability</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Accommodation & <span className="text-green-700">Location Support</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          We ensure your human team rests and operates in optimal conditions, no matter how deep the location is in the jungle.
        </p>
      </header>

      <section className="mb-20">
        <h2 id="stay-solutions" className="text-3xl font-bold mb-8 text-slate-400">Lodging Solutions for Crews</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-4 border">Service Level</th>
                <th scope="col" className="p-4 border">Tactical Infrastructure</th>
                <th scope="col" className="p-4 border">Recommended Capacity</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Hotels in Leticia</td>
                <td className="p-4 border text-slate-600">A/C, High-speed WiFi, meeting rooms for Dailies.</td>
                <td className="p-4 border font-medium">Large Crews (20-50 pax)</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Strategic Eco-Lodges</td>
                <td className="p-4 border text-slate-600">Near river locations, balance between comfort and jungle.</td>
                <td className="p-4 border font-medium">Technical Teams (10-20 pax)</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Base Camp (Virgin Jungle)</td>
                <td className="p-4 border text-slate-600">Technical tents, charging stations, waste management.</td>
                <td className="p-4 border font-medium">Small Units / Documentary</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Treehouses</td>
                <td className="p-4 border text-slate-600">Immersive experience in our private reserve.</td>
                <td className="p-4 border font-medium">Talent / VIP / Directors</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-green-50 p-10 rounded-3xl border border-green-100 shadow-sm">
          <h2 className="text-3xl font-bold mb-6 text-green-900">Base Camp Management</h2>
          <p className="text-slate-700 mb-6">
            We set up temporary infrastructure so the set is efficient. It&apos;s not just about sleeping; it&apos;s about having a functional operations center in the middle of nowhere.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-2 font-semibold">
              <span className="text-green-600 font-black">✔</span> Power via electric generators.
            </li>
            <li className="flex items-center gap-2 font-semibold">
              <span className="text-green-600 font-black">✔</span> Satellite Connectivity (Starlink) for streaming.
            </li>
            <li className="flex items-center gap-2 font-semibold">
              <span className="text-green-600 font-black">✔</span> Hydration zones and specialized catering.
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-3xl font-bold mb-4 text-slate-400 italic">&quot;A crew that sleeps well, shoots better.&quot;</h3>
          <p className="text-lg text-slate-500">
            At <strong>Go Mad Productions</strong>, we understand the Amazon can be exhausting. Our support logistics include biological risk mitigation (technical mosquito nets, disinfection) and a balanced diet adapted to high temperatures.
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