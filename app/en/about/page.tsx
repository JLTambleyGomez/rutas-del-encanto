import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates,hreflangRoutes } from '@/lib/hreflangRoutes';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "About Us | Go Mad Productions Amazon",
  description: "Meet the multilingual team behind Go Mad Productions. Audiovisual production experts in the Amazon triple border with over 10 years of local experience.",
  keywords: ["Go Mad Productions Team", "Amazon Producers", "Multilingual fixer Colombia", "Cross-border production", "Amazon filming experts"],
  alternates: makeAlternates("sobre-nosotros", "en"),
};

export default function AboutUsPageEN() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
     "@id": `${siteUrl}${hreflangRoutes["sobre-nosotros"].en}/#webpage`,
  "mainEntity": {
    "@id": `${siteUrl}/#organization` // <--- REFERENCIA AL LAYOUT
  },
      "description": "Specialists in technical and logistical support for audiovisual productions in the Amazon basin.",

        "breadcrumb": {
    "@id": `${siteUrl}${hreflangRoutes["sobre-nosotros"].en}/#breadcrumb`
  }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "In which countries does Go Mad Productions operate?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We operate comprehensively across the Amazon triple border, covering territories in Colombia (Leticia), Brazil (Tabatinga), and Peru (Santa Rosa), managing cross-border logistics seamlessly."
        }
      },
      {
        "@type": "Question",
        "name": "Why do you have a multilingual team?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "To eliminate barriers in international productions. We speak Spanish, English, German, Portuguese, and Serbian, facilitating communication between foreign directors, local authorities, and indigenous communities."
        }
      },
      {
        "@type": "Question",
        "name": "What is Go Mad's experience in the territory?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We have over 10 years of experience living and working in the Amazon, allowing us to offer deep knowledge of river cycles, weather patterns, and regional social dynamics."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
        "@id": `${siteUrl}${hreflangRoutes["sobre-nosotros"].en}/#breadcrumb`, 

 "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].en}`},
      { "@type": "ListItem", position: 2, name: "About Us", item: `${siteUrl}${hreflangRoutes["sobre-nosotros"].en}`}
    ]
  };

  return (
    <article className="max-w-5xl mx-auto px-6 py-16 text-slate-800 leading-relaxed">
      {/* FIXED BACKGROUND */}
      <div className="fixed inset-0 -z-10 h-screen w-full overflow-hidden">
        <Image
          src="/about-us.jpg"
          alt="Amazon Background Go Mad"
          fill
          priority
          className="object-contain opacity-20 select-none pointer-events-none"
          quality={85}
        />
      </div>

      <header className="mb-16">
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm italic">Our Story</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Passion for Film,<br /> Respect for the <span className="text-green-700">Jungle</span>.
        </h1>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="text-lg space-y-6 text-slate-500">
          <p>
            Located in the **heart of the Amazon**, Go Mad Productions specializes in being the bridge between grand audiovisual ideas and the complex reality of the jungle terrain.
          </p>
          <p>
            We support national and international productions by offering solutions that go beyond logistics: we provide **deep territorial knowledge**. Our base in Leticia allows us to move with agility across the **triple border** (Colombia, Brazil, and Peru).
          </p>
        </div>
        <div className="bg-slate-900 p-8 rounded-3xl text-white flex flex-col justify-center shadow-xl">
          <h2 className="text-2xl font-bold mb-4 text-green-400">Our Competitive Edge</h2>
          <p className="text-slate-300 italic mb-6">"We facilitate a fluid, safe production connected to the Amazonian environment."</p>
          <div className="space-y-4 font-mono text-sm">
            <p className="flex justify-between border-b border-slate-700 pb-2">
              <span>Local Experience</span> <span>+10 Years</span>
            </p>
            <p className="flex justify-between border-b border-slate-700 pb-2">
              <span>Languages</span> <span>5 (EN, ES, DE, PT, SRB)</span>
            </p>
            <p className="flex justify-between border-b border-slate-700 pb-2">
              <span>Coverage</span> <span>Colombian Amazon & Triple Border</span>
            </p>
          </div>
        </div>
      </section>

      {/* MANIFESTO SECTION */}
      <section className="mb-20 bg-green-50 p-10 rounded-3xl border border-green-100">
        <h2 className="text-3xl font-bold mb-10 text-center">Why Go Mad Productions?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-green-800 mb-2">True Multilingualism</h3>
            <p className="text-sm text-slate-600">Barrier-free communication in <strong>English, Spanish, German, Portuguese, and Serbian</strong>. We eliminate any cultural friction on set.</p>
          </div>
          <div>
            <h3 className="font-bold text-green-800 mb-2">Local Connection</h3>
            <p className="text-sm text-slate-600">Solid relationships with indigenous communities and local authorities, ensuring exclusive access and ethical respect.</p>
          </div>
          <div>
            <h3 className="font-bold text-green-800 mb-2">Risk Management</h3>
            <p className="text-sm text-slate-600">Field experience and evacuation protocols. Your crew is in the best possible hands.</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <footer className="text-center py-10">
        <h2 className="text-3xl text-slate-400 font-bold mb-6 italic">Ready to film in the Amazon?</h2>
        <p className="text-slate-500 mb-8 max-w-2xl mx-auto">
          Whether it's a nature documentary, a fiction series, or an advertising campaign, we are ready to be your eyes and hands in the jungle.
        </p>
        <div className="flex justify-center list-none">
          <li>
            <Link 
              href="#footer" 
              className="font-semibold bg-green-900 text-slate-300 hover:text-white hover:bg-green-500 hover:shadow-lg rounded-lg px-6 py-3 transition-all ease-in-out duration-300 transform hover:scale-105">
              Let's Talk About Your Project
            </Link>
          </li>
        </div>
      </footer>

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

      {/* SCHEMAS */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </article>
  );
}