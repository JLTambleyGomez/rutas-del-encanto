'use client';
import { Mail, Phone, Instagram, Facebook, MessageCircle, MapPin, ShieldCheck, User } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import {  telephone,telephone2 } from '@/lib/seo';

const ContactSection = () => {
  const agents = [
    {
      name: "Alejandra",
      lastName: "Montoya",
      rnt: "272928",
      phone: telephone,
      waLink: "https://wa.me/" + telephone,
      qr: "/qrig.png",
      email: "rutasdelencantocoltravel@gmail.com"
    },
    {
      name: "Felipe",
      lastName: "Vásquez",
      rnt: "204336",
      phone: telephone2,
      waLink: "https://wa.me/" + telephone2,
      qr: "/qrwsp.jpeg",
      email: "Colombiavoyages.reservas@gmail.com"
    }
  ];

  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-[#C41C66] overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[150px] opacity-30" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#F0C65A] rounded-full blur-[150px] opacity-40" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-white text-5xl md:text-6xl font-black tracking-tighter mb-4">
            Nuestros <span className="text-[#F0C65A]">Expertos</span>
          </h2>
          <p className="text-pink-100 text-xs font-black uppercase tracking-[0.5em]">Asesoría Turística Profesional</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {agents.map((agent, idx) => (
            <div 
              key={idx}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[3.5rem] p-8 md:p-12 shadow-2xl hover:bg-white/15 transition-all group"
              data-aos={idx === 0 ? "fade-right" : "fade-left"}
            >
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                
                {/* Info Personal */}
                <div className="flex-1 space-y-6">
                  <div>
                    <h3 className="text-white text-4xl font-black leading-tight tracking-tighter">
                      {agent.name} <br />
                      <span className="text-[#F0C65A]">{agent.lastName}</span>
                    </h3>
                    <div className="mt-4 flex items-center justify-center md:justify-start gap-2 text-[#F0C65A]">
                      <ShieldCheck size={16} aria-hidden="true" />
                      <span className="text-[11px] font-black uppercase tracking-widest">RNT {agent.rnt}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Link href={agent.waLink} className="flex items-center gap-4 text-white hover:text-[#F0C65A] transition-all group/link" aria-label={`Contactar por WhatsApp al ${agent.phone}`}>
                      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover/link:bg-white group-hover/link:text-[#EB268F] transition-all">
                        <Phone size={20} aria-hidden="true" />
                      </div>
                      <span className="font-bold text-sm tracking-tight">{agent.phone}</span>
                    </Link>
                    <Link href={`mailto:${agent.email}`} className="flex items-center gap-4 text-white hover:text-[#F0C65A] transition-all group/link">
                      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover/link:bg-white group-hover/link:text-[#EB268F] transition-all">
                        <Mail size={20} aria-hidden="true" />
                      </div>
                      <span className="font-bold text-[10px] md:text-xs truncate max-w-[180px] md:max-w-none">{agent.email}</span>
                    </Link>
                  </div>
                </div>

                {/* QR Box Compacto */}
                <div className="bg-white p-6 rounded-[2.5rem] shadow-xl flex flex-col items-center justify-center shrink-0">
                  <div className="relative w-32 h-32 mb-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-100">
                    <Image 
                      src={agent.qr} 
                      alt={`WhatsApp QR ${agent.name}`} 
                      fill 
                      className="object-contain p-2"
                    />
                  </div>
                  <p className="text-slate-900 font-black uppercase text-[8px] tracking-[0.1em] text-center">
                    Escanea para <br /> <span className="text-[#EB268F]">Conectar</span>
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Footer Institucional Compacto */}
        <div className="mt-16 flex flex-col items-center gap-8" data-aos="fade-up">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 bg-white/5 backdrop-blur-md p-6 rounded-[2.5rem] border border-white/10">
            <div className="flex items-center gap-4">
               <div className="relative w-12 h-6 opacity-80">
                  <Image src="/colombia.png" alt="Colombia" fill className="object-contain" />
               </div>
               <div className="w-[1px] h-6 bg-white/20" />
               <div className="relative w-14 h-6 opacity-80">
                  <Image src="/mexico.png" alt="México" fill className="object-contain" />
               </div>
            </div>
            <p className="text-white/60 text-[8px] font-black uppercase tracking-widest text-center flex items-center">
              Marcas registradas propiedad de la Secretaría de Turismo
            </p>
          </div>

          <div className="group bg-slate-900/40 backdrop-blur-xl px-10 py-4 rounded-full border border-white/10 flex items-center gap-4">
            <MapPin size={16} className="text-[#F0C65A]" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="text-white font-black uppercase tracking-[0.2em] text-[9px]">Bogotá, Colombia</span>
              <span className="text-slate-400 font-bold uppercase tracking-tighter text-[8px]">Operación Nacional e Internacional</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;