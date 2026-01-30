'use client';
import { MapPin, ShieldCheck, HelpCircle } from 'lucide-react';

export default function ArrivalExperience() {
  return (
    <section className="py-24 px-6 bg-white/5 backdrop-blur-sm border-y border-white/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <div data-aos="fade-right">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/20 text-lime-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
            The Journey
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
            From the City <br /> to the <span className="text-lime-400">Deep Jungle</span>
          </h2>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="shrink-0 w-8 h-8 rounded-full bg-lime-400 flex items-center justify-center text-black font-black">1</div>
              <p className="text-slate-300 font-medium">Take a scenic drive to <strong>Kilometer 18</strong>. We manage the best transport (Tuk-tuk or Van) for your group.</p>
            </div>
            <div className="flex gap-4">
              <div className="shrink-0 w-8 h-8 rounded-full bg-lime-400 flex items-center justify-center text-black font-black">2</div>
              <p className="text-slate-300 font-medium">A guide meets you at the road to lead a <strong>25-minute trek</strong> into the forest, helping with your bags.</p>
            </div>
            <div className="flex gap-4">
              <div className="shrink-0 w-8 h-8 rounded-full bg-lime-400 flex items-center justify-center text-black font-black">3</div>
              <p className="text-slate-300 font-medium">Arrival at Îkü. Briefing on <strong>solar power, dry toilets, and jungle living</strong>.</p>
            </div>
          </div>
        </div>

        <div className="relative" data-aos="fade-left">
          <div className="bg-stone-900 border border-white/10 p-8 rounded-[3rem] relative z-10">
            <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">Always Connected</h3>
            <p className="text-slate-400 mb-8 font-medium">
              We never leave you alone. You’ll have a <strong>direct WhatsApp contact</strong> for emergencies and tour departures. Our guides always accompany you back to your transport.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center text-center">
                <ShieldCheck className="text-lime-400 mb-2" />
                <span className="text-[10px] font-bold uppercase text-stone-500">Guided Entry</span>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center text-center">
                <MapPin className="text-lime-400 mb-2" />
                <span className="text-[10px] font-bold uppercase text-stone-500">Km 18 Road</span>
              </div>
            </div>
          </div>
          {/* Círculo decorativo de fondo */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-lime-400/10 blur-[100px] rounded-full" />
        </div>

      </div>
    </section>
  );
}