import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Target, Eye, Heart, ShieldCheck, Users, 
  Leaf, MapPin, Sparkles, ArrowRight, CheckCircle2 
} from 'lucide-react';
import { siteUrl, telephone } from '@/lib/seo';

// --- SEO: METADATOS DINÁMICOS (SSR) ---
export const metadata: Metadata = {
  title: 'Sobre Nosotros | Rutas del Encanto Col Travel - Turismo en Colombia',
  description: 'Conoce a Rutas del Encanto, agencia líder en turismo sostenible y personalizado en Colombia. RNT 272928. Expertos en experiencias auténticas y logística.',
  keywords: ['Agencia de viajes Colombia', 'Turismo sostenible', 'Rutas del Encanto', 'Viajes personalizados Colombia', 'RNT 272928'],
  alternates: {
    canonical: `${siteUrl}/sobre-nosotros`,
  },
  openGraph: {
    title: 'Descubre la Magia de Colombia con Rutas del Encanto',
    description: 'Diseñamos experiencias que conectan, inspiran y transforman.',
    images: [{ url: '/banner.png', width: 1200, height: 630, alt: 'Sobre Rutas del Encanto' }],
    type: 'website',
  },
};

export default function SobreNosotrosPage() {
  // 1. ESQUEMA JSON-LD (Estructura de Datos para Google)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": `${siteUrl}/#agency`,
        "name": "Rutas del Encanto Col Travel",
        "alternateName": "Rutas del Encanto",
        "url": siteUrl,
        "image": `${siteUrl}/banner2.png`,
        "logo": `${siteUrl}/logo-rutas-del-encanto.png`,
        "telephone": telephone,
        "email": "rutasdelencantocoltravel@gmail.com",
        "priceRange": "$$$",
        "description": "Agencia especializada en experiencias auténticas que revelan la verdadera esencia de Colombia.",
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "CO"
        },
        "hasCertification": [
          { "@type": "Certification", "name": "RNT 272928" },
          { "@type": "Certification", "name": "RNT 204336" }
        ],
        "founder": {
          "@type": "Person",
          "name": "Alejandra Montoya"
        },
        "foundingDate": "2023",
        "numberOfEmployees": "2-10",
        "areaServed": ["CO", "MX", "US", "CA"],
        "sameAs": [
          "https://www.instagram.com/rutasdelencanto",
          "https://www.facebook.com/rutasdelencanto"
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/sobre-nosotros#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": siteUrl },
          { "@type": "ListItem", "position": 2, "name": "Sobre Nosotros", "item": `${siteUrl}/sobre-nosotros` }
        ]
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        "name": "Rutas del Encanto Col Travel",
        "url": siteUrl,
        "logo": `${siteUrl}/logo-rutas-del-encanto.png`,
        "description": "Agencia de viajes colombiana con RNT 272928, especializada en turismo receptivo y experiencias auténticas.",
        "foundingDate": "2023",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bogotá",
          "addressCountry": "CO"
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-[#D46E70] text-slate-900">
      {/* Script inyectado en el servidor */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO SECTION - SSR Optimized */}
      <section className="relative h-[65vh] flex items-center justify-center bg-black ">
        <Image 
          src="/banner2.png" 
          alt="Agencia de viajes Rutas del Encanto Colombia"
          fill
          priority // Carga prioritaria para LCP
          className=" object-cover opacity-50"
          sizes="100vw"
        />
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <span className="text-[#F0C65A] font-black uppercase tracking-[0.3em] text-sm mb-4 block">
            Turismo con Propósito
          </span>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.85]">
            CONECTANDO <br />
            <span className="text-[#FFB8BA]">HISTORIAS</span>
          </h1>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL - Semántica HTML5 */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Texto Descriptivo */}
          <article className="lg:col-span-7 space-y-8">
            <h2 className="text-4xl font-black text-slate-100 leading-tight">
              Diseñamos experiencias que revelan la <span className="text-[#EB268F]">verdadera esencia</span> del país.
            </h2>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                En <strong>Rutas del Encanto</strong>, vamos más allá del turismo tradicional. Somos una agencia colombiana especializada en diseñar experiencias auténticas que conectan a cada viajero con la riqueza cultural y la calidez de nuestra gente.
              </p>
              <p>
                Creemos en un <strong>turismo responsable y sostenible</strong>, donde cada viaje contribuye al desarrollo de las comunidades locales y posiciona a Colombia como uno de los destinos más fascinantes del mundo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Experiencias Personalizadas', 'Aliados Locales de Confianza', 'Gestión Logística VIP', 'Compromiso Sostenible'].map((text) => (
                <div key={text} className="flex items-center gap-3 font-bold text-sm text-slate-100 uppercase tracking-tight">
                  <CheckCircle2 className="text-[#ffeda4]" size={20} aria-hidden="true" />
                  {text}
                </div>
              ))}
            </div>
          </article>

          {/* Sidebar / Badge de Autoridad */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-8 rounded-[3rem] border-2 border-dashed border-slate-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-[#EB268F] p-4 rounded-2xl text-white shadow-lg">
                  <ShieldCheck size={32} aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-black text-slate-800 uppercase tracking-widest">Agencia Legal</span>
                  <h3 className="text-xl font-black text-slate-900">RNT 272928 - 204336</h3>
                  <h3 className="text-xs text-slate-900">NIT 1152184418-7 - 1030526028-4</h3>

                </div>
              </div>
              <span className="text-sm text-slate-900 font-medium italic">
                "Nuestro propósito es conectar a los viajeros con el alma de Colombia, creando experiencias que permanezcan en la memoria para siempre."
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* MISIÓN Y VISIÓN - Grid Cards */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="group p-12 bg-white/5 border border-white/10 rounded-[4rem] hover:bg-white/10 transition-all">
            <Target className="text-[#EB268F] mb-8" size={48} aria-hidden="true" />
            <h3 className="text-3xl font-black text-white mb-6 uppercase">Misión</h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              Diseñar y ofrecer experiencias de viaje inolvidables en Colombia, que conecten, inspiren y superen las expectativas a través de un servicio personalizado y de alta calidad.
            </p>
          </div>
          <div className="group p-12 bg-white/5 border border-white/10 rounded-[4rem] hover:bg-white/10 transition-all">
            <Eye className="text-[#F0C65A] mb-8" size={48} aria-hidden="true" />
            <h3 className="text-3xl font-black text-white mb-6 uppercase">Visión</h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              Ser la agencia líder en turismo receptivo en Colombia, reconocida internacionalmente por la autenticidad de nuestras experiencias y compromiso sostenible.
            </p>
          </div>
        </div>
      </section>

      {/* VALORES - Icon Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-black text-slate-100 mb-16 uppercase tracking-tighter italic">Nuestros Valores</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { t: 'Pasión por Colombia', i: <Heart className="text-[#EB268F]" aria-hidden="true" /> },
            { t: 'Excelencia', i: <Sparkles className="text-[#F0C65A]" aria-hidden="true" /> },
            { t: 'Autenticidad', i: <MapPin className="text-[#EB268F]" aria-hidden="true" /> },
            { t: 'Responsabilidad', i: <Leaf className="text-[#F0C65A]" aria-hidden="true" /> },
            { t: 'Confianza', i: <ShieldCheck className="text-[#EB268F]" aria-hidden="true" /> },
            { t: 'Conexiones', i: <Users className="text-[#F0C65A]" aria-hidden="true" /> },
          ].map((v, index) => (
            <div key={index} className="flex flex-col items-center gap-4">
              <div className="p-6 bg-slate-50 rounded-full group-hover:bg-white transition-colors">
                {v.i}
              </div>
              <h4 className="font-black text-[#ece0c0] uppercase text-sm tracking-widest">{v.t}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto bg-[#D46E70] p-12 md:p-20 rounded-[4rem] text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#EB268F]/20 to-transparent pointer-events-none" />
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-[0.9]">
            ¿LISTO PARA ESCRIBIR <br /> TU PROPIA HISTORIA?
          </h2>
          <Link 
            href="/#contact"
            className="inline-flex items-center gap-4 bg-white text-[#EB268F] px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-transform"
          >
            Contáctanos <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}