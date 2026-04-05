'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Facebook, MessageCircle, Mail, Phone, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FF898B] text-white pt-24 pb-12 px-6 overflow-hidden relative">
      {/* Acentos de luz de marca */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#EB268F] rounded-full blur-[120px] opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
          
          {/* 1. Brand Identity */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-2">
              <h3 className="text-3xl font-black tracking-tighter">
                RUTAS DEL <br />
                <span className="text-[#EB268F]">ENCANTO</span>
              </h3>
              <p className="text-[#F0C65A] text-[10px] font-black uppercase tracking-[0.4em]">
                Travel & Logistics
              </p>
            </div>
            <p className="text-slate-100/80 text-sm leading-relaxed max-w-sm">
              Especialistas en experiencias de viaje personalizadas y gestión logística integral. 
              Conectamos tus sueños con los mejores destinos de Colombia y el mundo.
            </p>
            <div className="flex gap-5">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#EB268F] transition-all group">
                <Instagram size={18} className="group-hover:scale-110 transition-transform" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#EB268F] transition-all group">
                <Facebook size={18} className="group-hover:scale-110 transition-transform" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#EB268F] transition-all group">
                <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
              </Link>
            </div>
          </div>

          {/* 2. Quick Navigation */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-white font-black uppercase text-xs tracking-[0.2em] border-l-2 border-[#F0C65A] pl-4">
              Explorar
            </h4>
            <nav className="flex flex-col gap-4 text-sm font-bold text-slate-100">
              <Link href="/tours" className="hover:text-[#EB268F] transition-colors">Nuestros Tours</Link>
              <Link href="/services" className="hover:text-[#EB268F] transition-colors">Servicios VIP</Link>
              <Link href="/#about" className="hover:text-[#EB268F] transition-colors">Sobre Nosotros</Link>
              <Link href="/#contact" className="hover:text-[#EB268F] transition-colors">Contacto</Link>
            </nav>
          </div>

          {/* 3. Legal & Trust */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-white font-black uppercase text-xs tracking-[0.2em] border-l-2 border-[#F0C65A] pl-4">
              Legal
            </h4>
            <nav className="flex flex-col gap-4 text-sm font-bold text-slate-100">
              <Link href="/terms" className="hover:text-[#EB268F] transition-colors">Términos y Condiciones</Link>
              <Link href="/privacy" className="hover:text-[#EB268F] transition-colors">Privacidad</Link>
              <Link href="/cookies" className="hover:text-[#EB268F] transition-colors">Política de Cookies</Link>
            </nav>
          </div>

          {/* 4. Contact Info Direct */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white/10 rounded-[2.5rem] p-8 border border-white/20 space-y-6">
              <h4 className="text-white font-black uppercase text-xs tracking-[0.2em]">Atención Inmediata</h4>
              <div className="space-y-4">
                <a href="mailto:rutasdelencantocoltravel@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#EB268F]">
                    <Mail size={16} />
                  </div>
                  <span className="text-xs font-bold text-white group-hover:text-[#F0C65A] transition-colors break-all">
                    rutasdelencantocoltravel@gmail.com
                  </span>
                </a>
                <a href="tel:+573015862245" className="flex items-center gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#F0C65A]">
                    <Phone size={16} />
                  </div>
                  <span className="text-xs font-bold text-white group-hover:text-[#F0C65A] transition-colors">
                    +57 301 586 2245
                  </span>
                </a>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <ShieldCheck className="text-[#F0C65A]" size={18} />
                <span className="text-[10px] font-black uppercase text-white">RNT 272928 • Certificado</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar con Logos de Colombia y México */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest text-center md:text-left">
            © {currentYear} RUTAS DEL ENCANTO COL TRAVEL. TODOS LOS DERECHOS RESERVADOS.
          </p>
          
          <div className="flex items-center gap-8 bg-white/5 px-6 py-3 rounded-2xl backdrop-blur-sm border border-white/5">
            <div className="flex items-center gap-6">
               <div className="relative w-12 h-8   cursor-help" title="Marca País Colombia">
                  <Image 
                    src="/colombia.png" 
                    alt="Logo Colombia" 
                    fill 
                    className="object-contain"
                  />
               </div>
               <div className="w-[1px] h-6 bg-white/20" />
               <div className="relative w-16 h-8    cursor-help" title="Sello México">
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