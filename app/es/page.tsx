import Link from 'next/link';
import { siteUrl } from '@/lib/seo';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';
import { Metadata } from "next";
import Marquee from '../components/Marquee';
import OurWorkSection from '../components/OurWorkSection';
import Image from 'next/image';

export const metadata: Metadata={
    title: "Producción Audiovisual en el Amazonas",
    description: "Líderes en logística audiovisual y fixers en la triple frontera (Colombia, Brasil, Perú). Locaciones exclusivas, permisos legales y soporte bilingüe en Leticia.",
keywords: [
    "Producción audiovisual Amazonas", 
    "Fixer Leticia", 
    "Rodaje selva", 
    "Logística cine Colombia", 
    "Casting indígena", 
    "Permisos rodaje Amazonas",
    "Producción Triple Frontera",
    "Local fixer Colombia",
    "Location scouting Amazonas",
    "Documentary production Amazon",
    "Transporte fluvial rodaje"
  ],    alternates: makeAlternates("inicio", "es"),

};

export default function HomeES() {
    const mainSchema = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "GoMad Productions",
        "alternateName": "GoMad Amazonas",
        "description": "Servicios integrales de producción, logística y fixers para cine y TV en la cuenca del Amazonas (Colombia, Brasil, Perú).",
        "url": "https://gomadproductions.com/es",
         "logo": `${siteUrl}/og-circular.png`,
        "image": `${siteUrl}/filming.jpg`,
        "telephone": "+573123196246",
        "priceRange": "$$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Leticia, Amazonas",
            "addressLocality": "Leticia",
            "addressRegion": "Amazonas",
            "postalCode": "910001", 
            "addressCountry": "CO"
        },
        "knowsAbout": [
            "Film Production", "Logistics", "Cultural Consulting", "Location Scouting", "Legal Permits"
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Servicios Integrales de Producción Amazonas",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Permisos de Rodaje y Gestión Legal",
                         "url": `${siteUrl}${hreflangRoutes["permisos-legalidad"].es}`,
                        
                        "description": "Tramitación de licencias ambientales, drones y consulta previa indígena."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Asesoría Cultural y Casting Local",
                        "url": `${siteUrl}${hreflangRoutes["casting-cultura"].es}`,
                        "description": "Casting etnográfico y protocolos con comunidades Ticuna, Yagua y Cocama."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Fixer Multilingüe y Equipo Bilingüe",
                         "url": `${siteUrl}${hreflangRoutes["fixer-bilingue"].es}`,

                        "description": "Soporte de campo en Inglés, Alemán, Serbio, Portugués y Español."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Locaciones y Scouting Técnico",
                        "url": `${siteUrl}${hreflangRoutes["locaciones-scouting"].es}`,

                        "description": "Acceso a reservas privadas de selva virgen y scouting con GPS/Starlink."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Logística de Producción y Transporte Fluvial",
                        "url": `${siteUrl}${hreflangRoutes["logistica-transporte"].es}`,
                        "description": "Transporte de equipos pesados y personal en la triple frontera."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Soporte de Preproducción Audiovisual",
                        "url": `${siteUrl}${hreflangRoutes["preproduccion-tecnica"].es}`,
                        "description": "Desglose de guion, presupuestos y gestión de riesgos en selva."
                    }
                },
                 {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Alojamiento y Base Camp",
                        "url": `${siteUrl}${hreflangRoutes["alojamiento-basecamp"].es}`,
                        "description": "Gestión de alojamiento para crews de cine en Leticia y selva profunda. Base camps con energía, conectividad Starlink y catering."
                    }
                }
            ]
        }
    };

    return (
        <main className="text-slate-900  " >

            {/* HERO SECTION: SEO de alto impacto */}
            <section  className="relative bg-[#0000009c] text-white py-24 px-6 overflow-hidden">
                <Image data-aos="fade" data-aos-delay="500" src="/hero.jpg" className='absolute inset-0 object-cover -z-10' alt="Hero de Go Mad Productions" fill />
                <div className="max-w-6xl mx-auto  relative z-10 p-6 rounded-xl">
                    <span data-aos="fade" className="text-slate-300 font-bold tracking-widest uppercase text-sm">Producción Audiovisual de Clase Mundial</span>
                    <h1 data-aos="fade-up" className="text-5xl md:text-5xl font-black mt-4 mb-8 leading-none italic uppercase">
                        Dominamos la <span className="text-green-600 text-outline">Selva</span>,<br />
                        Facilitamos su <span className="text-green-600">Visión</span>.
                    </h1>
                    <p  data-aos="fade" className="text-xl  text-slate-300 max-w-2xl mb-10">
                        Fixers bilingües y logística técnica en la frontera entre <strong>Colombia, Brasil y Perú</strong>. Transformamos la complejidad del Amazonas en un set de rodaje controlado.
                    </p>
                    <div className="flex gap-4 flex-wrap">
                        <Link href="#servicios" className="bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold transition">Nuestros Servicios</Link>
                        <Link href="#footer" className="border border-white hover:bg-white hover:text-slate-900 text-white px-8 py-4 rounded-full font-bold transition">Cotizar Proyecto</Link>
                    </div>
                </div>
            </section>

            {/* MATRIZ DE SERVICIOS: El corazón del Internal Linking */}
            <section id="servicios" className="py-24 relative px-6 overflow-hidden">
                {/* Imagen de fondo sutil para no perder la seriedad */}
                <Image
                    src="/filming.jpg"
                    className="fixed bg-fixed inset-0 object-cover -z-10 opacity-20 select-none pointer-events-none"
                    alt="Fondo Amazonas Go Mad"
                    fill
                    priority
                />

                <div className="max-w-7xl mx-auto">
                    <header className="max-w-3xl mb-16">
                        <h2 data-aos="fade-right" className="text-4xl md:text-4xl text-white font-black uppercase tracking-tighter mb-4">
                            Servicios de <span className="text-green-600">Producción</span>
                        </h2>
                        <p data-aos="fade-left" className="text-slate-400 text-lg border-l-2 border-green-600 pl-6">
                            Soluciones integrales de preproducción y logística en la cuenca del Amazonas.
                            Experiencia local con estándares internacionales.
                        </p>
                    </header>

                    {/* Grid de 4 columnas exactas */}
                    <div   data-aos="fade-right"
                                data-aos-delay="500" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

                        {[
                            {
                                title: "Permisos y Legalidad",
                                desc: "Gestión ante Parques Nacionales, Aerocivil para drones y protocolos de consulta previa indígena.",
                                link: hreflangRoutes["permisos-legalidad"].es

                            },
                            {
                                title: "Fixer Multilingüe",
                                desc: "Soporte bilingüe en 5 idiomas y mediación cultural para equipos de producción extranjeros.",
                                link: hreflangRoutes["fixer-bilingue"].es
                              
                            },
                            {
                                title: "Locaciones & Scouting",
                                desc: "Acceso a reservas privadas de selva virgen, comunidades y escenarios transfronterizos.",
                                link: hreflangRoutes["locaciones-scouting"].es
                            },
                            {
                                title: "Logística & Transporte",
                                desc: "Transporte fluvial especializado y gestión de carga pesada en la triple frontera.",
                                link: hreflangRoutes["logistica-transporte"].es
                            },
                            {
                                title: "Alojamiento & Base Camp",
                                desc: "Gestión de campamentos base con conectividad Starlink y catering de alta calidad.",

                                link: hreflangRoutes["alojamiento-basecamp"].es
                            },
                            {
                                title: "Preproducción Técnica",
                                desc: "Desglose de guion, presupuestos realistas y protocolos de gestión de riesgos.",
                                link: hreflangRoutes["preproduccion-tecnica"].es
                            },
                            {
                                title: "Casting & Cultura",
                                desc: "Casting etnográfico y vinculación con talento local bajo estándares éticos.",
                                link: hreflangRoutes["casting-cultura"].es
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
                                        Consultar
                                    </span>
                                    <span className="text-green-600 group-hover:text-black transition-transform group-hover:translate-x-1">
                                        →
                                    </span>
                                </div>
                            </Link>
                        ))}

                        {/* Tarjeta de Contacto para cerrar el grid de 8 (4x2) de forma perfecta */}
                        <Link
                            href="/es/#footer"
                            className="group flex flex-col justify-center items-center p-8  transition-colors min-h-[320px] text-center"
                        >
                            <h3 className="text-2xl text-white font-black uppercase mb-2">¿Necesita más?</h3>
                            <p className="text-slate-300 text-sm mb-6">Diseñamos soluciones a medida para proyectos complejos.</p>
                            <span className="bg-black hover:bg-green-700 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                                Contáctenos
                            </span>
                        </Link>

                    </div>
                </div>
            </section>


            {/* SECCIÓN E-E-A-T: Por qué nosotros */}
            <section className="bg-slate-50 py-20 px-6 border-y border-slate-200">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter leading-none">Más de 10 años operando en la <span className="text-green-600">Triple Frontera</span></h2>
                            <p className="text-lg text-slate-600 mb-6">
                                Go Mad Productions no es solo una agencia de servicios; somos una red de expertos locales con base permanente en Leticia. Entendemos las leyes de <strong>Colombia, Brasil y Perú</strong> como un solo territorio.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="border-l-4 border-green-600 pl-4">
                                    <span className="block text-2xl font-bold">100%</span>
                                    <span className="text-xs text-slate-500 uppercase font-bold">Éxito en Permisos</span>
                                </div>
                                <div className="border-l-4 border-green-600 pl-4">
                                    <span className="block text-2xl font-bold">5+</span>
                                    <span className="text-xs text-slate-500 uppercase font-bold">Idiomas Fluidos</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-2 shadow-2xl rounded-2xl rotate-2">
                            {/* Aquí iría una imagen de alta calidad del equipo en el Amazonas */}
                            <div className="aspect-video bg-slate-200 rounded-xl flex items-center justify-center text-slate-400 italic">
                                <Image src="/filming-location.jpg" alt="Hero de Go Mad Productions" fill />

                            </div>
                        </div>
                    </div>
                </div>
            </section>

      <OurWorkSection lang="es" />
            {/* FAQ DE LA HOME: Para cubrir búsquedas genéricas */}
            <section className="py-20 relative px-6 max-w-3xl mx-auto text-center">
                <div className='fixed inset-0  bg-[#1a1919] -z-50'></div>
                <h2 className="text-3xl text-white font-bold mb-10">Preguntas sobre Producción en el Amazonas</h2>
                <div className="text-left space-y-8">
                    <div>
                        <h4 className="font-bold text-lg text-green-400 mb-2">¿Es seguro rodar en Leticia y zonas limítrofes?</h4>
                        <p className="text-slate-300 text-sm">Totalmente. Leticia es un oasis de paz en la región. Go Mad Productions gestiona escoltas de producción y protocolos de seguridad privada para total tranquilidad del crew.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg text-green-400 mb-2">¿En qué época del año es mejor filmar?</h4>
                        <p className="text-slate-300 text-sm">Depende de su visión: la época de 'Aguas Altas' (Enero-Mayo) es ideal para navegación por selva inundada, mientras que 'Aguas Bajas' (Julio-Octubre) revela playas y senderos terrestres.</p>
                    </div>
                </div>
            </section>
       <Marquee/>

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(mainSchema) }} />
        </main>
    );
}