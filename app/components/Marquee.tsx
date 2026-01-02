"use client"
import Image from 'next/image';
import { useState, useEffect } from 'react';

// Definir el tipo de los datos que esperamos
interface MarqueeData {
  images: string[];
}

export default function Marquee() {
  const [marqueeData, setMarqueeData] = useState<MarqueeData | null>(null);
  
  useEffect(() => {
    // Verificamos si los datos ya están guardados en localStorage
    const storedData = localStorage.getItem('gmpage');
    if(storedData){
    const marqueedata=JSON.parse(storedData)

   setMarqueeData(marqueedata[0].marquee);

    }
else {
      // Si no, hacemos un fetch y guardamos los datos en localStorage
      fetch('/api/pageGoMad')
        .then((response) => response.json())
        .then((data) => {
          const fetchedData = data
          setMarqueeData(fetchedData[0].marquee);
          // Guardamos los datos en localStorage
          localStorage.setItem('gmpage', JSON.stringify(fetchedData));
        })
        .catch((error) => {
          console.error('Error fetching marquee data:', error);
        });
    }
  }, []);

  // Verificamos si no tenemos imágenes
  if (!marqueeData || marqueeData.images.length === 0) return null;

  return (
    <div data-aos="fade" className="marquee-container">
      <div className="marquee-track">
        {[...marqueeData.images, ...marqueeData.images].map((img, idx) => (
          <div className="logo-item" key={idx}>
            <Image
              src={img}
              alt={`Filming location in Bogota ${idx}`}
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
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
