import Link from 'next/link';
import Image from 'next/image';

// Interfaz ajustada para coincidir exactamente con lo que devuelve Prisma
interface Service {
  id: number; // Cambiado de string a number
  slug: string;
  name: string;
  description: string | null; // Permitimos null para evitar errores de tipado
  price: number;
  images?: string; 
}

interface ServicesSectionProps {
  services: Service[];
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services"
      className="relative bg-fixed bg-center bg-cover text-white"
      style={{ backgroundImage: "url('/amazonas.jpg')" }}
    >
      <div className="bg-black/60 py-20 px-6 md:px-12 lg:px-24">
        
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Our Experiences</h2>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            Connect with nature through unique activities led by local experts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="group bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-2 hover:bg-black/60 hover:shadow-2xl"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="relative aspect-square overflow-hidden rounded-xl mb-6">
                <Image
                  src={service.images || '/cabana.jpg'}
                  alt={service.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-lime-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  ${service.price} COP
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-lime-400 transition-colors">
                {service.name}
              </h3>
              
              {/* Fallback por si la descripción es null */}
              <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
                {service.description || "Deep dive into the Amazonian essence with this unique experience."}
              </p>

              <div className="mt-4 flex items-center text-lime-400 text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <span className="ml-2">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}