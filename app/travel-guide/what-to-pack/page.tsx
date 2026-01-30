import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { CheckCircle2, Umbrella, Mountain, ShieldAlert, ChevronRight, ShoppingBag } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What to Pack for Leticia & Amazon Jungle | Îkü Reserve Guide",
  description: "The ultimate Amazon rainforest packing list. Essential gear, clothing, and health tips for your stay at Îkü Reserve, Leticia. Prepare for the jungle like a pro.",
  keywords: ["Amazon packing list", "what to wear in Leticia", "jungle essentials Colombia", "Amazon rainforest gear", "Leticia travel tips"],
};

export default function WhatToPack() {
  const categories = [
    {
      title: "Clothing (The Jungle Uniform)",
      icon: <Mountain className="text-lime-400" />,
      items: [
        "Long-sleeved shirts (Linen or synthetic/breathable)",
        "Lightweight long pants (Avoid jeans, they never dry!)",
        "High-performance trekking socks",
        "Swimwear for river dips",
        "A light rain poncho or waterproof jacket"
      ]
    },
    {
      title: "Footwear",
      icon: <Umbrella className="text-lime-400" />,
      items: [
        "Comfortable trekking shoes or boots",
        "Sandals or flip-flops for inside the cabin",
        "Note: We provide rubber boots for muddy treks!"
      ]
    },
    {
      title: "Health & Protection",
      icon: <ShieldAlert className="text-lime-400" />,
      items: [
        "High-DEET insect repellent",
        "Sunscreen (Biodegradable if possible)",
        "Personal medication & First aid kit",
        "Yellow Fever Vaccine certificate",
        "Anti-itch cream for bites"
      ]
    },
    {
      title: "Essential Gear",
      icon: <CheckCircle2 className="text-lime-400" />,
      items: [
        "Headlamp or powerful flashlight (Essential for night walks)",
        "Power bank (We use solar energy!)",
        "Dry bags or Ziploc bags for electronics",
        "Binoculars for bird & monkey watching",
        "Reusable water bottle"
      ]
    }
  ];

  const faqs = [
    {
      q: "Do I need to bring my own rubber boots?",
      a: "No, we provide rubber boots for all our guests at Îkü Reserve for jungle treks and muddy trails."
    },
    {
      q: "Is a yellow fever vaccine mandatory?",
      a: "While not always checked at the airport, it is highly recommended for anyone visiting the Amazonas region in Colombia."
    },
    {
      q: "Can I use a suitcase or should I bring a backpack?",
      a: "We strongly recommend a backpack. The 20-30 minute jungle trek to the cabins is much more comfortable with your hands free."
    }
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
        { "@type": "ListItem", "position": 2, "name": "Travel Guide", "item": `${siteUrl}/travel-guide` },
        { "@type": "ListItem", "position": 3, "name": "What to Pack", "item": `${siteUrl}/travel-guide/what-to-pack` }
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
          <span className="text-stone-300">What to Pack</span>
        </nav>

        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
          Pack Like a <span className="text-lime-400">Pro</span>
        </h1>
        <p className="text-slate-400 text-xl mb-16 max-w-2xl font-medium leading-relaxed">
          The Amazon is unpredictable. Our guide ensures you have everything you need to stay 
          comfortable, dry, and protected in the heart of the jungle.
        </p>

        {/* Packing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {categories.map((cat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:border-lime-400/30 transition-all group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-lime-400/10 rounded-2xl group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">{cat.title}</h3>
              </div>
              <ul className="space-y-3">
                {cat.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-slate-400 font-medium">
                    <span className="text-lime-400 mt-1.5 w-1.5 h-1.5 rounded-full bg-lime-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Pro Tip Banner */}
        <div className="bg-lime-400 p-10 rounded-[3rem] text-black mb-24 flex flex-col md:flex-row gap-8 items-center">
          <div className="shrink-0 bg-black/10 p-4 rounded-full">
             <ShoppingBag size={40} />
          </div>
          <div>
            <h4 className="text-3xl font-black uppercase mb-2 leading-none">The Backpack Rule</h4>
            <p className="text-lg font-bold opacity-80">
              Travel light! We recommend a backpack instead of a suitcase. 
              The 20-minute trek to our cabins at Km 18 is much easier with your hands free and proper footwear.
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="border-t border-white/10 pt-20">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-10">Frequently Asked <span className="text-lime-400">Questions</span></h2>
          <div className="grid gap-6 max-w-3xl">
            {faqs.map((faq, i) => (
              <div key={i} className="group bg-white/5 p-8 rounded-[2rem] border border-white/5 hover:border-lime-400/20 transition-all">
                <h4 className="text-xl font-bold mb-3 text-white group-hover:text-lime-400 transition-colors">{faq.q}</h4>
                <p className="text-slate-400 leading-relaxed font-medium">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-24 text-center bg-stone-900 border border-white/5 p-16 rounded-[4rem]">
          <h3 className="text-3xl md:text-5xl font-black uppercase mb-8">Ready for the <span className="text-lime-400">Adventure?</span></h3>
          <Link href="/reserva" className="inline-block bg-white text-black px-12 py-4 rounded-full font-black uppercase tracking-widest hover:bg-lime-400 transition-all transform hover:scale-105 shadow-xl">
            Book Your Cabin Now
          </Link>
        </div>
      </div>
    </main>
  );
}