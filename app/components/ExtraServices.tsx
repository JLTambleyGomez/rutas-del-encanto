'use client';
import Link from "next/link";
import {
    Compass,
    Map,
    Car,
    Bird,
    Binoculars,
    Tent,
    Ship,
    Waves,
    PhoneCall,
    Globe,
    Anchor,
    Fish
} from 'lucide-react';

const EXTRA_ACTIVITIES = [
    { name: "Zip-lining", icon: <Waves className="rotate-45" size={18} /> },
    { name: "Kayaking", icon: <Ship size={18} /> },
    { name: "Pink Dolphin Watching", icon: <Fish size={18} /> },
    { name: "Jungle Camping", icon: <Tent size={18} /> },
    { name: "Triple Frontier Tour", icon: <Globe size={18} /> },
    { name: "Monkey Island Visit", icon: <Map size={18} /> },
    { name: "Bird Watching", icon: <Bird size={18} /> },
    { name: "Herping (Reptiles & Amphibians)", icon: <Binoculars size={18} /> },
    { name: "Puerto Nariño", icon: <Anchor size={18} /> },
];

export default function ExtraServices() {
    return (
        <section className="py-24 px-6 bg-transparent relative overflow-hidden">
            <div className="max-w-6xl mx-auto">

                {/* Header - Tipografía alineada con el resto de la landing */}
                <div className="text-center mb-16" data-aos="fade-up">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-stone-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
                        Beyond the Reserve
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
                        Seamless <span className="text-lime-400">Logistics</span>
                    </h2>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
                        We act as your <strong>local concierge</strong>, managing all logistics and
                        coordinating with trusted agencies and drivers so you can focus on the experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Tour Management Card */}
                    <div
                        className="bg-stone-900/40 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-[3rem] shadow-xl"
                        data-aos="fade-right"
                    >
                        <div className="flex items-center gap-4 mb-10">
                            <div className="p-3 bg-lime-400/10 rounded-2xl text-lime-400">
                                <Compass size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-white uppercase tracking-tighter leading-none">Tailor-Made Adventures</h3>
                                <p className="text-[10px] text-stone-500 mt-1 uppercase tracking-[0.2em] font-bold">Trusted Partnerships</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {EXTRA_ACTIVITIES.map((activity, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-3.5 bg-white/5 rounded-2xl border border-white/5 hover:border-lime-400/30 transition-all group">
                                    <span className="text-stone-500 group-hover:text-lime-400 transition-colors">
                                        {activity.icon}
                                    </span>
                                    <span className="text-sm text-stone-300 font-bold tracking-tight">{activity.name}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 p-5 bg-stone-950/50 rounded-[2rem] border border-white/5">
                            <p className="text-[11px] text-stone-500 leading-relaxed font-medium">
                                <strong className="text-stone-300 block mb-1 uppercase tracking-wider font-bold">Agency Connection:</strong>
                                We manage bookings and transportation logistics. Please note that activities and their respective transport costs are paid directly to the service providers.
                            </p>
                        </div>
                    </div>

                    {/* Transport & Concierge Card */}
                    <div className="flex flex-col gap-8" data-aos="fade-left">
                        <div className="flex-1 bg-stone-900/40 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-[3rem] text-white flex flex-col justify-between group overflow-hidden relative">
                            <Car className="absolute -right-8 -bottom-8 w-48 h-48 opacity-5 group-hover:scale-110 transition-transform duration-700 text-lime-400" />

                            <div>
                                <h3 className="text-3xl font-black uppercase leading-none mb-4 tracking-tighter">
                                    Transport <br /> Coordination
                                </h3>
                                <p className="text-slate-300 font-semibold max-w-xs leading-relaxed">
                                    We organize your transfers <span className="text-white font-bold">Leticia ↔ Reserve</span> with
                                    reliable drivers from our local network.
                                </p>
                            </div>

                            <div className="mt-8 space-y-3 border-t border-white/5 pt-6">
                                <div className="flex items-center gap-3 text-sm text-slate-300 font-bold uppercase tracking-tight">
                                    <div className="w-1.5 h-1.5 bg-lime-400 rounded-full shadow-[0_0_8px_rgba(163,230,53,0.8)]" />
                                    Direct management for all guests
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-300 font-bold uppercase tracking-tight">
                                    <div className="w-1.5 h-1.5 bg-lime-400 rounded-full shadow-[0_0_8px_rgba(163,230,53,0.8)]" />
                                    Coordination from the Reserve to tours
                                </div>
                            </div>
                        </div>

                        {/* CTA Box */}
                        <div className="flex-1 bg-lime-500 p-8 rounded-[3rem] flex items-center gap-6 group hover:shadow-[0_20px_40px_rgba(163,230,53,0.15)] transition-all cursor-pointer">
                        
                            {/* CTA Box - Ahora redirige al footer */}
                            <Link
                                href="#contact"
                                className="flex-1 bg-lime-500 p-8 rounded-[3rem] flex items-center gap-6 group hover:shadow-[0_20px_40px_rgba(163,230,53,0.15)] transition-all cursor-pointer border-none outline-none"
                            >
                                <div className="shrink-0 p-4 bg-black/10 rounded-full text-black">
                                    <PhoneCall size={32} />
                                </div>
                                <div>
                                    <h4 className="text-black font-black text-xl leading-none uppercase tracking-tighter">
                                        Plan your trip
                                    </h4>
                                    <p className="text-black/80 text-sm mt-2 font-bold tracking-tight">
                                        Contact us to help you organize your full itinerary before your arrival.
                                    </p>
                                </div>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}