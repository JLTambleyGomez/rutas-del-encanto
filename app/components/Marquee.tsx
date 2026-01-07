"use client"
import Image from 'next/image';
import { useState, useEffect } from 'react';

interface MarqueeData {
  images: string[];
}

export default function Marquee() {
  const [marqueeData, setMarqueeData] = useState<MarqueeData | null>(null);
  
  useEffect(() => {
    const CACHE_KEY = 'gmpage';
    const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000; // milisegundos

    const fetchData = async () => {
      try {
        const response = await fetch('/api/pageGoMad');
        const data = await response.json();
        
        setMarqueeData(data[0].marquee);
        
        // Guardamos los datos junto con el timestamp actual
        const dataToStore = {
          value: data,
          timestamp: Date.now() // Guardamos el momento exacto del fetch
        };
        localStorage.setItem(CACHE_KEY, JSON.stringify(dataToStore));
      } catch (error) {
        console.error('Error fetching marquee data:', error);
      }
    };

    const storedData = localStorage.getItem(CACHE_KEY);

    if (storedData) {
      const parsedData = JSON.parse(storedData);
      const currentTime = Date.now();
      
      // Verificamos si han pasado más de 24 horas
      const isExpired = currentTime - parsedData.timestamp > TWENTY_FOUR_HOURS;

      if (isExpired) {
        console.log("Datos expirados. Haciendo nuevo fetch...");
        fetchData();
      } else {
        // Datos frescos, los usamos
        setMarqueeData(parsedData.value[0].marquee);
      }
    } else {
      // No hay datos, primer fetch
      fetchData();
    }
  }, []);

  if (!marqueeData || marqueeData.images.length === 0) return null;

  return (
    <div data-aos="fade" className="marquee-container">
      <div className="marquee-track">
        {[...marqueeData.images, ...marqueeData.images].map((img, idx) => (
          <div className="logo-item" key={idx}>
            <Image
              src={img}
              alt={`Client logo or filming location ${idx}`}
              width={100}
              height={50}
              style={{ objectFit: 'contain', height: '80px', width: 'auto' }}
              sizes="(max-width: 768px) 150px, 200px"
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        .marquee-container {
          overflow: hidden;
          padding: 5rem 0;
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
        .logo-item {
          flex-shrink: 0;
          margin-right: 3rem;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}