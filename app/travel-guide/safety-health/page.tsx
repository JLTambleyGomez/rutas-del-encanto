import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { ShieldCheck, Syringe, HeartPulse, Lock, ChevronRight, AlertCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Safety & Health in Leticia | Amazon Travel Guide | Îkü Reserve",
  description: "Essential health and safety tips for your Amazon trip. Learn about Yellow Fever vaccines, malaria prevention, and jungle safety at Îkü Reserve, Leticia.",
  keywords: ["Leticia safety tips", "Amazon health guide", "Yellow fever vaccine Colombia", "Malaria Leticia", "is Leticia safe for tourists"],
};

export default function SafetyHealth() {
  const sections = [
    {
      title: "Vaccines & Health",
      icon: <Syringe className="text-lime-400" />,
      content: "The Yellow Fever vaccine is highly recommended and should be administered at least 10 days before arrival. While Leticia is not a high-risk malaria area, using repellent is the best prevention for any mosquito-borne illness.",
      tips: ["Yellow Fever Certificate", "High-DEET Repellent", "Personal First Aid"]
    },
    {
      title: "Jungle Safety",
      icon: <ShieldCheck className="text-lime-400" />,
      content: "Our cabins at Km 18 are located in a peaceful sector. For any trek, you will always be accompanied by a local guide who knows the terrain, the wildlife, and the safest paths through the reserve.",
      tips: ["Always walk with a guide", "Stay on marked trails", "Flashlight for night walks"]
    },
    {
      title: "Water & Food",
      icon: <HeartPulse className="text-lime-400" />,
      content: "At Îkü, we prioritize hygiene. We provide treated or bottled water for drinking. We recommend guests avoid drinking tap water in the city of Leticia to prevent stomach issues.",
      tips: ["Drink provided water", "Wash hands frequently", "Notify us of allergies"]
    },
    {
      title: "Personal Security",
      icon: <Lock className="text-lime-400" />,
      content: "Leticia is one of the safest cities in Colombia. The Triple Frontier (Brazil, Colombia, Peru) is a peaceful area where locals and tourists move freely. Our reserve is a private, secure sanctuary.",
      tips: ["Safe for solo travelers", "Respect local communities", "Keep valuables in the cabin"]
    }
  ];

  const faqs = [
    {
      q: "Is there a hospital nearby?",
      a: "Yes, Leticia has a main hospital and several clinics. Our staff at the reserve is trained in basic first aid and is in constant communication via WhatsApp for any emergency."
    },
    {
      q: "Are there dangerous animals near the cabins?",
      a: "Wild animals generally avoid human presence. Our cabins are designed to be safe, and our guides ensure that all activities are conducted at a safe distance from wildlife."
    }
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
        { "@type": "ListItem", "position": 2, "name": "Travel Guide", "item": `${siteUrl}/travel-guide` },
        { "@type": "ListItem", "position": 3, "name": "Safety & Health", "item": `${siteUrl}/travel-guide/safety-health` }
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
          <span className="text-stone-300">Safety & Health</span>
        </nav>

        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
          Your Well-being <br /><span className="text-lime-400">Our Priority</span>
        </h1>
        <p className="text-slate-400 text-xl mb-16 max-w-2xl font-medium leading-relaxed">
          Exploring the Amazon is an incredible adventure. We provide the guidance and 
          infrastructure to ensure your trip is as safe as it is unforgettable.
        </p>

        {/* Info Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {sections.map((section, i) => (
            <div key={i} className="group bg-white/5 border border-white/5 p-8 rounded-[3rem] hover:bg-white/[0.08] transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-lime-400/10 rounded-2xl text-lime-400 group-hover:scale-110 transition-transform">
                  {section.icon}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">{section.title}</h3>
              </div>
              <p className="text-slate-400 mb-8 font-medium leading-relaxed italic">
                {section.content}
              </p>
              <div className="flex flex-wrap gap-2">
                {section.tips.map((tip, j) => (
                  <span key={j} className="text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 px-3 py-1 rounded-full text-stone-400">
                    {tip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Important Warning */}
        <div className="mt-20 bg-red-500/10 border border-red-500/20 p-8 rounded-[3rem] flex flex-col md:flex-row gap-6 items-center">
          <AlertCircle className="text-red-500 shrink-0" size={40} />
          <p className="text-red-200 font-bold text-center md:text-left">
            Emergency Note: Always carry your ID and insurance information. Leticia is safe, but being prepared for the jungle environment is key to a stress-free experience.
          </p>
        </div>

        {/* FAQs */}
        <div className="mt-24">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-10 text-center">Safety <span className="text-lime-400">FAQ</span></h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-[2rem] border border-white/5">
                <h4 className="text-xl font-bold mb-3 text-white">{faq.q}</h4>
                <p className="text-slate-400 leading-relaxed font-medium">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-24 text-center">
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-6">Have more questions? We are here to help.</p>
          <Link href="/#contact" className="inline-block bg-white text-black px-12 py-4 rounded-full font-black uppercase tracking-widest hover:bg-lime-400 transition-all shadow-xl">
            Contact our Concierge
          </Link>
        </div>
      </div>
    </main>
  );
}