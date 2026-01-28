import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";

// Generar Metadatos Dinámicos para SEO
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = await prisma.service.findUnique({ where: { slug: params.slug } });
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.name} | Reserva Îkü`,
    description: service.description,
    openGraph: {
      images: [service.images],
    },
  };
}

export default async function ServicePage({ params }: { params: { slug: string } }) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
    include: { cabanas: true } // Traemos las cabañas que ofrecen este servicio
  });

  if (!service) notFound();

  return (
    <main className="min-h-screen bg-zinc-950 text-white pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src={service.images} 
              alt={service.name} 
              fill 
              className="object-cover"
            />
          </div>
          
          <div>
            <h1 className="text-5xl font-bold mb-6 text-lime-400">{service.name}</h1>
            <p className="text-2xl font-semibold mb-4">${service.price} USD</p>
            <div className="prose prose-invert prose-lg">
              <p className="text-slate-300 leading-relaxed">
                {service.description}
              </p>
            </div>
            
            <div className="mt-10 p-6 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="text-lg font-bold mb-4 italic text-lime-200">Available in these cabins:</h3>
              <ul className="flex flex-wrap gap-3">
                {service.cabanas.map(cabana => (
                  <li key={cabana.id} className="bg-lime-500/20 text-lime-400 px-4 py-1 rounded-full text-sm border border-lime-500/30">
                    {cabana.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}