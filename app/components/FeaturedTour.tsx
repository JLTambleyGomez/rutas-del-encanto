import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, ArrowRight, MapPin, Clock } from 'lucide-react';

interface FeaturedTourProps {
  tour?: {
    name: string;
    slug: string;
    description: string;
    images: string[];
    location: string;
    duration: string;
  } | null;
}

const FeaturedTour = ({ tour }: FeaturedTourProps) => {
  // Si no hay tour destacado en la DB, mostramos el contenido por defecto
  if (!tour) {
    return (
      <section id="tour-destacado" className="relative overflow-hidden bg-[#9E4648] py-20 lg:py-28">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#F0C65A] rounded-full blur-3xl opacity-20 -mr-36 -mt-36" />
        <div className="relative z-10 container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-1" data-aos="fade-right">
              <div className="relative w-full max-w-sm mx-auto lg:max-w-full aspect-[827/1280] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/tour_silleteros.png"
                  alt="Tour de los Silleteros - Feria de las Flores, Medellín"
                  fill
                  quality={50}
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 45vw"
                />
              </div>
            </div>
            <div className="order-2 text-center lg:text-left" data-aos="fade-left">
              <span className="inline-flex items-center gap-2 bg-[#F0C65A] text-[#7a5a10] px-5 py-2 rounded-full font-black uppercase tracking-[0.2em] text-xs mb-6 shadow-lg">
                <Sparkles size={14} aria-hidden="true" /> Para no perderse
              </span>
              <h2 className="text-white text-4xl md:text-5xl font-black leading-tight drop-shadow-md mb-4">
                Tour de los <span className="text-yellow-100">Silleteros</span>
              </h2>
              <p className="text-white text-base md:text-lg font-semibold max-w-xl mx-auto lg:mx-0 mb-8">
                Vive la Feria de las Flores este agosto en Medellín. Cupos limitados para una experiencia única e inolvidable.
              </p>
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-3 bg-[#EB268F] hover:bg-white hover:text-[#EB268F] text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm transition-all hover:scale-105 shadow-2xl"
              >
                Pídelo ya
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Tour destacado desde la base de datos
  return (
    <section id="tour-destacado" className="relative overflow-hidden bg-[#9E4648] py-20 lg:py-28">
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#F0C65A] rounded-full blur-3xl opacity-20 -mr-36 -mt-36" />

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-1" data-aos="fade-right">
            <div className="relative w-full max-w-sm mx-auto lg:max-w-full aspect-[827/1280] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src={tour.images?.[0] || '/tour_silleteros.png'}
                alt={tour.name}
                fill
                quality={50}
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
            </div>
          </div>

          <div className="order-2 text-center lg:text-left" data-aos="fade-left">
            <span className="inline-flex items-center gap-2 bg-[#F0C65A] text-[#7a5a10] px-5 py-2 rounded-full font-black uppercase tracking-[0.2em] text-xs mb-6 shadow-lg">
              <Sparkles size={14} aria-hidden="true" /> Tour Destacado
            </span>

            <h2 className="text-white text-4xl md:text-5xl font-black leading-tight drop-shadow-md mb-4">
              {tour.name}
            </h2>

            <div className="flex items-center justify-center lg:justify-start gap-4 text-white text-sm font-semibold mb-4">
              <span className="flex items-center gap-1.5">
                <MapPin size={16} aria-hidden="true" /> {tour.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={16} aria-hidden="true" /> {tour.duration}
              </span>
            </div>

            <p className="text-white text-base md:text-lg font-semibold max-w-xl mx-auto lg:mx-0 mb-8">
              {tour.description}
            </p>

            <Link
              href={`/tours/${tour.slug}`}
              className="group inline-flex items-center gap-3 bg-[#EB268F] hover:bg-white hover:text-[#EB268F] text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm transition-all hover:scale-105 shadow-2xl"
            >
              Ver experiencia
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTour;
