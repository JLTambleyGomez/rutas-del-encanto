import { useState, useEffect } from 'react';

type Props = {
  url: string;
  title?: string;
};

const getVideoId = (url: string) => {
  const match = url.match(/(?:v=|\/(?:embed|be)\/)([a-zA-Z0-9_-]{11})/);
  const id = match?.[1] || '';
  console.log('🎥 Extraído videoId:', id, 'desde URL:', url);
  return id;
};


const LazyYouTube = ({ url, title = 'YouTube video' }: Props) => {
  const [isPlayerVisible, setIsPlayerVisible] = useState(false);
  const videoId = getVideoId(url);

  useEffect(() => {
  }, [videoId]);

  const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;

  if (!videoId) {
    console.warn('⚠️ No se pudo extraer el videoId desde la URL:', url);
    return null;
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl transition-all duration-500 hover:shadow-primary/20 hover:-translate-y-2">
      {/* Aspect Ratio Box */}
      <div className="relative aspect-video w-full">
        {isPlayerVisible ? (
          <iframe
            src={embedUrl}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div
            onClick={() => setIsPlayerVisible(true)}
            className="absolute inset-0 cursor-pointer overflow-hidden"
          >
            {/* Overlay de color */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            
            {/* Imagen con zoom al hacer hover */}
            <img
              src={thumbnail}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Botón Play Estilizado */}
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 transition-all duration-300 group-hover:scale-125 group-hover:bg-primary group-hover:text-white text-white">
                <svg className="ml-1 h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


export default LazyYouTube;
