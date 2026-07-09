// import { prisma } from "@/lib/prisma";
// import { notFound } from "next/navigation";
// import Image from "next/image";
// import { siteUrl,telephone } from "@/lib/seo";
// import Link from "next/link";

// export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
//     const { slug } = await params;
//     const service = await prisma.service.findUnique({ where: { slug } });

//     if (!service) return { title: "Service Not Found | Îkü Reserve" };

//     // Usa tu dominio real aquí para el canonical
//     const url = siteUrl + `/services/${slug}`;

//     const safeDescription = service.description
//         ? `${service.description.substring(0, 150)}...`
//         : `Experience the unique magic of the Amazon with our ${service.name} service at Îkü Reserve.`;

//     return {
//         title: `${service.name} | Luxury Jungle Experience at Îkü Reserve`,
//         description: safeDescription + " Book your stay at Îkü today.",
//         alternates: {
//             canonical: url,
//             languages: {
//                 'en-US': url,
//                 // Si luego haces versión en español: 'es-CO': `https://.../es/services/${slug}`
//             },
//         },
//         openGraph: {
//             title: `${service.name} | Îkü Amazon Reserve`,
//             description: `Unforgettable experiences in the heart of the jungle. Explore ${service.name} at Îkü.`,
//             url: url,
//             siteName: 'Îkü Reserve',
//             images: [
//                 {
//                     url: service.images,
//                     width: 1200,
//                     height: 630,
//                     alt: `${service.name} at Îkü Reserve`,
//                 },
//             ],
//             locale: 'en_US', // Cambiado a inglés
//             type: 'website',
//         },
//         twitter: {
//             card: 'summary_large_image',
//             title: `${service.name} | Îkü Amazon Reserve`,
//             description: `Experience the Amazon like never before with our ${service.name}.`,
//             images: [service.images],
//         },
//     };
// }

// export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
//     // ✅ Ya lo tenías bien aquí, pero asegúrate de que coincida con la firma
//     const { slug } = await params;

//     const service = await prisma.service.findUnique({
//         where: { slug: slug },
//         include: { cabanas: true }
//     });

//     if (!service) notFound();

//     const breadcrumbJsonLd = {
//         "@context": "https://schema.org",
//         "@type": "BreadcrumbList",
//         "itemListElement": [
//             {
//                 "@type": "ListItem",
//                 "position": 1,
//                 "name": "Home",
//                 "item": siteUrl
//             },
//             {
//                 "@type": "ListItem",
//                 "position": 2,
//                 "name": service.name,
//                 "item": `${siteUrl}/services/${slug}`
//             }
//         ]
//     };

//     const faqJsonLd = {
//         "@context": "https://schema.org",
//         "@type": "FAQPage",
//         "mainEntity": [
//             {
//                 "@type": "Question",
//                 "name": `How can I book the ${service.name} at Îkü Reserve?`,
//                 "acceptedAnswer": {
//                     "@type": "Answer",
//                     "text": `You can book our ${service.name} directly through our website or by contacting our concierge service once you arrive at the reserve.`
//                 }
//             },
//             {
//                 "@type": "Question",
//                 "name": "Is this experience eco-friendly?",
//                 "acceptedAnswer": {
//                     "@type": "Answer",
//                     "text": "Yes, all experiences at Îkü Amazon Reserve follow strict sustainability protocols to protect the Tikuna community and the Amazon ecosystem."
//                 }
//             }
//         ]
//     };

//  const jsonLd = {
//         "@context": "https://schema.org",
//         "@type": "Service",
//         "name": service.name,
//         "description": service.description,
//         "provider": {
//             "@type": "LodgingBusiness",
//             "name": "Îkü Amazon Reserve",
//             "url": siteUrl,
//             "telephone": telephone,
//             "priceRange": "$$$", // 👈 Define el rango ($-economico, $$-medio, $$$-lujo)
//             "sameAs": [
//                 "https://www.instagram.com/amazonas_iku/"
//             ],
//             "image": service.images,
//             "address": {
//                 "@type": "PostalAddress",
//                 "streetAddress": "KM 18 vía Leticia-Tarapacá",
//                 "addressLocality": "Leticia",
//                 "addressRegion": "Amazonas",
//                 "postalCode": "910001", // 👈 Esto elimina el último aviso de Google
//                 "addressCountry": "CO"
//             },
//             "geo": {
//                 "@type": "GeoCoordinates",
//                 "latitude": -4.0954,
//                 "longitude": -70.0163
//             }
//         },
//         "offers": {
//             "@type": "Offer",
//             "price": service.price,
//             "priceCurrency": "USD"
//         },
//         "image": service.images
//     };


//     return (
//         <main className="min-h-screen bg-zinc-950 text-white pt-32 pb-20 px-6">
//             {/* Scripts de Google */}
//             <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
//             <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
//             <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
//             <div className="max-w-5xl mx-auto">
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//                     <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
//                         <Image
//                             src={service.images}
//                             alt={`${service.name} at Îkü Amazon Reserve - Leticia, Amazonas, Colombia`}
//                             fill
//                             priority
//                             className="object-cover"
//                         />
//                     </div>

//                     <div>
//                         <nav className="flex mb-4 text-xs uppercase tracking-widest text-stone-500">
//                             <Link href="/" className="hover:text-lime-400 transition-colors">Home</Link>
//                             <span className="mx-2">/</span>
//                             <span className="text-lime-400">Services</span>
//                         </nav>

//                         <h1 className="text-5xl font-bold mb-6 text-lime-400">{service.name}</h1>
//                         <p className="text-2xl font-semibold mb-4 text-white">${service.price} COP</p>

//                         <article
//                             itemProp="description"
//                             className="text-slate-300 leading-relaxed whitespace-pre-line text-lg mb-8"
//                         >
//                             {service.description}
//                         </article>

//                         <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
//                             <h3 className="text-lg font-bold mb-4 italic text-lime-200">Book this experience in our cabins:</h3>
//                             <ul className="flex flex-wrap gap-3">
//                                 {service.cabanas.map(cabana => (
//                                     <li key={cabana.id} className="bg-lime-500/20 text-lime-400 px-4 py-1 rounded-full text-sm border border-lime-500/30">
//                                         {cabana.name}
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </main>
//     );
// }

// // Esta función le dice a Next.js qué rutas debe pre-renderizar
// export async function generateStaticParams() {
//     const services = await prisma.service.findMany({
//         select: { slug: true },
//     });

//     return services.map((service) => ({
//         slug: service.slug,
//     }));
// }
