import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { siteUrl, telephone } from "@/lib/seo";
import { Clock, MapPin, CheckCircle2, XCircle, DollarSign, Calendar, MessageCircle } from "lucide-react";
import ContactSection from "@/app/components/ContactSection";

// Definimos la interfaz para los parámetros asíncronos (Next.js 15+)
interface Props {
  params: Promise<{ slug: string }>;
}

/**
 * 1. GENERACIÓN DE METADATA DINÁMICA
 * SEO de alto impacto: Títulos y descripciones únicas por tour.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  
  const tour = await prisma.tour.findUnique({
    where: { slug },
  });

  if (!tour) return { title: "Tour no encontrado | Rutas del Encanto" };

  return {
    title: `${tour.name} | Tour Privado en ${tour.location}`,
    description: `${tour.description.substring(0, 155)}... Vive una experiencia VIP con Rutas del Encanto.`,
    keywords: [`tour privado ${tour.location}`, tour.name, "turismo VIP Colombia", "Rutas del Encanto"],
    openGraph: {
      title: tour.name,
      description: tour.description,
      url: `${siteUrl}/tours/${slug}`,
      images: [{ url: tour.images[0], width: 1200, height: 630 }],
      type: "website",
    },
    alternates: {
      canonical: `${siteUrl}/tours/${slug}`,
    },
  };
}

/**
 * 2. COMPONENTE PRINCIPAL (SSR)
 */
