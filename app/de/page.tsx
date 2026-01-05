import Link from 'next/link';
import { siteUrl } from '@/lib/seo';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';
import { Metadata } from "next";
import Marquee from '../components/Marquee';
import OurWorkSection from '../components/OurWorkSection';
import Image from 'next/image';

export const metadata: Metadata = {
  title: "Audiovisuelle Produktion im Amazonas | Go Mad Productions",
  description: "Führend in Logistik und Fixer-Services im Dreiländereck (Kolumbien, Brasilien, Peru). Exklusive Locations, Drehgenehmigungen und mehrsprachiger Support.",
  keywords: [
    "Filmproduktion Amazonas", 
    "Fixer Leticia", 
    "Dschungel-Dreh", 
    "Filmlogistik Kolumbien", 
    "Indigenes Casting", 
    "Drehgenehmigungen Amazonas",
    "Produktion Dreiländereck",
    "Lokaler Fixer Kolumbien",
    "Motivsuche Amazonas",
    "Dokumentarfilm Produktion Amazon",
    "Flusstransport Film"
  ],
  alternates: makeAlternates("inicio", "de"),
};

export default function HomeDE() {
const mainSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#organization`,
    "mainEntityOfPage": { "@type": "WebPage", "@id": `${siteUrl}/de` },
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Umfassende Produktionsdienstleistungen Amazonas",
        "itemListElement": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Drehgenehmigungen & Rechtliche Verwaltung",
                    "serviceType": "Legal Production Support",
                    "url": `${siteUrl}${hreflangRoutes["permisos-legalidad"].de}`,
                    "description": "Bearbeitung von Umweltlizenzen, Drohnengenehmigungen und Protokollen für indigene Konsultationen."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Kulturberatung & Lokales Casting",
                    "serviceType": "Cultural Consulting and Casting",
                    "url": `${siteUrl}${hreflangRoutes["casting-cultura"].de}`,
                    "description": "Ethnographisches Casting und Protokolle mit den Gemeinschaften der Ticuna, Yagua und Cocama."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Zweisprachiger Fixer & Crew-Support",
                    "serviceType": "Production Fixer Services",
                    "url": `${siteUrl}${hreflangRoutes["fixer-bilingue"].de}`,
                    "description": "Unterstützung vor Ort auf Englisch, Deutsch, Serbisch, Portugiesisch und Spanisch."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Locations & Technische Motivsuche",
                    "serviceType": "Location Scouting",
                    "url": `${siteUrl}${hreflangRoutes["locaciones-scouting"].de}`,
                    "description": "Zugang zu privaten Urwaldreservaten und technisches Scouting mit GPS/Starlink."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Produktionslogistik & Flusstransport",
                    "serviceType": "Production Logistics",
                    "url": `${siteUrl}${hreflangRoutes["logistica-transporte"].de}`,
                    "description": "Transport von schwerem Equipment und Personal über das Dreiländereck hinweg."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Technische Vorproduktion",
                    "serviceType": "Audio-Visual Pre-production",
                    "url": `${siteUrl}${hreflangRoutes["preproduccion-tecnica"].de}`,
                    "description": "Drehbuch-Breakdown, Budgetierung und Risikomanagement im Dschungel."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Unterkunft & Basislager",
                    "serviceType": "Production Base Camp and Housing",
                    "url": `${siteUrl}${hreflangRoutes["alojamiento-basecamp"].de}`,
                    "description": "Verwaltung von Unterkünften für Filmcrews in Leticia und im tiefen Dschungel. Basislager mit Strom, Starlink und Catering."
                }
            }
        ]
    }
};
  return (
    <main className="text-slate-900">

      {/* HERO SECTION */}
      <section className="relative bg-[#0000009c] text-white py-24 px-6 overflow-hidden">
        <Image data-aos="fade" data-aos-delay="500" src="/hero.jpg" className='absolute inset-0 object-cover -z-10' alt="Go Mad Productions Hero" fill />
        <div className="max-w-6xl mx-auto relative z-10 p-6 rounded-xl">
          <span data-aos="fade" className="text-slate-300 font-bold tracking-widest uppercase text-sm">Audiovisuelle Produktion auf Weltklasse-Niveau</span>
          <h1 data-aos="fade-up" className="text-5xl md:text-5xl font-black mt-4 mb-8 leading-none italic uppercase">
            Wir beherrschen den <span className="text-green-600 text-outline">Dschungel</span>,<br />
            Wir ermöglichen Ihre <span className="text-green-600">Vision</span>.
          </h1>
          <p data-aos="fade" className="text-xl text-slate-300 max-w-2xl mb-10">
            Zweisprachige Fixer und technische Logistik an der Grenze zwischen <strong>Kolumbien, Brasilien und Peru</strong>. Wir verwandeln die Komplexität des Amazonas in ein kontrolliertes Filmset.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="#services" className="bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold transition">Unsere Leistungen</Link>
            <Link href="#footer" className="border border-white hover:bg-white hover:text-slate-900 text-white px-8 py-4 rounded-full font-bold transition">Projekt anfragen</Link>
          </div>
        </div>
      </section>

      {/* SERVICES MATRIX */}
      <section id="services" className="py-24 relative px-6 overflow-hidden">
        <Image
          src="/filming.jpg"
          className="fixed bg-fixed inset-0 object-cover -z-10 opacity-20 select-none pointer-events-none"
          alt="Amazonas Hintergrund Go Mad"
          fill
          priority
        />

        <div className="max-w-7xl mx-auto">
          <header className="max-w-3xl mb-16">
            <h2 data-aos="fade-right" className="text-4xl md:text-4xl text-white font-black uppercase tracking-tighter mb-4">
              Produktions <span className="text-green-600">Leistungen</span>
            </h2>
            <p data-aos="fade-left" className="text-slate-400 text-lg border-l-2 border-green-600 pl-6">
              Ganzheitliche Lösungen für Vorproduktion und Logistik im Amazonasbecken.
              Lokale Expertise mit internationalen Standards.
            </p>
          </header>

          <div data-aos="fade-right" data-aos-delay="500" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

            {[
              {
                title: "Genehmigungen & Rechtliches",
                desc: "Verwaltung mit Nationalparks, Aerocivil für Drohnen und Protokolle für indigene Konsultationen.",
                link: hreflangRoutes["permisos-legalidad"].de
              },
              {
                title: "Zweisprachiger Fixer",
                desc: "Support in 5 Sprachen und kulturelle Vermittlung für ausländische Filmcrews.",
                link: hreflangRoutes["fixer-bilingue"].de
              },
              {
                title: "Locations & Scouting",
                desc: "Zugang zu privaten Urwaldreservaten, Gemeinden und grenzüberschreitenden Szenarien.",
                link: hreflangRoutes["locaciones-scouting"].de
              },
              {
                title: "Logistik & Transport",
                desc: "Spezialisierter Flusstransport und Frachtmanagement im Dreiländereck.",
                link: hreflangRoutes["logistica-transporte"].de
              },
              {
                title: "Unterkunft & Basislager",
                desc: "Camp-Management mit Starlink-Konnektivität und hochwertigem Catering.",
                link: hreflangRoutes["alojamiento-basecamp"].de
              },
              {
                title: "Technische Vorproduktion",
                desc: "Drehbuch-Breakdown, realistische Budgetierung und umfassende Risikomanagement-Protokolle.",
                link: hreflangRoutes["preproduccion-tecnica"].de
              },
              {
                title: "Casting & Kultur",
                desc: "Ethnographisches Casting und Einbindung lokaler Talente unter ethischen Standards.",
                link: hreflangRoutes["casting-cultura"].de
              }
            ].map((item, index) => (
              <Link
                key={index}
                href={item.link}
                className="group flex flex-col justify-between p-8 border border-white/10 bg-[#0c0c0c56] hover:bg-white transition-all duration-300 min-h-[320px]"
              >
                <div>
                  <span className="text-green-600 font-mono text-xs mb-6 block opacity-50 group-hover:opacity-100">
                    0{index + 1}
                  </span>
                  <h3 className="text-xl text-white font-bold mb-4 group-hover:text-black transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 group-hover:text-slate-600 text-sm leading-relaxed transition-colors">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-8 flex items-center justify-between border-t border-white/5 group-hover:border-black/10 transition-colors">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white group-hover:text-black">
                    Anfragen
                  </span>
                  <span className="text-green-600 group-hover:text-black transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            ))}

            <Link
              href="/de/#footer"
              className="group flex flex-col justify-center items-center p-8 transition-colors min-h-[320px] text-center"
            >
              <h3 className="text-2xl text-white font-black uppercase mb-2">Mehr nötig?</h3>
              <p className="text-slate-300 text-sm mb-6">Wir entwerfen maßgeschneiderte Lösungen für komplexe Projekte.</p>
              <span className="bg-black hover:bg-green-700 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                Kontakt
              </span>
            </Link>

          </div>
        </div>
      </section>

      {/* E-E-A-T SECTION */}
      <section className="bg-slate-50 py-20 px-6 border-y border-slate-200">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter leading-none">Über 10 Jahre Erfahrung im <span className="text-green-600">Dreiländereck</span></h2>
              <p className="text-lg text-slate-600 mb-6">
                Go Mad Productions ist nicht nur eine Service-Agentur; wir sind ein Netzwerk lokaler Experten mit festem Sitz in Leticia. Wir verstehen die Gesetze von <strong>Kolumbien, Brasilien und Peru</strong> als ein einziges Territorium.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="border-l-4 border-green-600 pl-4">
                  <span className="block text-2xl font-bold">100%</span>
                  <span className="text-xs text-slate-500 uppercase font-bold">Erfolg bei Genehmigungen</span>
                </div>
                <div className="border-l-4 border-green-600 pl-4">
                  <span className="block text-2xl font-bold">5+</span>
                  <span className="text-xs text-slate-500 uppercase font-bold">Fließende Sprachen</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-2 shadow-2xl rounded-2xl rotate-2">
              <div className="aspect-video bg-slate-200 rounded-xl flex items-center justify-center text-slate-400 italic relative overflow-hidden">
                <Image src="/filming-location.jpg" alt="Go Mad Productions Team" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <OurWorkSection lang="de" />


      {/* FAQ SECTION */}
      <section className="py-20 relative px-6 max-w-3xl mx-auto text-center">
        <div className='fixed inset-0 bg-[#1a1919] -z-50'></div>
        <h2 className="text-3xl text-white font-bold mb-10">FAQ zur Produktion im Amazonas</h2>
        <div className="text-left space-y-8">
          <div>
            <h4 className="font-bold text-lg text-green-400 mb-2">Ist es sicher, in Leticia und den Grenzgebieten zu drehen?</h4>
            <p className="text-slate-300 text-sm">Absolut. Leticia ist ein sicherer Knotenpunkt in der Region. Go Mad Productions organisiert Eskorten und private Sicherheitsprotokolle für die Crew.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg text-green-400 mb-2">Was ist die beste Jahreszeit für Dreharbeiten?</h4>
            <p className="text-slate-300 text-sm">Das hängt von Ihrer Vision ab: Die &apos;Hochwasser-Saison&apos; (Januar–Mai) ist ideal für Bootsfahrten durch überflutete Wälder, während &apos;Niedrigwasser&apos; (Juli–Oktober) Strände und Landpfade freigibt.</p>
          </div>
        </div>
      </section>

      <Marquee />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(mainSchema) }} />
    </main>
  );
}