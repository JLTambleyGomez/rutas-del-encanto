"use client";
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { hreflangRoutes, HreflangRouteKey } from '@/lib/hreflangRoutes';

export default function Navbar({ lang }: { lang: "es" | "en" | "de" }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen]= useState(false)

  useEffect(() => {setIsOpen(false)
  setIsServicesOpen(false)},
   [pathname]);

  // Bloquear el scroll cuando el menú está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const currentRouteKey = (Object.keys(hreflangRoutes).find(key => {
    const routeValues = Object.values(hreflangRoutes[key as HreflangRouteKey]) as string[];
    return routeValues.includes(pathname);
  }) || "inicio") as HreflangRouteKey;
  
  const translations = hreflangRoutes[currentRouteKey];

  const ui = {
    es: { services: "Servicios", about: "Nosotros", contact: "Contacto", brand: "Amazonas" },
    en: { services: "Services", about: "About Us", contact: "Contact", brand: "Amazon" },
    de: { services: "Leistungen", about: "Über uns", contact: "Kontakt", brand: "Amazonas" },
  }[lang];

  const serviciosNav = [
    { key: 'fixer-bilingue', label: { es: 'Fixer & Crew', en: 'Fixer & Crew', de: 'Fixer Service' } },
    { key: 'permisos-legalidad', label: { es: 'Permisos', en: 'Permits', de: 'Genehmigungen' } },
    { key: 'locaciones-scouting', label: { es: 'Locaciones', en: 'Locations', de: 'Motivsuche' } },
    { key: 'logistica-transporte', label: { es: 'Logística', en: 'Logistics', de: 'Logistik' } },
    { key: 'alojamiento-basecamp', label: { es: 'Alojamiento', en: 'Accommodation', de: 'Unterkunft' } },
    { key: 'preproduccion-tecnica', label: { es: 'Preproducción', en: 'Pre-pro', de: 'Vorproduktion' } },
    { key: 'casting-cultura', label: { es: 'Casting', en: 'Casting', de: 'Casting' } },
  ] as const;

  return (
    <nav className="sticky top-0 z-50 bg-[#1a1919e6]  backdrop-blur-md px-6 py-4 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO */}
        <Link href={hreflangRoutes.inicio[lang]} className="flex gap-4 items-center z-[70]">
          <Image src="/og-circular.png" alt="Logo" width={40} height={40} className="md:w-[45px]" />
          <span className="text-[14px] font-bold text-slate-400 tracking-[0.2em] uppercase">{ui.brand}</span>
        </Link>

        {/* --- DESKTOP MENU --- */}
        <div className="hidden md:flex items-center gap-8">
          {/* ... mismo código de desktop ... */}
          <div className="group relative">
            <button className="text-sm font-bold text-slate-300 group-hover:text-green-500 transition flex items-center gap-1 uppercase">
              {ui.services}
              <svg className="w-3 h-3 group-hover:rotate-180 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className="absolute top-full -left-4 w-64 bg-[#1a1919] shadow-2xl rounded-2xl p-4 border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all mt-2">
              <ul className="space-y-3">
                {serviciosNav.map((s) => (
                  <li key={s.key}>
                    <Link href={hreflangRoutes[s.key as HreflangRouteKey][lang]} className="text-xs font-semibold text-slate-300 hover:text-green-500 block transition">
                      {s.label[lang]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link href={hreflangRoutes["sobre-nosotros"][lang]} className="text-sm font-bold text-slate-300 hover:text-green-500 transition uppercase tracking-widest">{ui.about}</Link>
          <Link href="#footer" className="text-slate-50 px-6 py-2.5 rounded-full text-sm font-bold hover:bg-green-500 transition uppercase">{ui.contact}</Link>
          <div className="flex items-center gap-3 border-l pl-6 border-white/10 ml-2">
            {['en', 'es', 'de'].map((l) => (
              <Link key={l} href={translations[l as "en"|"es"|"de"]} className={`text-[10px] font-black ${lang === l ? 'text-green-500' : 'text-slate-500 hover:text-white'}`}>{l.toUpperCase()}</Link>
            ))}
          </div>
        </div>

        {/* --- MOBILE BOTÓN HAMBURGUESA --- */}
        <button 
          className="md:hidden text-white z-[70] p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-full h-0.5 bg-white transition-all duration-200 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>

     {/* --- MOBILE MENU OVERLAY --- */}
      <div className={`fixed inset-0 bg-black z-[60] h-[85vh] transition-transform duration-500 md:hidden ${isOpen ? 'visible' : 'invisible'}`}>
            
  <div className="flex flex-col h-full bg-black pt-24 px-8 pb-10 overflow-y-auto">
    
    {/* 1. SECCIÓN DESPLEGABLE DE SERVICIOS */}
    <div className="border-b border-white/10">
      <button 
        onClick={() => setIsServicesOpen(!isServicesOpen)}
        className="w-full flex justify-between items-center py-6"
      >
        <span className="text-2xl font-black text-white uppercase tracking-tighter">
          {ui.services}
        </span>
        {/* Icono dinámico */}
        <span className={`text-green-500 text-2xl transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}>
          {isServicesOpen ? '−' : '+'}
        </span>
      </button>
      
      {/* Contenedor colapsable con transición simple */}
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isServicesOpen ? 'max-h-[500px] pb-6 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-y-5 pl-4">
          {serviciosNav.map((s) => (
            <Link 
              key={s.key}
              href={hreflangRoutes[s.key as HreflangRouteKey][lang]}
              className="text-lg font-medium text-slate-400 active:text-green-500"
              onClick={() => setIsOpen(false)}
            >
              {s.label[lang]}
            </Link>
          ))}
        </div>
      </div>
    </div>

    {/* 2. ENLACES PRINCIPALES (Mismo tamaño que el título de servicios) */}
    <div className="flex flex-col">
      <Link 
        href={hreflangRoutes["sobre-nosotros"][lang]} 
        className="py-6 border-b border-white/10 text-2xl font-black text-white uppercase tracking-tighter"
        onClick={() => setIsOpen(false)}
      >
        {ui.about}
      </Link>
      
      <Link 
        href="#footer" 
        className="py-6 border-b border-white/10 text-2xl font-black text-green-500 uppercase tracking-tighter"
        onClick={() => setIsOpen(false)}
      >
        {ui.contact}
      </Link>
    </div>

    {/* 3. SELECTOR DE IDIOMA (Centrado y balanceado) */}
    <div className="mt-auto pt-10 flex justify-between items-center">
      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Language</span>
      <div className="flex gap-6">
        {['en', 'es', 'de'].map((l) => (
          <Link 
            key={l}
            href={translations[l as "en"|"es"|"de"]} 
            className={`text-sm font-black p-2 ${
              lang === l ? 'text-green-500' : 'text-slate-500'
            }`}
          >
            {l.toUpperCase()}
          </Link>
        ))}
      </div>
    </div>
  </div>
</div>
      </div>
    </nav>
  );
}