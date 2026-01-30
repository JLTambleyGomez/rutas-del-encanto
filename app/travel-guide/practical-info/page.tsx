import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { Wifi, Landmark, Globe2, Banknote, ChevronRight, Zap, HelpCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Practical Info: Money, Internet & Borders in Leticia | Îkü Reserve",
  description: "Essential logistics for Leticia: 4G connectivity, Starlink availability, currency tips, airport taxes, and Triple Frontier border crossing info.",
  keywords: ["Internet in Leticia", "Starlink Amazon jungle", "Money in Leticia", "Leticia airport tax", "Triple Frontier crossing", "Digital Nomad Amazon"],
};

export default function PracticalInfo() {
  const sections = [
    {
      title: "Connectivity & Wi-Fi",
      icon: <Wifi className="text-lime-400" />,
      content: "Surprisingly, we are well-connected! At Îkü Reserve, you'll find reliable 4G signal (Claro & Tigo). For long-term stays (15+ days), we can set up a Starlink antenna upon request.",
      highlight: "Perfect for Digital Nomads."
    },
    {
      title: "Money & Currency",
      icon: <Banknote className="text-lime-400" />,
      content: "Leticia has several ATMs (Bancolombia, BBVA). However, once you leave the city, cash (COP) is king. We recommend carrying enough for small crafts and tips.",
      highlight: "Credit cards accepted in our reserve."
    },
    {
      title: "Airport Entry Tax",
      icon: <Landmark className="text-lime-400" />,
      content: "Upon arrival at Leticia Airport (LET), all tourists must pay a tourism tax (approx. $12-14 USD / $50,000 COP). Keep the receipt; you might need it when you leave.",
      highlight: "Payable in cash at the airport."
    },
    {
      title: "The Triple Frontier",
      icon: <Globe2 className="text-lime-400" />,
      content: "You can walk or take a boat to Tabatinga (Brazil) or Santa Rosa (Peru). If it's a day trip, you usually don't need to stamp your passport, but always carry it with you.",
      highlight: "Three countries in one afternoon."
    }
  ];

  const faqs = [
    {
      q: "Can I work remotely from Îkü Reserve?",
      a: "Yes! We have 4G coverage from major carriers like Claro and Tigo. For guests staying 15 days or more, we offer a dedicated Starlink satellite connection for high-speed internet."
    },
    {
      q: "Do I need to pay the Leticia airport tax in cash?",
      a: "Yes, the tourism tax at Alfredo Vásquez Cobo International Airport is typically paid in Colombian Pesos (COP) upon arrival. It costs approximately $50,000 COP."
    },
    {
      q: "Is it easy to cross into Brazil and Peru?",
      a: "Very easy! Leticia is part of the Triple Frontier. You can visit Tabatinga (Brazil) or Santa Rosa (Peru) by foot or boat. For short day visits, immigration stamps are usually not required."
    }
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
        { "@type": "ListItem", "position": 2, "name": "Travel Guide", "item": `${siteUrl}/travel-guide` },
        { "@type": "ListItem", "position": 3, "name": "Practical Info", "item": `${siteUrl}/travel-guide/practical-info` }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    }
  ];

  return (
    <main className="pt-32 pb-20 bg-stone-950 text-white px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb Visual */}
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-8 font-bold">
          <Link href="/" className="hover:text-lime-400 transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link href="/travel-guide" className="hover:text-lime-400 transition-colors">Travel Guide</Link>
          <ChevronRight size={10} />
          <span className="text-stone-300">Practical Info</span>
        </nav>

        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
          Seamless <br /><span className="text-lime-400">Logistics</span>
        </h1>
        <p className="text-slate-400 text-xl mb-16 max-w-2xl font-medium leading-relaxed">
          From high-speed satellite internet to crossing international borders. 
          Everything you need to know about the practical side of the Amazon.
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {sections.map((section, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/[0.08] transition-all group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-lime-400/10 rounded-2xl text-lime-400 group-hover:rotate-12 transition-transform">
                  {section.icon}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">{section.title}</h3>
              </div>
              <p className="text-slate-400 mb-6 font-medium leading-relaxed">
                {section.content}
              </p>
              <div className="flex items-center gap-2 text-lime-400 text-[10px] font-black uppercase tracking-[0.15em]">
                <Zap size={12} />
                {section.highlight}
              </div>
            </div>
          ))}
        </div>

        {/* Digital Nomad CTA */}
        <div className="relative overflow-hidden bg-lime-400 p-12 rounded-[3rem] text-black mb-24">
          <div className="relative z-10">
            <h2 className="text-4xl font-black uppercase mb-4 leading-none italic">Work from the Wild?</h2>
            <p className="text-lg font-bold max-w-2xl mb-8">
              Staying for more than 15 days? Ask us about our **Starlink** setup. 
              Enjoy the fastest satellite internet on the planet while listening to the macaws outside your window.
            </p>
            <Link href="/#contact" className="inline-block bg-black text-white px-10 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:scale-105 transition-all shadow-xl">
              Inquire about long stays
            </Link>
          </div>
          <Wifi size={200} className="absolute -right-10 -bottom-10 text-black/10 rotate-12" />
        </div>

        {/* FAQ Visual Section */}
        <div className="border-t border-white/10 pt-20">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-12 flex items-center gap-4">
            <HelpCircle className="text-lime-400" size={32} />
            Practical <span className="text-lime-400">Questions</span>
          </h2>
          <div className="grid gap-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-[2rem] border border-white/5">
                <h4 className="text-xl font-bold mb-4 text-white">{faq.q}</h4>
                <p className="text-slate-400 leading-relaxed font-medium">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}