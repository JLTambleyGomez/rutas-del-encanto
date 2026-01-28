'use client';

import { useState, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from 'next/image';
import { toast, ToastContainer } from 'react-toastify';
import { ArrowLeft, ArrowRight, XCircle, Users, CheckCircle2 } from 'lucide-react'; // Usamos Lucide para iconos consistentes
import 'swiper/css';
import 'react-toastify/dist/ReactToastify.css';

type Cabana = {
  id: number;
  name: string;
  description: string;
  images: string[];
  pricePerNight: number;
  capacity: number;
};

export default function CabanasList({
  cabanas,
  selectedCabanas,
  numberOfPeople,
  setNumberOfPeople,
  setSelectedCabanas,
  onBack,
  onNext
}: {
  cabanas: Cabana[],
  selectedCabanas: Cabana[],
  numberOfPeople: number,
  setNumberOfPeople: (number: number) => void;
  setSelectedCabanas: (cabanas: Cabana[]) => void;
  onBack: () => void;
  onNext: () => void
}) {
  const [isHovered, setIsHovered] = useState<number | null>(null);

  const assignedPeople = useMemo(() => {
    return selectedCabanas.reduce((sum, cab) => sum + cab.capacity, 0);
  }, [selectedCabanas]);

  const handleSelectCabana = (cabana: Cabana) => {
    const alreadySelected = selectedCabanas.some(s => s.id === cabana.id);
    if (alreadySelected) {
      toast.info('Esta cabaña ya está seleccionada.');
      return;
    }

    if (assignedPeople >= numberOfPeople) {
      toast.success('¡Ya tienes capacidad suficiente!');
      return;
    }

    const newSelection = [...selectedCabanas, cabana];
    const newAssignedPeople = newSelection.reduce((sum, cab) => sum + cab.capacity, 0);

    setSelectedCabanas(newSelection);
    if (newAssignedPeople >= numberOfPeople) {
      toast.success('¡Capacidad completa!');
    }
  };

  const handleRemoveCabana = (cabanaId: number) => {
    setSelectedCabanas(selectedCabanas.filter(c => c.id !== cabanaId));
    toast.info('Cabaña eliminada.');
  };

  const handleBackAction = () => {
    setNumberOfPeople(1);
    setSelectedCabanas([]);
    onBack();
  };

  return (
    <div className="min-h-screen bg-transparent text-white pb-40">
      <ToastContainer theme="dark" position="top-center" />
      
      <div className="max-w-4xl mx-auto px-6 pt-10">
        {/* Botón Volver */}
        <button 
          onClick={handleBackAction}
          className="group flex items-center gap-2 text-stone-400 hover:text-lime-400 transition-colors mb-8"
        >
          <ArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase tracking-widest text-xs font-bold">Volver al calendario</span>
        </button>

        <h2 className="text-4xl md:text-5xl font-serif font-light mb-12">Elige tu <span className="italic text-lime-400">refugio</span></h2>

        {/* Listado de Cabañas */}
        <div className="grid gap-12">
          {cabanas.map((cabana) => {
            const isSelected = selectedCabanas.some(s => s.id === cabana.id);
            return (
              <div
                key={cabana.id}
                className={`group relative bg-stone-900/40 rounded-[2rem] overflow-hidden border transition-all duration-500 ${
                  isSelected ? 'border-lime-500 shadow-[0_0_30px_rgba(163,230,53,0.1)]' : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex flex-col lg:flex-row">
                  {/* Slider de Imágenes */}
                  <div className="lg:w-1/2 h-72 lg:h-auto relative">
                    <Swiper spaceBetween={0} slidesPerView={1} loop={cabana.images.length > 1} className="h-full w-full">
                      {cabana.images.map((image, index) => (
                        <SwiperSlide key={index}>
                          <div className="relative w-full h-full">
                            <Image
                              src={image}
                              alt={cabana.name}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>

                  {/* Detalles */}
                  <div className="lg:w-1/2 p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl font-bold tracking-tight">{cabana.name}</h3>
                        <div className="text-right">
                          <p className="text-2xl font-mono text-lime-400">${cabana.pricePerNight}</p>
                          <p className="text-[10px] text-stone-500 uppercase tracking-tighter">por noche</p>
                        </div>
                      </div>
                      <p className="text-stone-400 text-sm leading-relaxed mb-6 line-clamp-3">
                        {cabana.description}
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-stone-500">
                        <span className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full">
                          <Users size={14} /> Capacidad: {cabana.capacity}
                        </span>
                      </div>

                      <button
                        onClick={() => handleSelectCabana(cabana)}
                        className={`w-full py-4 rounded-full font-black transition-all ${
                          isSelected 
                            ? 'bg-lime-500 text-black cursor-default'
                            : 'bg-white text-black hover:bg-lime-400'
                        }`}
                      >
                        {isSelected ? 'SELECCIONADA' : 'AÑADIR CABAÑA'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Fijo con Resumen de Selección */}
      <div className="fixed bottom-0 left-0 w-full bg-stone-950/80 backdrop-blur-xl border-t border-white/10 z-50 p-6 shadow-2xl">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Indicador de Capacidad */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold">Capacidad del grupo</p>
            <div className="flex gap-2">
              {Array.from({ length: numberOfPeople }).map((_, index) => (
                <div 
                  key={index} 
                  className={`w-3 h-3 rounded-full transition-all duration-500 ${
                    index < assignedPeople ? 'bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.5)]' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Cabañas Seleccionadas (Chips) */}
          <div className="flex flex-wrap justify-center gap-2">
            {selectedCabanas.map((cab) => (
              <div key={cab.id} className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs animate-in fade-in zoom-in">
                <span className="font-bold">{cab.name}</span>
                <button onClick={() => handleRemoveCabana(cab.id)} className="text-stone-500 hover:text-red-400 transition-colors">
                  <XCircle size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Botón Siguiente */}
          <button 
            disabled={assignedPeople < numberOfPeople}
            onClick={onNext}
            className="group flex items-center gap-3 bg-lime-500 disabled:bg-stone-800 disabled:text-stone-600 text-black px-10 py-4 rounded-full font-black transition-all hover:scale-105 active:scale-95"
          >
            CONTINUAR 
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}