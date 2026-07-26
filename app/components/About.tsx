import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react'; // Importamos un icono para dar dinamismo

interface AboutProps {
  id?: string;
}

const About = ({ id }: AboutProps) => {
  return (
    <section id={id} className="relative overflow-hidden bg-[#D46E70] py-20 lg:py-32">
      {/* Decoración de fondo estilo orgánico */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#F0C65A] rounded-full blur-3xl opacity-20 -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#EB268F] rounded-full blur-3xl opacity-10 -ml-48 -mb-48" />

      <div className="relative z-10 container mx-auto px-6 text-white">
        
        {/* Encabezado de Sección */}
        <div className="text-center mb-20" data-aos="zoom-in">
          <h2 className="text-yellow-200 text-sm font-black uppercase tracking-[0.3em] mb-4">Descubre nuestra historia</h2>
          <h3 className="text-white text-5xl md:text-7xl font-black leading-tight drop-shadow-md">
            Rutas del <br /> <span className="text-yellow-100">Encanto</span>
          </h3>
        </div>

        {/* Bloque 1: Nuestra Esencia */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-32">
          <div className="order-2 lg:order-1" data-aos="fade-right">
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#F0C65A] rounded-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-2xl">
                <Image
                  src="/about.png" 
                  alt="Experiencia con Rutas del Encanto"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 space-y-8" data-aos="fade-left">
            <h4 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              Más que viajes, creamos conexiones reales
            </h4>
            <p className="text-lg font-medium leading-relaxed text-white/90">
              Somos una agencia apasionada por mostrar la cara más auténtica de Colombia. Desde la vibrante Medellín hasta los paisajes cafeteros y las costas caribeñas, nuestra misión es que vivas el país como un local.
            </p>
            
            {/* NUEVO BOTÓN: Enlace a la página de Sobre Nosotros */}
            <div className="pt-4">
              <Link 
                href="/sobre-nosotros" 
                className="inline-flex items-center gap-3 bg-white/10 hover:bg-white text-white hover:text-[#C41C66] border-2 border-white px-8 py-4 rounded-full font-black transition-all group shadow-lg"
              >
                CONOCER NUESTRA MISIÓN
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" aria-hidden="true" />
              </Link>
            </div>

            <div className="h-2 w-24 bg-[#EB268F]" />
          </div>
        </div>

        {/* Bloque 2: Por qué elegirnos (Estilo Cards) */}
        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {[
            { t: "Pasión Local", d: "Conocemos cada rincón porque amamos nuestra tierra.", c: "bg-white/10 text-white" },
            { t: "Experiencias Únicas", d: "Tours diseñados para salir de lo convencional.", c: "bg-[#F0C65A] text-[#3d2b00]" },
            { t: "Seguridad Total", d: "Tu bienestar es nuestra prioridad en cada ruta.", c: "bg-white/10 text-white" }
          ].map((card, i) => (
            <div key={i} className={`${card.c} p-8 rounded-3xl backdrop-blur-md border border-white/20 shadow-xl hover:-translate-y-2 transition-transform duration-300`} data-aos="fade-up" data-aos-delay={i * 100}>
              <h5 className="text-2xl font-bold mb-4 uppercase tracking-tighter">{card.t}</h5>
              <p className="opacity-90 font-medium">{card.d}</p>
            </div>
          ))}
        </div>

        {/* Bloque de Cierre / CTA */}
        <div className="relative bg-[#EB268F] rounded-[3rem] p-12 text-center overflow-hidden shadow-2xl" data-aos="flip-up">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#F0C65A] rounded-full opacity-20" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-black text-white mb-8 leading-tight">
              ¿Listo para descubrir el encanto de Colombia?
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                href="#tours" 
                className="bg-[#F0C65A] hover:bg-white text-[#3d2b00] px-10 py-4 rounded-full font-black transition-all hover:scale-105 shadow-lg uppercase tracking-wider text-sm"
                aria-label="Ir a la sección de catálogos de destinos turísticos"
              >
                Ver Catálogos de Destinos
              </Link>

              <Link 
                href="#contact"
                className="bg-white/20 hover:bg-white/40 border-2 border-white text-white px-10 py-4 rounded-full font-black transition-all hover:scale-105 uppercase tracking-wider text-sm"
                aria-label="Contactar a un asesor de viajes por WhatsApp"
              >
                Hablar con un Asesor
              </Link>
            </div>
            
            <p className="mt-8 text-white font-bold uppercase tracking-[0.2em] text-xs">
              Rutas del Encanto - Col Travel
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;