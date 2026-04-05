'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, ArrowUpRight, Globe, Car, Plane } from 'lucide-react';

interface Service {
  name: string;
  slug: string;
  category: string;
  image?: string | null;
}

const ServicesSection = ({ services }: { services: Service[] }) => {
  
  const getIcon = (category: string) => {
    switch (category.toUpperCase()) {
      case 'TRÁMITES': return <Globe size={20} />;
      case 'TRANSPORTE': return <Car size={20} />;
      default: return <Plane size={20} />;
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FF898B] py-24 lg:py-36">
      {/* Luces de Neón de Fondo (Glow effects) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#EB268F] rounded-full blur-[160px] opacity-10 -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#F0C65A] rounded-full blur-[160px] opacity-5 -ml-64 -mb-64" />

      <div className="relative z-10 container mx-auto px-6">
        
        {/* Encabezado Impactante */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8" data-aos="fade-up">
          <div className="max-w-2xl">
            <h2 className="text-[#EB268F] text-sm font-black uppercase tracking-[0.5em] mb-6 flex items-center gap-4">
              <span className="w-8 h-[2px] bg-[#EB268F]" /> Logística Elite
            </h2>
            <h3 className="text-white text-5xl md:text-7xl font-black leading-tight">
              Soluciones <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0C65A] to-yellow-200">Sin Fronteras</span>
            </h3>
          </div>
          <p className="text-slate-400 font-medium md:max-w-xs text-lg border-l-2 border-[#EB268F] pl-6">
            Expertos en hacer que lo complejo parezca sencillo. Tu viaje, bajo nuestro control.
          </p>
        </div>

        {/* Bento Grid con estilo Dark Glass */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {services.map((service, i) => {
            const isWide = i === 0 || i === 3;
            
            return (
   <Link
  href={`/services/${service.slug}`}
  key={service.slug}
  className={`
    group relative overflow-hidden rounded-[3.5rem] bg-slate-900 border border-white/10 
    hover:border-[#EB268F]/50 transition-all duration-700
    ${isWide ? 'md:col-span-12 lg:col-span-7' : 'md:col-span-6 lg:col-span-5'}
    h-[550px] // Altura fija para que todas las cards respiren igual
  `}
  data-aos="fade-up"
  data-aos-delay={i * 100}
>
  {/* Imagen de Fondo Completa */}
  <div className="absolute inset-0 z-0">
    <Image
      src={service.image || '/placeholder-service.jpg'}
      alt={service.name}
      fill
      className="object-cover scale-105 group-hover:scale-110 transition-transform duration-[2s] ease-out opacity-60 group-hover:opacity-80"
    />
    {/* Gradiente Negro para legibilidad de texto */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent" />
  </div>

  {/* Contenido Flotante */}
  <div className="relative z-10 flex flex-col h-full p-10 lg:p-14">
    
    {/* Badge Superior */}
    <div className="flex justify-between items-start">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-2xl flex items-center gap-3">
        <div className="text-[#F0C65A]">
          {getIcon(service.category)}
        </div>
        <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">
          {service.category}
        </span>
      </div>
      
      {/* Icono de flecha minimalista arriba */}
      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-[#EB268F] group-hover:border-[#EB268F] transition-all duration-500">
        <ArrowUpRight size={24} />
      </div>
    </div>

    {/* Texto en la parte inferior */}
    <div className="mt-auto">
      <h4 className="text-4xl md:text-5xl font-black text-white mb-4 group-hover:text-[#F0C65A] transition-colors duration-500 leading-tight">
        {service.name}
      </h4>
      
      <div className="max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 transition-all duration-700 overflow-hidden">
        <p className="text-slate-200 font-medium text-lg mb-8 max-w-[90%]">
          Soluciones premium de {service.name.toLowerCase()} con el respaldo y seguridad de Rutas del Encanto.
        </p>
      </div>

      <div className="flex items-center gap-4 border-t border-white/10 pt-6">
        <div className="flex items-center gap-3">
          <ShieldCheck size={20} className="text-[#EB268F]" />
          <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">
            Servicio Garantizado
          </span>
        </div>
      </div>
    </div>
  </div>

  {/* Glow decorativo de esquina */}
  <div className="absolute top-0 right-0 w-32 h-32 bg-[#EB268F] blur-[80px] opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
</Link>
            );
          })}
        </div>

        {/* Banner Inferior de Confianza */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
           <div className="flex items-center gap-3 text-white">
              <span className="text-2xl font-black italic">RNT</span>
              <span className="text-sm font-bold tracking-[0.2em]">272928</span>
           </div>
           <div className="h-8 w-[1px] bg-white/20 hidden md:block" />
           <p className="text-white text-[10px] font-black uppercase tracking-[0.5em]">Operador Autorizado Col Travel</p>
           <div className="h-8 w-[1px] bg-white/20 hidden md:block" />
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-white text-[10px] font-black uppercase tracking-widest">Soporte 24/7 Activo</span>
           </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;