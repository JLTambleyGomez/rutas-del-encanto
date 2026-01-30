import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { 
  MapPin, 
  Backpack, 
  Calendar, 
  Bird, 
  ShieldCheck, 
  Wifi, 
  ChevronRight,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Leticia Travel Guide | Everything about the Colombian Amazon | Îkü Reserve",
  description: "The most complete guide to visit Leticia. How to get there, what to pack, best time for wildlife, and practical tips for your Amazon adventure.",
  keywords: ["Leticia travel guide", "Amazonas Colombia guide", "visit Leticia tips", "Amazon rainforest tourism", "Îkü Reserve travel"],
};

export default function TravelGuideHub() {
  const guideCards = [
    {
      title: "How to get there",
      desc: "Flights, boats, and the trek to our reserve.",
      href: "/travel-guide/how-to-get-there", // O /travel-guide/how-to-get-there según tu estructura
      icon: <MapPin />,
      color: "hover:border-blue-500/50"
    },
    {
      title: "What to Pack",
      desc: "Essential gear and clothing for the deep jungle.",
      href: "/travel-guide/what-to-pack",
      icon: <Backpack />,
      color: "hover:border-lime-500/50"
    },
    {
      title: "Best time to visit",
      desc: "High water, low water, and dolphin seasons.",
      href: "/travel-guide/best-time",
      icon: <Calendar />,
      color: "hover:border-orange-500/50"
    },
    {
      title: "Wildlife Guide",
      desc: "Meet the iconic species of the Amazon.",
      href: "/travel-guide/wildlife",
      icon: <Bird />,
      color: "hover:border-pink-500/50"
    },
    {
      title: "Safety & Health",
      icon: <ShieldCheck />,
      desc: "Vaccines, security, and peaceful travels.",
      href: "/travel-guide/safety-health",
      color: "hover:border-red-500/50"
    },
    {
      title: "Practical Info",
      icon: <Wifi />,
      desc: "Internet, money, and border crossing tips.",
      href: "/travel-guide/practical-info",
      color: "hover:border-cyan-500/50"
    }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Leticia & Amazon Travel Guide - Îkü Reserve",
    "description": "Comprehensive resources for planning a trip to Leticia and the Amazon rainforest.",
    "url": `${siteUrl}/travel-guide`,
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": guideCards.map((card, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "url": `${siteUrl}${card.href}`
      }))
    }
  };

  return (
    <main className="pt-32 pb-20 bg-stone-950 text-white px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <header className="mb-20 text-center md:text-left">
          <span className="text-lime-400 font-black uppercase tracking-[0.3em] text-xs mb-4 block">
            The Ultimate Resource
          </span>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.85]">
            Amazon <br /> <span className="text-lime-400">Knowledge</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl font-medium leading-relaxed">
            Planning a trip to the heart of the world can be overwhelming. 
            We've simplified everything you need to know to experience the Amazon 
            with confidence and respect.
          </p>
        </header>

        {/* Grid de Guías */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {guideCards.map((card, i) => (
            <Link 
              key={i} 
              href={card.href}
              className={`group relative bg-white/5 border border-white/10 p-10 rounded-[3rem] transition-all duration-500 ${card.color} hover:bg-white/[0.07] overflow-hidden`}
            >
              <div className="relative z-10">
                <div className="p-4 bg-white/5 rounded-2xl w-fit mb-6 group-hover:scale-110 group-hover:bg-lime-400 group-hover:text-black transition-all duration-500">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-lime-400 transition-colors">
                  {card.title}
                </h3>
                <p className="text-slate-400 font-medium text-sm leading-relaxed mb-8">
                  {card.desc}
                </p>
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-lime-400 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
                  Read Guide <ArrowRight size={12} />
                </div>
              </div>
              
              {/* Decoración sutil de fondo */}
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                {card.icon}
              </div>
            </Link>
          ))}
        </div>

        {/* Footer de la Guía - Soporte Directo */}
        <div className="bg-lime-400 p-12 rounded-[4rem] text-black flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">Still have questions?</h2>
            <p className="text-lg font-bold opacity-80 italic">
              "We are locals, we live here. Ask us anything about your upcoming trip to Leticia."
            </p>
          </div>
          <Link 
            href="/#contact" 
            className="bg-black text-white px-10 py-5 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shrink-0"
          >
            Talk to an Expert
          </Link>
        </div>
      </div>
    </main>
  );
}