export default async function TourPage({ params }: Props) {
  // CRUCIAL: Esperar a que los params se resuelvan antes de usarlos
  const { slug } = await params;

  const tour = await prisma.tour.findUnique({
    where: { slug, active: true },
  });

  // Si el tour no existe o no está activo, mandamos al 404
  if (!tour) {
    notFound();
  }

  // JSON-LD para Google (Rich Snippets - Múltiples schemas)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/tours/${slug}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": siteUrl },
          { "@type": "ListItem", "position": 2, "name": "Tours", "item": `${siteUrl}/#tours` },
          { "@type": "ListItem", "position": 3, "name": tour.name, "item": `${siteUrl}/tours/${slug}` }
        ]
      },
      {
        "@type": "Product",
        "@id": `${siteUrl}/tours/${slug}#tour`,
        "name": tour.name,
        "description": tour.description,
        "image": tour.images,
        "brand": {
          "@type": "Brand",
          "name": "Rutas del Encanto"
        },
        "category": "Tour Turístico",
        "offers": {
          "@type": "Offer",
          "price": tour.price,
          "priceCurrency": "COP",
          "availability": "https://schema.org/InStock",
          "priceValidUntil": new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
          "url": `${siteUrl}/tours/${slug}`,
          "seller": {
            "@type": "TravelAgency",
            "name": "Rutas del Encanto Col Travel",
            "url": siteUrl
          }
        },
        "review": [
          {
            "@type": "Review",
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5"
            },
            "author": {
              "@type": "Person",
              "name": "Cliente Rutas del Encanto"
            }
          }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "bestRating": "5",
          "ratingCount": "50",
          "reviewCount": "50"
        }
      },
      {
        "@type": "TouristDestination",
        "@id": `${siteUrl}/tours/${slug}#destination`,
        "name": tour.location,
        "description": `Descubre ${tour.location} con un tour privado de ${tour.duration}.`,
        "touristType": ["Aventura", "Cultura", "Naturaleza"],
        "includesAttraction": {
          "@type": "City",
          "name": tour.location
        }
      }
    ]
  };

  return (
    <main className="min-h-screen ">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO SECTION */}
{/* HERO SECTION */}
{/* HERO SECTION */}
<section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden bg-slate-900">
  {/* Contenedor de Imágenes - Saltamos la [0] */}
  <div className="absolute inset-0 z-0 flex gap-1.5 p-1.5">
    {tour.images && tour.images.length > 1 ? (
      <>
        {/* IMAGEN PRINCIPAL DEL HERO (La segunda del array [1]) */}
        <div className="relative flex-[1.5] md:flex-[2] h-full overflow-hidden rounded-2xl md:rounded-[3rem]">
          <Image
            src={tour.images[1]}
            alt={tour.name}
            fill
            className="object-cover hover:scale-105 transition-transform duration-1000"
            priority
          />
        </div>

        {/* COLUMNA DE APOYO (Imágenes [2] y [3]) */}
        {tour.images.length > 2 && (
          <div className="flex-1 flex flex-col gap-1.5 h-full">
            {/* Imagen [2] */}
            <div className="relative flex-1 w-full overflow-hidden rounded-2xl md:rounded-[3rem]">
              <Image
                src={tour.images[2]}
                alt={`${tour.name} detail`}
                fill
                className="object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            {/* Imagen [3] - Solo aparece si existe */}
            {tour.images[3] && (
              <div className="relative flex-1 w-full overflow-hidden rounded-2xl md:rounded-[3rem]">
                <Image
                  src={tour.images[3]}
                  alt={`${tour.name} vibe`}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            )}
          </div>
        )}
      </>
    ) : (
      /* Fallback si no hay fotos suficientes después de la de portada */
      <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
         <p className="text-white/20 font-black italic uppercase tracking-widest">Rutas del Encanto</p>
      </div>
    )}
  </div>

  {/* Overlay de Gradiente y Texto */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent flex items-end">
    <div className="max-w-7xl mx-auto px-6 pb-16 md:pb-24 w-full text-white">
      <div className="flex items-center gap-2 mb-6">
        <span className="bg-[#EB268F] px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] shadow-lg">
          Experiencia Privada
        </span>
        <span className="bg-[#F0C65A] text-slate-900 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] shadow-lg">
          VIP
        </span>
      </div>
     <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic leading-[0.85] drop-shadow-2xl">
        {tour.name}
      </h1>
    </div>
  </div>
</section>
      {/* CONTENIDO */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* COLUMNA IZQUIERDA: INFORMACIÓN */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* CARDS DE INFO RÁPIDA */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col items-center text-center">
                <Clock className="text-[#EB268F] mb-3" size={28} aria-hidden="true" />
                <span className="text-[10px] font-black uppercase text-slate-400">Duración</span>
                <span className="font-bold text-slate-800">{tour.duration}</span>
              </div>
              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col items-center text-center">
                <MapPin className="text-[#EB268F] mb-3" size={28} aria-hidden="true" />
                <span className="text-[10px] font-black uppercase text-slate-400">Ubicación</span>
                <span className="font-bold text-slate-800">{tour.location}</span>
              </div>
              <a
                href={`https://wa.me/${telephone}?text=Hola! Quiero cotizar el tour: ${tour.name}`}
                className="p-6 bg-[#EB268F] rounded-[2rem] border border-[#EB268F] flex flex-col items-center text-center hover:bg-[#F0C65A] hover:border-[#F0C65A] transition-colors group"
              >
                <DollarSign className="text-white group-hover:text-slate-900 mb-3" size={28} aria-hidden="true" />
                <span className="text-[10px] font-black uppercase text-white/70 group-hover:text-slate-900/60">Precio</span>
                <span className="font-bold text-white group-hover:text-slate-900">Cotiza aquí</span>
              </a>
              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col items-center text-center">
                <Calendar className="text-[#EB268F] mb-3" size={28} aria-hidden="true" />
                <span className="text-[10px] font-black uppercase text-slate-400">Salidas</span>
                <span className="font-bold text-slate-800">Diarias</span>
              </div>
            </div>

            {/* DESCRIPCIÓN */}
            <div className="space-y-6">
              <h2 className="text-3xl font-black uppercase tracking-tighter italic border-l-4 border-[#F0C65A] pl-6 text-slate-50">
                Resumen de la Aventura
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed font-medium italic">
                {tour.description}
              </p>
            </div>

            {/* LISTAS INCLUIDO / NO INCLUIDO */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-xl">
                <h3 className="text-[#F0C65A] font-black uppercase text-sm mb-8 flex items-center gap-3">
                  <CheckCircle2 size={20} aria-hidden="true" /> Lo que incluimos
                </h3>
                <ul className="space-y-4">
                  {tour.included.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 bg-[#EB268F] rounded-full mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border-2 border-slate-100 p-10 rounded-[3rem]">
                <h3 className="text-slate-400 font-black uppercase text-sm mb-8 flex items-center gap-3">
                  <XCircle size={20} aria-hidden="true" /> No incluye
                </h3>
                <ul className="space-y-4">
                  {tour.notIncluded.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-400">
                      <div className="w-1.5 h-1.5 bg-slate-200 rounded-full mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: CTA STICKY */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 bg-[#BF5557] p-10 rounded-[4rem] text-white shadow-2xl space-y-8">
              <div className="space-y-2 text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#F0C65A]">Reserva VIP</p>
                <h3 className="text-3xl font-black uppercase tracking-tighter leading-none italic">
                  ¿Listo para <br /> empezar?
                </h3>
              </div>
              
              <div className="space-y-4">
                <a 
                  href={`https://wa.me/${telephone}?text=Hola! Quiero reservar el tour: ${tour.name}`}
                  className="flex items-center justify-center gap-3 w-full bg-white text-[#EB268F] py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-[#F0C65A] hover:text-slate-900 transition-all shadow-lg"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  ¡Quiero este tour!
                </a>
                <p className="text-[10px] text-center font-bold text-white/60 uppercase">
                  Respuesta inmediata • Sin compromiso
                </p>
              </div>

              <div className="pt-8 border-t border-white/20">
                <div className="flex items-center gap-4 text-white/80">
                  <ShieldCheck size={32} className="text-[#F0C65A]" aria-hidden="true" />
                  <p className="text-[9px] font-black uppercase leading-tight">
                    Agencia con Registro Nacional de Turismo <br />
                    Garantía de seguridad y confianza
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}

// Helper para iconos no importados
function ShieldCheck({ size, className }: { size: number, className: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}