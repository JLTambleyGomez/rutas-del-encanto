import Image from 'next/image';
import { telephone } from '@/lib/seo';

export default function Hero() {
  return (
    <section className="relative w-full h-[100dvh] flex items-center justify-center text-white overflow-hidden">
      {/* Background - Asegúrate de guardar la imagen como /hero-medellin.jpg en /public */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <Image
          src="/banner2.png" 
          alt="Tour de Compras en Medellín - Rutas del Encanto"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Overlay sutil para mejorar legibilidad del texto */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Contenido Principal */}
      <div className="relative z-10 text-center px-8 max-w-5xl">
        <h1 
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight drop-shadow-2xl uppercase tracking-tighter" 
          data-aos="fade-down"
        >
          RUTAS <span className="text-[#FF898B]">DEL ENCANTO</span>
        </h1>

        <p 
          className="text-lg md:text-2xl font-semibold text-white max-w-3xl mx-auto drop-shadow-lg mb-10" 
          data-aos="fade-up"
        >
          Descubre la magia que nuestros destinos tienen para ofrecerte.
        </p>

        {/* Botones de Acción */}
        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center" 
          data-aos="fade-up" 
          data-aos-delay="400"
        >
          <a
            href="#experiencia"
            className="bg-white text-[#FF4D8D] hover:bg-slate-100 px-10 py-4 rounded-full font-extrabold transition-all transform hover:scale-105 shadow-2xl uppercase text-sm tracking-widest"
          >
            Explorar Experiencia
          </a>
          
          <a
            href={`https://wa.me/${telephone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba5a] px-10 py-4 rounded-full font-extrabold transition-all shadow-xl flex items-center gap-2 animate-bounce-subtle uppercase text-sm tracking-widest"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="fill-current"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
            Contáctanos Directamente
          </a>
        </div>

        <p className="mt-6 text-sm font-medium italic text-slate-200 drop-shadow-md">
          ¿Dudas sobre horarios o transporte? Escríbenos ahora mismo.
        </p>
      </div>
    </section>
  );
}