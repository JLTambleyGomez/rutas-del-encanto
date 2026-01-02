"use client";
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { hreflangRoutes, HreflangRouteKey } from '@/lib/hreflangRoutes';

export default function Navbar({ lang }: { lang: "es" | "en" | "de" }) {
  const pathname = usePathname();

  // 1. Buscamos automáticamente la routeKey basándonos en la URL actual
const currentRouteKey = (Object.keys(hreflangRoutes).find(key => {
  // Hacemos cast de los valores a string[] para que coincidan con pathname
  const routeValues = Object.values(hreflangRoutes[key as HreflangRouteKey]) as string[];
  return routeValues.includes(pathname);
}) || "inicio") as HreflangRouteKey;
  const translations = hreflangRoutes[currentRouteKey];

  // 2. Traducciones rápidas de UI
  const ui = {
    es: { services: "Servicios", about: "Nosotros", contact: "Contacto", brand: "Amazonas" },
    en: { services: "Services", about: "About Us", contact: "Contact", brand: "Amazon" },
    de: { services: "Leistungen", about: "Über uns", contact: "Kontakt", brand: "Amazonas" },
  }[lang];

  const serviciosNav = [
    { key: 'fixer-bilingue', label: { es: 'Fixer & Crew Bilingüe', en: 'Bilingual Fixer', de: 'Zweisprachiger Fixer' } },
    { key: 'permisos-legalidad', label: { es: 'Permisos & Legalidad', en: 'Permits & Legal', de: 'Genehmigungen' } },
    { key: 'locaciones-scouting', label: { es: 'Locaciones & Scouting', en: 'Location Scouting', de: 'Motivsuche' } },
    { key: 'logistica-transporte', label: { es: 'Logística & Transporte', en: 'Logistics & Transport', de: 'Logistik' } },
    { key: 'alojamiento-basecamp', label: { es: 'Alojamiento & Base Camp', en: 'Accommodation', de: 'Unterkunft' } },
    { key: 'preproduccion-tecnica', label: { es: 'Preproducción Técnica', en: 'Pre-production', de: 'Vorproduktion' } },
    { key: 'casting-cultura', label: { es: 'Casting & Cultura', en: 'Casting & Culture', de: 'Casting & Kultur' } },
  ] as const;

  return (
    <nav className="sticky top-0 z-50 bg-[#1a1919b2] backdrop-blur-md px-6 py-4 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO */}
        <Link href={hreflangRoutes.inicio[lang]} className="flex gap-4 items-center">
          <Image src="/og-circular.png" alt="Logo" width={45} height={45} />
          <span className="text-[14px] font-bold text-slate-400 tracking-[0.2em] uppercase">{ui.brand}</span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8">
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
          <Link href="#footer" className=" text-slate-50 px-6 py-2.5 rounded-full text-sm font-bold hover:bg-green-500 hover:text-white transition uppercase">{ui.contact}</Link>

          {/* SELECTOR DE IDIOMA - Usa las traducciones detectadas automáticamente */}
          <div className="flex items-center gap-3 border-l pl-6 border-white/10 ml-2">
            {['en', 'es', 'de'].map((l) => (
              <Link 
                key={l}
                href={translations[l as "en"|"es"|"de"]} 
                className={`text-[10px] font-black ${lang === l ? 'text-green-500' : 'text-slate-500 hover:text-white'}`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}