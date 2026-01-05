import Link from 'next/link';
import { siteUrl } from '@/lib/seo';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';
import { Metadata } from "next";
import Marquee from '../components/Marquee';
import OurWorkSection from '../components/OurWorkSection';
import Image from 'next/image';

export const metadata: Metadata = {
    title: "Audiovisual Production in the Amazon | Go Mad Productions",
    description: "Leaders in audiovisual logistics and fixers in the triple border (Colombia, Brazil, Peru). Exclusive locations, legal permits, and bilingual support in Leticia.",
    keywords: [
        "Amazon film production",
        "Fixer Leticia",
        "Jungle filming",
        "Colombia film logistics",
        "Indigenous casting",
        "Amazon filming permits",
        "Triple Border production",
        "Local fixer Colombia",
        "Location scouting Amazon",
        "Documentary production Amazon",
        "River transport for filming"
    ],
    alternates: makeAlternates("inicio", "en"),
};

export default function HomeEN() {
    const mainSchema = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "GoMad Productions",
        "alternateName": "GoMad Amazonas",
        "description": "Comprehensive production, logistics, and fixer services for film and TV in the Amazon basin (Colombia, Brazil, Peru).",
        "url": `${siteUrl}/en`,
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
            "name": "Amazon Comprehensive Production Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Filming Permits & Legal Management",
                        "url": `${siteUrl}${hreflangRoutes["permisos-legalidad"].en}`,
                        "description": "Processing environmental licenses, drone permits, and indigenous prior consultation."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Cultural Consulting & Local Casting",
                        "url": `${siteUrl}${hreflangRoutes["casting-cultura"].en}`,
                        "description": "Ethnographic casting and protocols with Ticuna, Yagua, and Cocama communities."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Multilingual Fixer & Bilingual Crew",
                        "url": `${siteUrl}${hreflangRoutes["fixer-bilingue"].en}`,
                        "description": "On-field support in English, German, Serbian, Portuguese, and Spanish."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Locations & Technical Scouting",
                        "url": `${siteUrl}${hreflangRoutes["locaciones-scouting"].en}`,
                        "description": "Access to private rainforest reserves and technical scouting with GPS/Starlink."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Production Logistics & River Transport",
                        "url": `${siteUrl}${hreflangRoutes["logistica-transporte"].en}`,
                        "description": "Heavy equipment and personnel transport across the triple border."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Audiovisual Pre-production Support",
                        "url": `${siteUrl}${hreflangRoutes["preproduccion-tecnica"].en}`,
                        "description": "Script breakdown, budgeting, and jungle risk management."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Accommodation & Base Camp",
                        "url": `${siteUrl}${hreflangRoutes["alojamiento-basecamp"].en}`,
                        "description": "Management of film crew housing in Leticia and deep jungle. Base camps with power, Starlink, and catering."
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
                    <span data-aos="fade" className="text-slate-300 font-bold tracking-widest uppercase text-sm">World-Class Audiovisual Production</span>
                    <h1 data-aos="fade-up" className="text-5xl md:text-5xl font-black mt-4 mb-8 leading-none italic uppercase">
                        Mastering the <span className="text-green-600 text-outline">Jungle</span>,<br />
                        Facilitating your <span className="text-green-600">Vision</span>.
                    </h1>
                    <p data-aos="fade" className="text-xl text-slate-300 max-w-2xl mb-10">
                        Bilingual fixers and technical logistics at the border of <strong>Colombia, Brazil, and Peru</strong>. We transform Amazonian complexity into a controlled film set.
                    </p>
                    <div className="flex gap-4 flex-wrap">
                        <Link href="#services" className="bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold transition">Our Services</Link>
                        <Link href="#footer" className="border border-white hover:bg-white hover:text-slate-900 text-white px-8 py-4 rounded-full font-bold transition">Get a Quote</Link>
                    </div>
                </div>
            </section>

            {/* SERVICES MATRIX */}
            <section id="services" className="py-24 relative px-6 overflow-hidden">
                <Image
                    src="/filming.jpg"
                    className="fixed bg-fixed inset-0 object-cover -z-10 opacity-20 select-none pointer-events-none"
                    alt="Amazon Background Go Mad"
                    fill
                    priority
                />

                <div className="max-w-7xl mx-auto">
                    <header className="max-w-3xl mb-16">
                        <h2 data-aos="fade-right" className="text-4xl md:text-4xl text-white font-black uppercase tracking-tighter mb-4">
                            Production <span className="text-green-600">Services</span>
                        </h2>
                        <p data-aos="fade-left" className="text-slate-400 text-lg border-l-2 border-green-600 pl-6">
                            Comprehensive pre-production and logistics solutions in the Amazon basin.
                            Local expertise with international standards.
                        </p>
                    </header>

                    <div data-aos="fade-right" data-aos-delay="500" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

                        {[
                            {
                                title: "Permits & Legality",
                                desc: "Management with National Parks, Aerocivil for drones, and indigenous prior consultation protocols.",
                                link: hreflangRoutes["permisos-legalidad"].en
                            },
                            {
                                title: "Bilingual Fixer",
                                desc: "Support in 5 languages and cultural mediation for foreign production crews.",
                                link: hreflangRoutes["fixer-bilingue"].en
                            },
                            {
                                title: "Locations & Scouting",
                                desc: "Access to private virgin jungle reserves, communities, and transboundary scenarios.",
                                link: hreflangRoutes["locaciones-scouting"].en
                            },
                            {
                                title: "Logistics & Transport",
                                desc: "Specialized river transport and heavy cargo management in the triple border region.",
                                link: hreflangRoutes["logistica-transporte"].en
                            },
                            {
                                title: "Accommodation & Base Camp",
                                desc: "Base camp management with Starlink connectivity and high-quality catering.",
                                link: hreflangRoutes["alojamiento-basecamp"].en
                            },
                            {
                                title: "Technical Pre-production",
                                desc: "Script breakdown, realistic budgeting, and comprehensive jungle risk management protocols.",
                                link: hreflangRoutes["preproduccion-tecnica"].en
                            },
                            {
                                title: "Casting & Culture",
                                desc: "Ethnographic casting and local talent engagement under ethical standards.",
                                link: hreflangRoutes["casting-cultura"].en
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
                                        Enquire
                                    </span>
                                    <span className="text-green-600 group-hover:text-black transition-transform group-hover:translate-x-1">
                                        →
                                    </span>
                                </div>
                            </Link>
                        ))}

                        {/* Contact Card */}
                        <Link
                            href="/en/#footer"
                            className="group flex flex-col justify-center items-center p-8 transition-colors min-h-[320px] text-center"
                        >
                            <h3 className="text-2xl text-white font-black uppercase mb-2">Need more?</h3>
                            <p className="text-slate-300 text-sm mb-6">We design custom solutions for complex projects.</p>
                            <span className="bg-black hover:bg-green-700 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                                Contact Us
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
                            <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter leading-none">Over 10 years operating in the <span className="text-green-600">Triple Border</span></h2>
                            <p className="text-lg text-slate-600 mb-6">
                                Go Mad Productions is not just a service agency; we are a network of local experts with a permanent base in Leticia. We understand the laws of <strong>Colombia, Brazil, and Peru</strong> as a single territory.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="border-l-4 border-green-600 pl-4">
                                    <span className="block text-2xl font-bold">100%</span>
                                    <span className="text-xs text-slate-500 uppercase font-bold">Permit Success</span>
                                </div>
                                <div className="border-l-4 border-green-600 pl-4">
                                    <span className="block text-2xl font-bold">5+</span>
                                    <span className="text-xs text-slate-500 uppercase font-bold">Fluent Languages</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-2 shadow-2xl rounded-2xl rotate-2">
                            <div className="aspect-video bg-slate-200 rounded-xl flex items-center justify-center text-slate-400 italic relative overflow-hidden">
                                <Image src="/filming-location.jpg" alt="Go Mad Productions Crew" fill className="object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <OurWorkSection lang="en" />

            {/* FAQ SECTION */}
            <section className="py-20 relative px-6 max-w-3xl mx-auto text-center">
                <div className='fixed inset-0 bg-[#1a1919] -z-50'></div>
                <h2 className="text-3xl text-white font-bold mb-10">Amazon Production FAQ</h2>
                <div className="text-left space-y-8">
                    <div>
                        <h4 className="font-bold text-lg text-green-400 mb-2">Is it safe to film in Leticia and the border areas?</h4>
                        <p className="text-slate-300 text-sm">Absolutely. Leticia is a safe hub in the region. Go Mad Productions manages production escorts and private security protocols for the crew&apos;s total peace of mind.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg text-green-400 mb-2">What is the best time of year to film?</h4>
                        <p className="text-slate-300 text-sm">It depends on your vision: the &apos;High Water&apos; season (January-May) is ideal for navigating through flooded forests, while &apos;Low Water&apos; (July-October) reveals beaches and land trails.</p>
                    </div>
                </div>
            </section>

            <Marquee />

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(mainSchema) }} />
        </main>
    );
}