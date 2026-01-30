import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { Car, Footprints, Sun, MessageSquare, ChevronRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Reach Us | Journey to Îkü Reserve Leticia",
  description: "A seamless journey from Leticia to the heart of the Amazon. Travel to Km 18 and enjoy a guided jungle trek to our sustainable cabins.",
  keywords: ["How to get to Iku Reserve", "Kilometro 18 Leticia transport", "Jungle trekking access", "Leticia taxi to Km 18"],
};

export default function HowToGetThere() {
  const steps = [
    {
      title: "Leticia to Km 18",
      desc: "A scenic 20-minute drive via the Tarapacá road. We arrange the best transport (Tuk-tuk, Taxi, or Van) based on your group size.",
      icon: <Car className="text-lime-400" size={32} />,
    },
    {
      title: "The Jungle Trek",
      desc: "Upon arrival at Km 18, a private guide meets you to help with luggage and lead a 20-30 minute walk deep into the rainforest.",
      icon: <Footprints className="text-lime-400" size={32} />,
    },
    {
      title: "Welcome & Induction",
      desc: "We’ll show you how to live sustainably: using solar energy, our eco-friendly dry toilets, and the spring-water shower system.",
      icon: <Sun className="text-lime-400" size={32} />,
    },
    {
      title: "24/7 Support",
      desc: "Once settled, you'll have a direct WhatsApp line to our staff for any needs or tour coordination.",
      icon: <MessageSquare className="text-lime-400" size={32} />,
    },
  ];

  const faqs = [
    {
      q: "What is the cheapest way to get to Km 18?",
      a: "Tuk-tuks are usually the most economical for 1-2 people, while private vans are better for groups with luggage."
    },
    {
      q: "Is the jungle trek difficult?",
      a: "It's a 20-30 minute walk on a natural trail. It requires moderate mobility, but our guides assist with all heavy luggage."
    },
    {
      q: "Can I get there by myself?",
      a: "The road is easy to follow, but since we are deep in the reserve, a guide must meet you at the road to ensure you find the cabin safely."
    }
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to get to Îkü Reserve from Leticia",
      "step": steps.map((s, i) => ({
        "@type": "HowToStep",
        "position": i + 1,
        "name": s.title,
        "itemListElement": [{ "@type": "HowToDirection", "text": s.desc }]
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
        { "@type": "ListItem", "position": 2, "name": "Travel Guide", "item": `${siteUrl}/travel-guide` },
        { "@type": "ListItem", "position": 3, "name": "How to get there", "item": `${siteUrl}/travel-guide/how-to-get-there` }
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

      <div className="max-w-4xl mx-auto">


        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-8 font-bold">
          <Link href="/" className="hover:text-lime-400 transition-colors">Home</Link>
          <ChevronRight size={10} />
          <span className="text-stone-500">Travel Guide</span>
          <ChevronRight size={10} />
          <span className="text-stone-300">How to get there</span>
        </nav>


        <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none">
          The Journey to <span className="text-lime-400">Paradise</span>
        </h1>
        <p className="text-slate-400 text-xl mb-16 leading-relaxed font-medium">
          Your adventure begins the moment you land in Leticia. We ensure your arrival at Kilometer 18 is safe, scenic, and professionally managed.
        </p>

        {/* Pasos */}
        <div className="space-y-12 mb-24">
          {steps.map((step, idx) => (
            <div key={idx} className="flex gap-6 items-start border-l-2 border-lime-400/20 pl-8 pb-12 relative last:pb-0">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-lime-400 shadow-[0_0_15px_rgba(163,230,53,0.6)]" />
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">{step.icon}</div>
              <div>
                <h3 className="text-2xl font-black mb-2 tracking-tight uppercase">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Visual Section */}
        <div className="border-t border-white/10 pt-16">
          <h2 className="text-3xl font-black uppercase tracking-tighter mb-10">Common Questions</h2>
          <div className="grid gap-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white/5 p-6 rounded-[2rem] border border-white/5">
                <h4 className="text-lime-400 font-bold mb-2 uppercase text-sm tracking-tight">{faq.q}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}