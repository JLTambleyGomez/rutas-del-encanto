'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Facebook, MessageCircle, Mail, Phone, ShieldCheck, AlertTriangle } from 'lucide-react';
import { telephone,telephone2 } from '@/lib/seo';
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#BF5557] text-white pt-24 pb-12 px-6 overflow-hidden relative">
      {/* Acentos de luz de marca */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#EB268F] rounded-full blur-[120px] opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
          
          {/* 1. Brand Identity */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-2">
              <h3 className="text-3xl font-black tracking-tighter text-white">
                RUTAS DEL <br />
                <span className="text-white">ENCANTO</span>
              </h3>
              <p className="text-white/90 text-[10px] font-black uppercase tracking-[0.4em]">
                Travel & Logistics
              </p>
            </div>
            <p className="text-white text-sm leading-relaxed max-w-sm">
              Rutas del Encanto actúa como intermediario profesional entre el viajero y los prestadores de servicios turísticos. Conectamos sueños con los mejores destinos de Colombia.
            </p>
            <div className="flex gap-5">
              <Link href="https://instagram.com" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#EB268F] transition-all group">
                <Instagram size={20} className="group-hover:scale-110 transition-transform" aria-hidden="true" />
                <span className="sr-only">Instagram Rutas del Encanto</span>
              </Link>
              <Link href="https://facebook.com" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#EB268F] transition-all group">
                <Facebook size={20} className="group-hover:scale-110 transition-transform" aria-hidden="true" />
                <span className="sr-only">Facebook Rutas del Encanto</span>
              </Link>
              <Link href="https://wa.me/573015862245" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#EB268F] transition-all group">
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" aria-hidden="true" />
                <span className="sr-only">WhatsApp Rutas del Encanto</span>
              </Link>
            </div>
          </div>

          {/* 2. Legal & Políticas (Ley 1581) */}
          <div className="lg:col-span-4 space-y-8">
            <h4 className="text-white font-black uppercase text-xs tracking-[0.2em] border-l-2 border-[#F0C65A] pl-4">
              Políticas y Legal
            </h4>
            <nav className="flex flex-col gap-4 text-sm font-bold text-white">
              <Link href="/terminos-y-condiciones" className="hover:text-[#EB268F] transition-colors">Términos y condiciones</Link>
              <Link href="/privacidad" className="hover:text-[#EB268F] transition-colors">Política de privacidad</Link>
              <Link href="/sostenibilidad-y-turismo-responsable" className="hover:text-[#EB268F] transition-colors">Sostenibilidad y turismo responsable</Link>
              <Link href="/politicas-de-cumplimiento" className="hover:text-[#EB268F] transition-colors">Políticas de cumplimiento</Link>
              <Link href="/pqrs" className="hover:text-[#EB268F] transition-colors">PQRS</Link>
            </nav>
            <div className="pt-4 border-t border-white/10">
               <p className="text-[10px] font-bold text-white/90 uppercase leading-relaxed">
                 RNT: 272928 — 204336 <br />
                 NIT: 1152184418-7 — 1030526028-4
               </p>
            </div>
          </div>

          {/* 3. Contact Info Direct (Doble Teléfono) */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white/10 rounded-[2.5rem] p-8 border border-white/20 space-y-6">
              <h4 className="text-white font-black uppercase text-xs tracking-[0.2em]">Atención Inmediata</h4>
              <div className="space-y-4">
                <a href="mailto:info@rutasdelencanto.com" className="flex items-center gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#EB268F]">
                    <Mail size={16} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-white group-hover:text-[#F0C65A] transition-colors break-all">
                    info@rutasdelencanto.com
                  </span>
                </a>
                
                {/* Teléfono 1 */}
                <a href={`tel:${telephone}`} className="flex items-center gap-4 group" aria-label={`Llamar al ${telephone}`}>
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#F0C65A]">
                    <Phone size={16} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-white group-hover:text-[#F0C65A] transition-colors">
                     {telephone}
                  </span>
                </a>

                {/* Teléfono 2 */}
                <a href={`tel:${telephone2}`} className="flex items-center gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#F0C65A]">
                    <Phone size={16} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-white group-hover:text-[#F0C65A] transition-colors">
                    {telephone2}
                  </span>
                </a>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <ShieldCheck className="text-white" size={18} aria-hidden="true" />
                <span className="text-[10px] font-black uppercase text-white">Operador Legal Colombia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mensaje ESCNNA y Prevención */}
        <div className="mb-6 p-6 bg-red-950/40 border border-red-900/50 rounded-3xl text-center">
          <p className="text-[10px] md:text-xs font-black text-white uppercase tracking-tighter flex items-center justify-center gap-2">
            <AlertTriangle size={14} className="text-[#F0C65A]" aria-hidden="true" />
            “Rechazamos la explotación sexual de menores y el uso indebido del turismo para actividades ilícitas”
          </p>
        </div>

        {/* Marco Normativo */}
        <div className="mb-12 px-6 text-center">
          <p className="text-[9px] font-bold text-white/90 uppercase tracking-widest mb-1">Marco Normativo</p>
          <p className="text-[9px] text-white/80 leading-relaxed max-w-4xl mx-auto">
            Las políticas de Rutas del Encanto y Colombia Voyages se desarrollan conforme a la legislación colombiana vigente, incluyendo la Ley General de Turismo (Ley 300 de 1996 y sus modificaciones), la Ley 679 de 2001, la Ley 1336 de 2009, la Ley 1098 de 2006, la Ley 1480 de 2011, la Ley 1581 de 2012 y el Decreto 1074 de 2015, entre otras normas aplicables.
          </p>
        </div>

        {/* Bottom Bar con Logos */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-bold text-white/90 uppercase tracking-widest text-center md:text-left">
            © {currentYear} RUTAS DEL ENCANTO COL TRAVEL. TODOS LOS DERECHOS RESERVADOS.
          </p>
          
          <div className="flex items-center gap-8 bg-white/5 px-6 py-3 rounded-2xl backdrop-blur-sm border border-white/5">
            <div className="flex items-center gap-6">
               <div className="relative w-12 h-8 cursor-help" title="Marca País Colombia">
                  <Image 
                    src="/colombia.png" 
                    alt="Logo Colombia" 
                    fill 
                    className="object-contain"
                  />
               </div>
               <div className="w-[1px] h-6 bg-white/20" />
               <div className="relative w-16 h-8 cursor-help" title="Sello México">
                  <Image 
                    src="/mexico.png" 
                    alt="Logo México" 
                    fill 
                    className="object-contain"
                  />
               </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;