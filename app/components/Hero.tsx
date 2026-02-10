import Image from 'next/image';
import { telephone } from '@/lib/seo';
export default function Hero() {
  return (
    <section className="relative w-full h-[100dvh] flex items-center justify-center text-white overflow-hidden">
      {/* Background */}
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
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Contenido Principal */}
      <div className="relative z-10 text-center px-8 max-w-4xl">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold p-4 mb-6 leading-tight drop-shadow-2xl" data-aos="fade-down">
          Îkü Amazon Reserve
        </h1>

        <p className="text-lg md:text-2xl font-medium text-slate-100 max-w-2xl mx-auto drop-shadow-md mb-10" data-aos="fade-up">
          A space to heal, connect with the universe, and experience the mystical energy of the Amazon.
        </p>

        {/* Botones de Acción */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center" data-aos="fade-up" data-aos-delay="400">
          <a
            href="#about"
            className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white px-8 py-3 rounded-full font-bold transition-all"
          >
            Explore the Sanctuary
          </a>
          <a
            href={`https://wa.me/${telephone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba5a]  px-8 py-3 rounded-full font-bold transition-all shadow-xl flex items-center gap-2 animate-bounce-subtle"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="fill-current"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
            Talk directly to the Founders
          </a>
        </div>

        <p className="mt-4 text-sm italic text-slate-300">Got questions about safety or weather? Just ask us directly.</p>
      </div>
    </section >
  );
}