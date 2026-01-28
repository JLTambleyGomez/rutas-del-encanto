import Image from 'next/image';
import Link from 'next/link';

interface AboutProps {
  id?: string;
}

const About = ({ id }: AboutProps) => {
  return (
    <section id={id} className="relative overflow-hidden min-h-screen">
      {/* Background Image con Overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/background.jpg"
          alt="Rainforest background"
          fill
          priority
          quality={80}
          className="object-cover"
        />
        {/* Capa de oscuridad para legibilidad */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20 lg:py-32 text-white">
        
        {/* Bloque 1: Título e Imagen */}
        <div 
          className="flex flex-col lg:flex-row items-center justify-center gap-12 mb-24 lg:mb-32" 
          data-aos="fade-right"
        >
          <div className="w-full lg:w-1/2 max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Îkü Amazon Reserve
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-slate-200">
              A sustainable rainforest retreat deep in the Colombian Amazon — our jungle cabins offer a peaceful escape to reconnect with nature and yourself.
            </p>
          </div>
          <div className="relative w-full lg:w-1/2 max-w-xl aspect-[5/3]">
            <Image
              src="/cabana.jpg"
              alt="Cabin in the rainforest"
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover rounded-2xl shadow-2xl border border-white/10"
            />
          </div>
        </div>

        {/* Bloque 2: Experiencias (Reverso) */}
        <div 
          className="flex flex-col lg:flex-row-reverse items-center justify-center gap-12 mb-24 lg:mb-32" 
          data-aos="fade-left"
        >
          <div className="w-full lg:w-1/2 max-w-xl">
            <p className="text-lg md:text-xl leading-relaxed text-slate-200">
              We offer mindful experiences such as yoga, meditation, hikes, and organic cooking that promote overall well-being.
            </p>
          </div>
          <div className="relative w-full lg:w-1/2 max-w-xl aspect-[5/3]">
            <Image
              src="/comedor.jpg"
              alt="Eco-friendly dining area"
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover rounded-2xl shadow-2xl border border-white/10"
            />
          </div>
        </div>

        {/* Bloque 3: Filosofía */}
        <div 
          className="flex flex-col lg:flex-row items-center justify-center gap-12 mb-20" 
          data-aos="fade-right"
        >
          <div className="w-full lg:w-1/2 max-w-xl">
            <p className="text-lg md:text-xl leading-relaxed text-slate-200">
              Inspired by a dream of simple and authentic living, we built this refuge with recycled materials from the jungle, creating a place of peace, harmony, and transformation.
            </p>
          </div>
          <div className="relative w-full lg:w-1/2 max-w-xl aspect-[5/3]">
            <Image
              src="/dormitorio.jpg"
              alt="Connection with nature"
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover rounded-2xl shadow-2xl border border-white/10"
            />
          </div>
        </div>

        {/* CTA FINAL */}
        <div className="text-center mt-12" data-aos="fade-up">
          <Link 
            href="/reservations/reserve" 
            className="inline-block bg-lime-400 hover:bg-lime-300 text-slate-950 px-10 py-4 text-xl font-bold rounded-full transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(163,230,53,0.3)]"
          >
            Book Your Cabin
          </Link>
        </div>

      </div>
    </section>
  );
};

export default About;