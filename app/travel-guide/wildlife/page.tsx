import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { Bird, Bug, Fish, Camera, ChevronRight, Info } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Amazon Wildlife Guide | Animals of Leticia | Îkü Reserve",
  description: "Discover the incredible animals of the Amazon. From Pink Dolphins and Macaws to Monkeys and Sloths. Learn what you can see at Îkü Reserve, Leticia.",
  keywords: ["Amazon wildlife guide", "animals in Leticia", "pink dolphins Amazonas", "bird watching Leticia", "monkeys of the Amazon", "sloths in Colombia"],
};

export default function WildlifeGuide() {
  const wildlife = [
    {
      category: "Mammals",
      icon: <Camera className="text-lime-400" />,
      species: [
        { name: "Pink River Dolphin", desc: "The legend of the Amazon. Unique for their pink hue and friendly nature." },
        { name: "Squirrel Monkey", desc: "Very common near our cabins, often seen jumping through the canopy in groups." },
        { name: "Three-Toed Sloth", desc: "The masters of patience. Hard to spot but rewarding to observe." },
        { name: "Jaguar", desc: "The king of the jungle. Extremely rare and elusive, but present in the deep reserve." }
      ]
    },
    {
      category: "Birds",
      icon: <Bird className="text-lime-400" />,
      species: [
        { name: "Scarlet Macaw", desc: "Famous for their vibrant red, yellow, and blue feathers and loud calls." },
        { name: "Toucan", desc: "Iconic oversized beaks. Often seen at sunrise near the Pichuna sector." },
        { name: "Hoatzin", desc: "The 'prehistoric bird'. Found near lagoons and flooded areas." }
      ]
    },
    {
      category: "Reptiles & Amphibians",
      icon: <Bug className="text-lime-400" />,
      species: [
        { name: "Black Caiman", desc: "The largest predator in the Amazon basin. Best seen during night tours." },
        { name: "Poison Dart Frog", desc: "Tiny, brightly colored gems of the forest floor." },
        { name: "Anaconda", desc: "The world's heaviest snake, living in the swamps and slow-moving waters." }
      ]
    }
  ];

  const faqs = [
    {
      q: "Are the animals guaranteed to be seen?",
      a: "Wild animals are unpredictable, but our location at Km 18 is far from urban noise, significantly increasing your chances of spotting monkeys, birds, and insects right from your cabin."
    },
    {
      q: "Is it safe to see caimans at night?",
      a: "Yes, our night tours are led by expert local guides who respect the animals' space and ensure guest safety at all times."
    }
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
        { "@type": "ListItem", "position": 2, "name": "Travel Guide", "item": `${siteUrl}/travel-guide` },
        { "@type": "ListItem", "position": 3, "name": "Wildlife Guide", "item": `${siteUrl}/travel-guide/wildlife` }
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
      
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-8 font-bold">
          <Link href="/" className="hover:text-lime-400 transition-colors">Home</Link>
          <ChevronRight size={10} />
          <span className="text-stone-500">Travel Guide</span>
          <ChevronRight size={10} />
          <span className="text-stone-300">Wildlife Guide</span>
        </nav>

        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6 leading-none">
          The Jungle <span className="text-lime-400">Kingdom</span>
        </h1>
        <p className="text-slate-400 text-xl mb-16 max-w-3xl font-medium leading-relaxed">
          The Amazon rainforest is home to 10% of the world's known species. At Îkü Reserve, 
          you don't just visit the jungle; you live among its most incredible inhabitants.
        </p>

        {/* Wildlife Categories */}
        <div className="space-y-20">
          {wildlife.map((cat, i) => (
            <section key={i} className="border-t border-white/10 pt-12">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-4 bg-lime-400/10 rounded-2xl text-lime-400">{cat.icon}</div>
                <h2 className="text-4xl font-black uppercase tracking-tight">{cat.category}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cat.species.map((animal, j) => (
                  <div key={j} className="bg-white/5 p-6 rounded-[2rem] border border-white/5 hover:border-lime-400/20 transition-all group">
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-lime-400 transition-colors">
                      {animal.name}
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed font-medium">
                      {animal.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Responsible Tourism Note */}
        <div className="mt-24 bg-stone-900 border border-white/10 p-10 rounded-[3rem] flex flex-col md:flex-row gap-8 items-center">
          <div className="shrink-0 text-lime-400">
            <Info size={48} />
          </div>
          <p className="text-slate-300 font-medium text-lg italic text-center md:text-left">
            "We practice ethical wildlife viewing. We do not feed, touch, or disturb the animals. 
            Our mission is to observe them in their natural, wild state."
          </p>
        </div>

        {/* FAQ Visual Section */}
        <div className="mt-24 border-t border-white/10 pt-20">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-10 text-center">Avian & Wildlife <span className="text-lime-400">Questions</span></h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-[2rem] border border-white/5">
                <h4 className="text-lg font-bold mb-4 text-lime-400">{faq.q}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-24 text-center">
          <Link href="/reserva" className="inline-block bg-lime-400 text-black px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white transition-all transform hover:scale-110 shadow-2xl">
            Book a Wildlife Trek
          </Link>
        </div>
      </div>
    </main>
  );
}