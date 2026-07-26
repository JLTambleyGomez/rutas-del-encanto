import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { telephone } from '@/lib/seo';

interface HeroProps {
  featuredTour?: {
    name: string;
    slug: string;
  } | null;
}

export default function Hero({ featuredTour }: HeroProps = {}) {
  return (
    <section className="relative w-full h-[100dvh] flex items-center justify-center text-white overflow-hidden">
      {/* Background - Asegúrate de guardar la imagen como /hero-medellin.jpg en /public */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <Image
          src="/banner2.png" 
          alt="Tour de Compras en Medellín - Rutas del Encanto"
          fill
          priority
          quality={60}
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Overlay sutil para mejorar legibilidad del texto */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Contenido Principal */}
      <div className="relative z-10 text-center px-8 max-w-5xl">
        <a
          href="#tour-destacado"
          className="inline-flex items-center gap-2 bg-[#F0C65A] text-[#3d2b00] px-5 py-2 rounded-full font-black uppercase tracking-widest text-xs mb-6 shadow-xl hover:scale-105 transition-transform"
          data-aos="fade-down"
        >
          <Sparkles size={14} aria-hidden="true" /> {featuredTour?.name || 'Especial Agosto: Tour de los Silleteros'}
        </a>

        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight drop-shadow-2xl uppercase tracking-tighter" 
          data-aos="fade-down"
        >
          RUTAS <span className="text-[#FFB8BA]">DEL ENCANTO</span>
        </h1>

        <p
          className="text-lg md:text-2xl font-semibold text-white max-w-3xl mx-auto drop-shadow-lg mb-4"
          data-aos="fade-up"
        >
          Creamos experiencias que se convierten en recuerdos para toda la vida.
        </p>

        <p
          className="text-sm md:text-base font-medium text-white max-w-3xl mx-auto drop-shadow-lg mb-10 tracking-wide"
          data-aos="fade-up"
        >
          Viajes nacionales • Internacionales • Grupos • Peregrinaciones • Turismo corporativo • Experiencias a medida.
        </p>

        {/* Botones de Acción */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <a
            href={`https://wa.me/${telephone.replace(/\+/g, '')}?text=Hola! Quiero cotizar mi viaje`}
            className="bg-[#B85300] text-white hover:bg-[#9e4700] px-10 py-5 rounded-full font-extrabold transition-all transform hover:scale-105 shadow-2xl uppercase text-sm tracking-widest"
          >
            Cotizar mi viaje
          </a>

          <a
            href="#tours"
            className="bg-white text-[#C41C66] hover:bg-slate-100 px-10 py-5 rounded-full font-extrabold transition-all transform hover:scale-105 shadow-2xl uppercase text-sm tracking-widest"
            aria-label="Ver todos los destinos disponibles en Colombia"
          >
            Ver destinos
          </a>
        </div>

       
      </div>
    </section>
  );
}