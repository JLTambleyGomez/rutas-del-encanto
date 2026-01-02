"use client";
import Link from 'next/link';
import Image from 'next/image';
import { hreflangRoutes, HreflangRouteKey } from '@/lib/hreflangRoutes';

interface FooterProps {
  lang: "es" | "en" | "de";
}

export default function Footer({ lang }: FooterProps) {
  const currentYear = new Date().getFullYear();

  // Diccionario interno de interfaz
  const ui = {
    es: {
      desc: "Líderes en preproducción y logística audiovisual en la cuenca del Amazonas. Especialistas en la triple frontera: Colombia, Brasil y Perú.",
      servicesTitle: "Servicios",
      opsTitle: "Operaciones",
      contactTitle: "Contacto Directo",
      rights: "TODOS LOS DERECHOS RESERVADOS",
      address: "Leticia, Colombia: Km 11.6, Reserva Natural Tanimboca (Base Central)",
      coverage: "Cobertura adicional en Tabatinga (Brasil) y Santa Rosa (Perú).",
      docsTitle: "Recursos Legales",
      cinemaRules: "Normas del Cine en Colombia",
      coproductionGuide: "Guía de Coproducción"
    },
    en: {
      desc: "Leaders in pre-production and audiovisual logistics in the Amazon basin. Specialists in the triple border: Colombia, Brazil, and Peru.",
      servicesTitle: "Services",
      opsTitle: "Operations",
      contactTitle: "Direct Contact",
      rights: "ALL RIGHTS RESERVED",
      address: "Leticia, Colombia: Km 11.6, Tanimboca Nature Reserve (Central Base)",
      coverage: "Additional coverage in Tabatinga (Brazil) and Santa Rosa (Peru).",
      docsTitle: "Legal Resources",
      cinemaRules: "Film Regulations in Colombia",
      coproductionGuide: "Co-production Guide"
    },
    de: {
      desc: "Führend in der Vorproduktion und audiovisuellen Logistik im Amazonasbecken. Spezialisten im Dreiländereck: Kolumbien, Brasilien und Peru.",
      servicesTitle: "Leistungen",
      opsTitle: "Einsatzgebiete",
      contactTitle: "Direktkontakt",
      rights: "ALLE RECHTE VORBEHALTEN",
      address: "Leticia, Kolumbien: Km 11,6, Tanimboca Naturschutzgebiet (Hauptbasis)",
      coverage: "Zusätzliche Abdeckung in Tabatinga (Brasilien) und Santa Rosa (Peru).",
      docsTitle: "Rechtliche Ressourcen",
      cinemaRules: "Filmvorschriften in Kolumbien",
      coproductionGuide: "Leitfaden für Koproduktionen"

    }
  }[lang];

  // Etiquetas de los servicios según idioma
  const serviceLabels = {
    es: { "permisos-legalidad": "Permisos y Legalidad", "fixer-bilingue": "Fixer & Crew Bilingüe", "locaciones-scouting": "Locaciones & Scouting", "logistica-transporte": "Logística & Transporte", "alojamiento-basecamp": "Alojamiento & Base Camp", "preproduccion-tecnica": "Preproducción Técnica", "casting-cultura": "Casting & Cultura" },
    en: { "permisos-legalidad": "Permits & Legal", "fixer-bilingue": "Bilingual Fixer", "locaciones-scouting": "Location Scouting", "logistica-transporte": "Logistics & Transport", "alojamiento-basecamp": "Accommodation", "preproduccion-tecnica": "Pre-production", "casting-cultura": "Casting & Culture" },
    de: { "permisos-legalidad": "Genehmigungen", "fixer-bilingue": "Fixer Service", "locaciones-scouting": "Motivsuche", "logistica-transporte": "Logistik & Transport", "alojamiento-basecamp": "Unterkunft", "preproduccion-tecnica": "Vorproduktion", "casting-cultura": "Casting & Kultur" }
  }[lang];

  const servicesKeys = [
    'permisos-legalidad', 'fixer-bilingue', 'locaciones-scouting',
    'logistica-transporte', 'alojamiento-basecamp', 'preproduccion-tecnica', 'casting-cultura'
  ] as const;

  return (
    <footer id="footer" className="bg-[#101010] text-white pt-20 pb-10 px-6 border-t border-slate-800 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* IDENTIDAD */}
          <div className="space-y-6">
            <Image src="/og-image.png" alt="Go Mad Productions" width={100} height={100} />
            <p className="text-slate-400 text-sm leading-relaxed">{ui.desc}</p>
            <div className="flex gap-4 items-center">
              {['ES', 'EN', 'DE', 'PT'].map(l => (
                <span key={l} className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded text-slate-300">{l}</span>
              ))}
            </div>
          </div>

          {/* SERVICIOS (SEO Dinámico) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-green-500 mb-6">{ui.servicesTitle}</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {servicesKeys.map(key => (
                <li key={key}>
                  <Link href={hreflangRoutes[key as HreflangRouteKey][lang]} className="hover:text-white transition">
                    {serviceLabels[key as keyof typeof serviceLabels]}
                  </Link>
                </li>
              ))}

             
            </ul>
          </div>

          {/* OPERACIONES */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-green-500 mb-6">{ui.opsTitle}</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-green-600">📍</span>
                <span>{ui.address}</span>
              </li>
              <li className="flex items-center gap-2 text-xs border-t border-slate-800 pt-3 mt-3 italic text-slate-500">
                {ui.coverage}
              </li>
               {/* SECCIÓN DE DOCUMENTOS PDF */}
              <li className="pt-4 mt-4 border-t border-slate-800">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-tighter mb-2">{ui.docsTitle}</p>
                <a
                  href="/Cartilla - Normas del Cine en Colombia.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-green-500 transition text-xs py-1"
                >
                  📄 {ui.cinemaRules}
                </a>
              </li>
              <li>
                <a
                  href="/Guia_de_Coproduccin.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-green-500 transition text-xs py-1"
                >
                  📄 {ui.coproductionGuide}
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACTO */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-green-500 mb-6">{ui.contactTitle}</h3>
            <div className="space-y-4">
              <a href="tel:+573123196246" className="block group">
                <span className="text-xs text-slate-500 block">WhatsApp</span>
                <span className="text-lg font-bold group-hover:text-green-500 transition">+57 312 3196246</span>
              </a>
              <a href="mailto:contact@gomadproductions.com" className="block group">
                <span className="text-xs text-slate-500 block">Email</span>
                <span className="text-sm font-mono group-hover:text-green-500 transition">contact@gomadproductions.com</span>
              </a>
              <div className="pt-4 flex gap-4">
                <a href="https://instagram.com/gomadproductions" target="_blank" className="text-slate-400 hover:text-white text-xl">IG</a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
          <p>© {currentYear} GO MAD PRODUCTIONS. {ui.rights}.</p>
          <div className="flex gap-6">
            <span className="text-slate-700">|</span>
            <span className="text-green-900">GOMADPRODUCTIONS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}