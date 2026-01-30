'use client';
import { MapPin, BookOpen, ArrowRight, Wifi, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

export default function ArrivalExperience() {
  const guidePreview = [
    { title: "Packing", icon: <Zap size={18} />, href: "/travel-guide/what-to-pack" },
    { title: "Safety", icon: <ShieldCheck size={18} />, href: "/travel-guide/safety-health" },
    { title: "Connectivity", icon: <Wifi size={18} />, href: "/travel-guide/practical-info" },
  ];

  return (
    <section className="py-24 px-6 bg-white/5 backdrop-blur-sm border-y border-white/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Lado Izquierdo: La Experiencia de Llegada */}
        <div data-aos="fade-right">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/20 text-lime-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
            The Journey to Îkü
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
            Adventure starts <br /> at <span className="text-lime-400">Kilometer 18</span>
          </h2>
          
          <div className="space-y-8 mb-10">
            <div className="flex gap-5 group">
              <div className="shrink-0 w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-lime-400 font-black group-hover:bg-lime-400 group-hover:text-black transition-all">01</div>
              <div>
                <h4 className="text-white font-bold uppercase text-sm tracking-wider mb-1">Pick up & Transfer</h4>
                <p className="text-slate-400 text-sm leading-relaxed">We coordinate your transport from Leticia to Km 18. A scenic 25-minute drive into the heart of the forest.</p>
              </div>
            </div>
            
            <div className="flex gap-5 group">
              <div className="shrink-0 w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-lime-400 font-black group-hover:bg-lime-400 group-hover:text-black transition-all">02</div>
              <div>
                <h4 className="text-white font-bold uppercase text-sm tracking-wider mb-1">Guided Jungle Trek</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Our guides meet you at the road for a 25-minute trek to the cabins, helping with luggage and introducing the flora.</p>
              </div>
            </div>

            <div className="flex gap-5 group">
              <div className="shrink-0 w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-lime-400 font-black group-hover:bg-lime-400 group-hover:text-black transition-all">03</div>
              <div>
                <h4 className="text-white font-bold uppercase text-sm tracking-wider mb-1">Sustainable Immersion</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Arrival at your cabin. Quick briefing on our solar grid, bioclimatic design, and forest etiquette.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lado Derecho: Acceso a la Guía (SEO Booster) */}
        <div className="relative" data-aos="fade-left">
          <div className="bg-stone-900 border border-white/10 p-10 rounded-[3.5rem] relative z-10 shadow-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-lime-400 rounded-2xl text-black">
                <BookOpen size={24} />
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">Traveler's Hub</h3>
            </div>
            
            <p className="text-slate-400 mb-8 font-medium leading-relaxed">
              Planning a trip to the Amazon? We’ve built the <strong>most complete guide</strong> to Leticia. From 4G connectivity to high-performance packing lists.
            </p>

            <div className="grid grid-cols-1 gap-3 mb-10">
              {guidePreview.map((item, i) => (
                <Link key={i} href={item.href} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-lime-400/30 hover:bg-white/[0.08] transition-all group">
                  <div className="flex items-center gap-3">
                    <span className="text-lime-400">{item.icon}</span>
                    <span className="text-sm font-bold uppercase tracking-widest text-slate-200">{item.title}</span>
                  </div>
                  <ArrowRight size={16} className="text-stone-600 group-hover:text-lime-400 transition-colors" />
                </Link>
              ))}
            </div>

            <Link 
              href="/travel-guide" 
              className="flex items-center justify-center gap-2 w-full py-4 bg-lime-400 text-black rounded-full font-black uppercase text-xs tracking-[0.2em] hover:bg-white transition-all shadow-lg"
            >
              Explore Full Guide <ArrowRight size={14} />
            </Link>
          </div>
          
          {/* Círculo decorativo de fondo */}
          <div className="absolute -top-10 -right-10 w-80 h-80 bg-lime-400/5 blur-[120px] rounded-full" />
        </div>

      </div>
    </section>
  );
}