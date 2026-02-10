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
          src="/amazonas.jpg"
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

  <div className="mt-20 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg max-w-3xl mx-auto text-center" data-aos="zoom-in">
          <h3 className="text-2xl font-bold mb-6">Choose your way to stay</h3>
          
          <div className="flex flex-col md:flex-row items-stretch justify-center gap-6">
            
            {/* Opción Web Directa */}
            <Link 
              href="/reserva" 
              className="flex-1 flex flex-col items-center justify-center bg-lime-400 hover:bg-lime-300 text-slate-950 p-6 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg group"
            >
              <span className="text-sm font-bold uppercase tracking-widest mb-1">Direct Booking</span>
              <span className="text-2xl font-black">SAVE 5% OFF</span>
              <span className="mt-2 text-xs font-medium opacity-80 italic">Secure payment via website</span>
            </Link>

            {/* Opción Airbnb */}
            <a 
              href="TU_LINK_DE_AIRBNB"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex flex-col items-center justify-center bg-white/10 hover:bg-white/20 text-white p-6 rounded-2xl border border-white/20 transition-all"
            >
              <span className="text-xs uppercase tracking-widest mb-3 opacity-70">Or book via</span>
              <Image 
                src="/airbnb-logo.png" // Asegúrate de tener este logo en public/
                alt="Airbnb"
                width={100}
                height={32}
                className="brightness-0 invert opacity-80"
              />
              <span className="mt-2 text-[10px] opacity-50 italic text-center">Standard platform rates apply</span>
            </a>
            
          </div>

          <p className="mt-6 text-slate-400 text-sm">
            Interested in <strong>spiritual healings</strong> or <strong>mystical conversations</strong>? 
            <br className="hidden md:block"/> Let us know in your booking notes.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;