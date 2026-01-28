import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full h-[100dvh] flex items-center justify-center text-white overflow-hidden">
      {/* Contenedor de Imagen con Efecto Fixed */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <Image
          src="/banner2.jpg"
          alt="Amazon rainforest background at Reserva Iku"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        {/* Overlay para mejorar legibilidad del texto */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Contenido Principal */}
      <div className="relative z-10 text-center px-8 max-w-4xl">
        <h1 
          className="text-4xl md:text-6xl lg:text-7xl font-bold p-4 mb-6 leading-tight drop-shadow-2xl"
          data-aos="fade-down"
        >
          Îkü Amazon Reserve
        </h1>
        
        <p 
          className="text-lg md:text-2xl font-medium text-slate-100 max-w-2xl mx-auto drop-shadow-md"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Discover the magic of the Amazon in our eco-lodges — sustainable jungle cabins surrounded by nature.
        </p>

        {/* Botón de acción opcional para mejorar el UX/SEO */}
        <div className="mt-10" data-aos="fade-up" data-aos-delay="400">
          <a 
            href="#about" 
            className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg hover:scale-105"
          >
            Explore the Jungle
          </a>
        </div>
      </div>
    </section>
  );
}