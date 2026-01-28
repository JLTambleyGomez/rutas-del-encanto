import Image from 'next/image';

const Founders = () => {
  return (
    <section className="relative py-20 px-6 text-center bg-black/50 backdrop-blur-md border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <h2 
          className="text-4xl md:text-5xl font-bold text-white mb-6"
          data-aos="fade-up"
        >
          Founders
        </h2>
        
        <blockquote 
          className="text-xl md:text-2xl italic text-slate-200 mb-16 leading-relaxed max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          “We believe the Amazon is protected not only through actions, but also with love, respect, and conscious presence.” 
          <span className="block mt-4 text-lime-400 not-italic font-semibold text-lg">
            – Fabio & Diana
          </span>
        </blockquote>

        <div className="flex flex-wrap justify-center gap-12 md:gap-24">
          {/* Founder: Diana */}
          <div 
            className="flex flex-col items-center group"
            data-aos="fade-right"
          >
            <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden shadow-2xl  transition-colors duration-500">
              <Image
                src="/diana.jpg"
                alt="Diana Molina - Founder"
                fill
                sizes="(max-width: 768px) 176px, 208px"
                className="object-cover  group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
            </div>
            <p className="mt-6 text-xl font-bold text-white tracking-wide transition-colors">
              Diana Molina
            </p>
            <span className="text-slate-400 text-sm uppercase tracking-widest mt-1">Co-Founder</span>
          </div>

          {/* Founder: Fabio */}
          <div 
            className="flex flex-col items-center group"
            data-aos="fade-left"
          >
            <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden shadow-2xl  transition-colors duration-500">
              <Image
                src="/fabio.jpg"
                alt="Fabio Molina - Founder"
                fill
                sizes="(max-width: 768px) 176px, 208px"
                className="object-cover  group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
            </div>
            <p className="mt-6 text-xl font-bold text-white tracking-wide transition-colors">
              Fabio Molina
            </p>
            <span className="text-slate-400 text-sm uppercase tracking-widest mt-1">Co-Founder</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founders;