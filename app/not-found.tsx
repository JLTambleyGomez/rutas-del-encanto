import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { telephone } from '@/lib/seo';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#BF5557] px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <p className="text-8xl font-black text-[#F0C65A] drop-shadow-md">
          404
        </p>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
          Ruta no encontrada
        </h1>

        <p className="mt-6 text-base leading-7 text-white/90 font-medium max-w-md mx-auto">
          Parece que este destino no existe o cambió de dirección. Vuelve al inicio y sigamos planeando tu próximo viaje.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#EB268F] hover:bg-white hover:text-[#EB268F] text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-sm transition-all shadow-lg"
          >
            <MapPin size={18} aria-hidden="true" />
            Volver al inicio
          </Link>

          <a
            href={`https://wa.me/${telephone.replace(/\+/g, '')}?text=Hola! Tengo una duda`}
            className="text-sm font-black text-white hover:text-[#F0C65A] transition-colors uppercase tracking-widest"
          >
            Hablar con un asesor <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </main>
  );
}
