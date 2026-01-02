// OurWorkSection.tsx
"use client"
import { useState, useEffect } from 'react';
import LazyYouTube from './LazyYouTube';
import Image from 'next/image';

const OurWorkSection = () => {
  const [worksData, setWorksData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedWorksData = localStorage.getItem('gmpage');
    if (storedWorksData) {
      const works = JSON.parse(storedWorksData);
      setWorksData(works[0]?.works || []);
      setLoading(false);
    } else {
      fetch('/api/pageGoMad')
        .then((res) => res.json())
        .then((data) => {
          setWorksData(data[0]?.works || []);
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
           NUESTROS PROYECTOS
          </h2>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full" />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg">
            Explora nuestra selección de proyectos más destacados y la calidad cinematográfica que imprimimos en cada entrega.
          </p>
        </div>

        <div className="grid grid-cols-1 p-20 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {worksData.map((video, index) => (
            <div 
              key={index} 
              className="flex flex-col space-y-4 p-10 "
 
            >
              <LazyYouTube url={video.url} title={video.name} />
              <div className="px-2">
                <h3 className="text-white font-semibold text-lg uppercase tracking-wider">{video.name}</h3>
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