import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { Sun, CloudRain, Waves, Bird, ChevronRight, Calendar } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best Time to Visit Leticia & Amazon | Îkü Reserve Guide",
  description: "Discover the best months to visit the Amazon. High water vs. Low water season, wildlife spotting, and when to see Pink Dolphins in Leticia.",
  keywords: ["best time to visit Leticia", "Amazon river seasons", "Pink dolphin spotting Leticia", "Amazon weather by month", "high water season Amazon"],
};

export default function BestTimeVisit() {
  const seasons = [
    {
      name: "High Water Season",
      months: "March to June",
      icon: <Waves className="text-blue-400" />,
      description: "The river rises up to 12 meters. The jungle becomes a flooded forest (Igapó).",
      benefits: [
        "Canoe through the treetops",
        "Better access to remote lagoons",
        "Cooler temperatures",
        "Aquatic wildlife is closer to the canopy"
      ]
    },
    {
      name: "Low Water Season",
      months: "July to October",
      icon: <Sun className="text-orange-400" />,
      description: "The river recedes, revealing beautiful white sand beaches and islands.",
      benefits: [
        "Great for jungle trekking & hiking",
        "Excellent caiman and bird spotting",
        "Amazonian beaches emerge",
        "Fishing season is at its peak"
      ]
    }
  ];

  const faqs = [
    {
      q: "When is the best time to see Pink Dolphins?",
      a: "Pink Dolphins can be seen year-round in the Amazon River and lakes like Tarapoto. However, during High Water (March-June), they often swim deep into the flooded forests."
    },
    {
      q: "Does it rain every day in the Amazon?",
      a: "It is a rainforest, so rain is possible any day. However, during the 'Dry' season (July-Sept), showers are usually short and heavy, followed by bright sunshine."
    },
    {
      q: "Is it too hot in Leticia?",
      a: "Temperatures are consistent (25°C to 30°C). The humidity is what makes it feel hotter, but at Îkü Reserve, our bioclimatic cabins are designed for natural airflow."
    }
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
        { "@type": "ListItem", "position": 2, "name": "Travel Guide", "item": `${siteUrl}/travel-guide` },
        { "@type": "ListItem", "position": 3, "name": "Best Time to Visit", "item": `${siteUrl}/travel-guide/best-time` }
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
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-8 font-bold">
          <Link href="/" className="hover:text-lime-400 transition-colors">Home</Link>
          <ChevronRight size={10} />
          <span className="text-stone-500">Travel Guide</span>
          <ChevronRight size={10} />
          <span className="text-stone-300">Best Time to Visit</span>
        </nav>

        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
          Nature's <span className="text-lime-400">Rhythm</span>
        </h1>
        <p className="text-slate-400 text-xl mb-16 max-w-2xl font-medium leading-relaxed">
          The Amazon changes its face every few months. Whether you want to paddle through 
          flooded treetops or walk deep jungle trails, there is a perfect time for you.
        </p>

        {/* Seasons Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {seasons.map((s, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-[3rem] hover:border-lime-400/20 transition-all">
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-white/5 rounded-2xl">{s.icon}</div>
                <span className="text-lime-400 font-black uppercase tracking-widest text-sm bg-lime-400/10 px-4 py-1 rounded-full border border-lime-400/20">
                  {s.months}
                </span>
              </div>
              <h3 className="text-3xl font-black uppercase mb-4 tracking-tight">{s.name}</h3>
              <p className="text-slate-400 mb-8 font-medium italic">"{s.description}"</p>
              <ul className="space-y-4">
                {s.benefits.map((benefit, j) => (
                  <li key={j} className="flex items-center gap-3 text-slate-200 font-bold text-sm">
                    <Bird size={16} className="text-lime-400" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Wildlife Highlight */}
        <div className="relative overflow-hidden bg-stone-900 border border-white/5 rounded-[4rem] p-12 mb-24">
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-black uppercase mb-4 tracking-tighter">Pink Dolphin <span className="text-pink-400">Spotting</span></h2>
              <p className="text-slate-400 font-medium text-lg leading-relaxed max-w-xl">
                Unlike other wildlife, Pink Dolphins are present year-round. However, the experience changes: 
                In High Water, you can see them between the trees! In Low Water, they gather in the main river channels.
              </p>
            </div>
            <div className="shrink-0 bg-pink-400/10 p-8 rounded-full border border-pink-400/20 animate-pulse">
               <Waves size={60} className="text-pink-400" />
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-400/5 blur-[100px] rounded-full" />
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-10">Weather <span className="text-lime-400">FAQ</span></h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-[2rem] border border-white/5">
                <h4 className="text-xl font-bold mb-3 text-white">{faq.q}</h4>
                <p className="text-slate-400 leading-relaxed font-medium">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-24 text-center">
           <Link href="/reserva" className="inline-flex items-center gap-4 bg-lime-400 text-black px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(163,230,53,0.3)]">
              <Calendar size={20} />
              Pick Your Dates
           </Link>
        </div>
      </div>
    </main>
  );
}