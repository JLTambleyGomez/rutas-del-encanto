'use client';
import Image from 'next/image';

const images = [
  '/mariposa.jpg',
  '/comida3.jpg',
  '/maloca.jpg',
  '/comida2.jpg',
  '/food-02.jpg',
  '/yoga.jpg',
];

export default function PuzzleGallery() {
  return (
    <div className="bg-black/50 backdrop-blur-md py-16 px-6 lg:px-20">
      <h2 
        className="text-white text-center text-4xl md:text-5xl font-bold mb-12"
        data-aos="fade-up"
      >
        Gallery
      </h2>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[250px] gap-4 max-w-7xl mx-auto">
        {images.map((src, index) => (
          <div 
            key={index} 
            className={`relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500
              ${index === 0 ? 'sm:row-span-2' : ''} 
              ${index === 2 ? 'lg:col-span-2' : ''}
            `}
            data-aos="fade-up" 
            data-aos-delay={index * 100}
          >
            {/* Image Wrapper & Effect */}
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={src}
                alt={`Reserva Iku Amazon - Gallery Image ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              
              {/* Overlay sutil al hacer hover */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}