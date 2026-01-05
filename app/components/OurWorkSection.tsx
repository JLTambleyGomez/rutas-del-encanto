"use client"
import { useState, useEffect } from 'react';
import LazyYouTube from './LazyYouTube';
import Image from 'next/image';

interface OurWorkSectionProps {
  lang: "es" | "en" | "de";
}

const OurWorkSection = ({ lang }: OurWorkSectionProps) => {
  const [worksData, setWorksData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Diccionario de textos de interfaz
  const ui = {
    es: {
      title: "NUESTROS PROYECTOS",
      desc: "Explora nuestra selección de proyectos más destacados y la calidad cinematográfica que imprimimos en cada entrega."
    },
    en: {
      title: "OUR PROJECTS",
      desc: "Explore our selection of featured projects and the cinematic quality we bring to every production."
    },
    de: {
      title: "UNSERE PROJEKTE",
      desc: "Entdecken Sie unsere Auswahl an herausragenden Projekten und die filmische Qualität, die wir in jede Produktion einbringen."
    }
  }[lang];

  useEffect(() => {
    const processWorks = (data: any) => {
      const works = data[0]?.works || [];
      // .reverse() ordena del más nuevo al más antiguo (asumiendo que vienen en orden cronológico en el JSON)
      // Si el JSON no tiene fecha, el último ingresado será el primero en mostrarse.
      return [...works].reverse();
    };

    const storedWorksData = localStorage.getItem('gmpage');
    if (storedWorksData) {
      const data = JSON.parse(storedWorksData);
      setWorksData(processWorks(data));
      setLoading(false);
    } else {
      fetch('/api/pageGoMad')
        .then((res) => res.json())
        .then((data) => {
          setWorksData(processWorks(data));
          localStorage.setItem('gmpage', JSON.stringify(data || []));
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, []);

  if (loading) return <LoadingSkeleton />;

  return (
    <section id="our-work" data-aos="fade-up" className="relative py-24 bg-[#0000009c] overflow-hidden">
      <Image
        src="/amazonas.jpg"
        className="fixed bg-fixed inset-0 object-cover -z-10 opacity-20 select-none pointer-events-none"
        alt="Fondo Amazonas Go Mad"
        fill
        priority
      />

      {/* Decoración de fondo */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-4xl font-black text-white mb-4 tracking-tighter">
            {ui.title}
          </h2>
          <div className="h-1.5 w-24 bg-green-600 mx-auto rounded-full" />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg">
            {ui.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:px-10 lg:px-20">
          {worksData.map((video, index) => (
            <div
              key={index}
              className="flex flex-col space-y-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-green-500/50 transition-colors"
            >
              <LazyYouTube url={video.url} title={video.name} />
              <div className="px-2 pb-4">
                <h3 className="text-white font-semibold text-lg uppercase tracking-wider line-clamp-2">
                  {video.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LoadingSkeleton = () => (
  <section className="py-24 bg-black min-h-screen">
    <div className="container mx-auto px-6">
      <div className="h-12 w-64 bg-zinc-800 animate-pulse mx-auto mb-16 rounded-lg" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="space-y-4">
            <div className="aspect-video bg-zinc-800 animate-pulse rounded-2xl" />
            <div className="h-4 w-3/4 bg-zinc-800 animate-pulse rounded" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default OurWorkSection;