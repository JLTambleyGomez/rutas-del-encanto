'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Camera, Heart } from 'lucide-react';

interface Experience {
  id: number;
  name: string;
  description: string;
  images: string[];
}

// Sub-componente para manejar el cambio de imágenes individual
const ExperienceCard = ({ exp, index }: { exp: Experience; index: number }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    // Si la experiencia tiene más de una imagen, iniciamos el carrusel
    if (exp.images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % exp.images.length);
    }, 4000); // Cambia cada 4 segundos

    return () => clearInterval(interval);
  }, [exp.images]);

  return (
    <div 
      className="group relative h-[450px] rounded-[3rem] overflow-hidden shadow-xl bg-slate-100"
      data-aos="zoom-in-up"
      data-aos-delay={index * 100}
    >
      {/* Renderizado de imágenes con fundido */}
      {exp.images.map((img, i) => (
        <Image
          key={img}
          src={img}
          alt={`${exp.name} - ${i}`}
          fill
          className={`
            object-cover transition-all duration-1000 ease-in-out
            ${i === currentImageIndex ? 'opacity-100 scale-105' : 'opacity-0 scale-100'}
            group-hover:scale-110
          `}
          priority={i === 0}
        />
      ))}
      
      {/* Overlay de gradiente */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Contenido */}
      <div className="absolute inset-0 p-10 flex flex-col justify-end">
        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <div className="flex items-center gap-2 mb-3">
             <Heart size={16} className="text-[#F0C65A] fill-[#F0C65A]" aria-hidden="true" />
             <span className="text-white/70 text-[10px] font-black uppercase tracking-widest">Momentos Rutas</span>
          </div>
          <h4 className="text-2xl font-black text-white uppercase italic leading-none mb-4">
            {exp.name}
          </h4>
          <p className="text-white/60 text-sm line-clamp-2 font-medium">
            {exp.description}
          </p>
        </div>
      </div>

      {/* Indicadores de imágenes - usando transform para animaciones compositadas */}
      {exp.images.length > 1 && (
        <div className="absolute top-8 right-8 flex gap-1.5">
          {exp.images.map((_, i) => (
            <div 
              key={i}
              className={`h-1 rounded-full transition-transform duration-500 ${i === currentImageIndex ? 'scale-x-[4] bg-[#F0C65A]' : 'scale-x-100 bg-white/40'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ExperiencesSection = ({ experiences }: { experiences: Experience[] }) => {
  if (!experiences || experiences.length === 0) return null;

  return (
    <section id="experiences" className="relative  py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-50 rounded-full blur-3xl opacity-50 -mr-48 -mt-48" />
      
      <div className="relative z-10 container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div data-aos="fade-up">
            <h2 className="text-[#C41C66] text-sm font-black uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
              <Camera size={18} aria-hidden="true" /> Galería de Momentos
            </h2>
            <h3 className="text-slate-200 text-5xl md:text-6xl font-black leading-[0.85] uppercase italic">
              Nuestras <br /> <span className="text-[#F0C65A]">Experiencias</span>
            </h3>
            <p className="text-slate-400 mt-6 max-w-md font-medium">
              Echa un vistazo a las aventuras reales de nuestros viajeros. Momentos VIP capturados en los destinos más mágicos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencesSection;