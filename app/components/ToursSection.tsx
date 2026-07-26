'use client';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, ArrowRight } from 'lucide-react';

interface Tour {
  name: string;
  slug: string;
  location: string;
  duration: string;
  price: number;
  images: string[]; // Actualizado para que coincida con tu modelo de Prisma
}

const ToursSection = ({ tours }: { tours: Tour[] }) => {
  return (
    <section id="tours" className="relative overflow-hidden bg-[#D46E70] py-20 lg:py-32">
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#EB268F] rounded-full blur-3xl opacity-20 -ml-36 -mt-36" />
      
      <div className="relative z-10 container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div data-aos="fade-right">
            <h2 className="text-yellow-200 text-sm font-black uppercase tracking-[0.3em] mb-4">Experiencias Privadas</h2>
            <h3 className="text-white text-5xl md:text-6xl font-black leading-tight">
              Destinos que <br /> <span className="text-yellow-100">Enamoran</span>
            </h3>
          </div>
          <Link href="/tours" className="group flex items-center gap-3 text-white font-black uppercase tracking-widest hover:text-[#F0C65A] transition-colors" aria-label="Explorar el catálogo completo de tours y experiencias">
            Explorar catálogo <ArrowRight className="group-hover:translate-x-2 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, i) => {
            // Lógica para la imagen: Primera del array o una por defecto
            const mainImage = tour.images.length > 0 ? tour.images[0] : '/placeholder-tour.jpg';

            return (
              <div 
                key={tour.slug} 
                className="group bg-white rounded-[2.5rem] overflow-hidden shadow-2xl hover:-translate-y-2 transition-all duration-500"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={mainImage} 
                    alt={tour.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-[#EB268F] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg z-20">
                    Cotiza aquí
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="flex items-center gap-1 text-[10px] font-bold text-[#EB268F] uppercase tracking-tighter bg-pink-50 px-3 py-1 rounded-full">
                      <MapPin size={12} aria-hidden="true" /> {tour.location}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                      <Clock size={12} aria-hidden="true" /> {tour.duration}
                    </span>
                  </div>
                  
                  <h4 className="text-2xl font-black text-[#EB268F] mb-6 leading-tight h-14 line-clamp-2">
                    {tour.name}
                  </h4>

                  <Link 
                    href={`/tours/${tour.slug}`}
                    className="inline-flex items-center justify-center w-full bg-[#EB268F] hover:bg-[#EB268F] hover:text-white text-slate-100 py-4 rounded-2xl font-black transition-all uppercase tracking-widest text-xs"
                    aria-label={`Ver detalle del tour ${tour.name}`}
                  >
                    Ver Destino
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ToursSection;