'use client';
import Image from 'next/image';
import { useState } from 'react';
import { 
  PlusCircle, 
  MinusCircle, 
  ArrowLeftCircle, 
  ArrowRightCircle, 
  Info,
  Maximize2,
  X
} from 'lucide-react';

type SelectedService = {
  name: string;
  quantity: number;
  price: number;
};

export default function ServicesPicker({
  services,
  selectedDates,
  selectedServices,
  numberOfPeople,
  setSelectedServices,
  onNext,
  onBack,
}: {
  services: any;
  selectedDates: { startDate: Date | null; endDate: Date | null };
  selectedServices: SelectedService[];
  numberOfPeople: number;
  setSelectedServices: React.Dispatch<React.SetStateAction<SelectedService[]>>;
  onNext: () => void;
  onBack: () => void;
}) {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  const nightsCount = selectedDates.startDate && selectedDates.endDate
    ? Math.max(Math.ceil((selectedDates.endDate.getTime() - selectedDates.startDate.getTime()) / (1000 * 60 * 60 * 24)), 1)
    : 0;

  const getQuantity = (serviceName: string) =>
    selectedServices.find(s => s.name.toLowerCase() === serviceName.toLowerCase())?.quantity || 0;

  const updateQuantity = (service: any, delta: number) => {
    // Keywords to allow one extra unit (e.g., breakfast on check-out day)
    const extendedServices = ['breakfast', 'fishing', 'trek', 'hiking', 'walk'];
    const max = extendedServices.some(keyword =>
      service.name.toLowerCase().includes(keyword)
    ) ? nightsCount + 1 : nightsCount;

    setSelectedServices(prev => {
      const existing = prev.find(s => s.name.toLowerCase() === service.name.toLowerCase());
      const newQuantity = Math.max(0, Math.min((existing?.quantity || 0) + delta, max));

      if (existing) {
        return newQuantity > 0
          ? prev.map(s => s.name.toLowerCase() === service.name.toLowerCase()
            ? { ...s, quantity: newQuantity } : s)
          : prev.filter(s => s.name.toLowerCase() !== service.name.toLowerCase());
      } else if (newQuantity > 0) {
        return [...prev, { name: service.name, quantity: newQuantity, price: service.price }];
      }
      return prev;
    });
  };

  const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-24 px-4 sm:px-6">
      <div className="text-center mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
        <h2 className="text-4xl md:text-5xl font-serif italic text-white mb-3">Additional Services</h2>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-lime-400 text-sm backdrop-blur-md">
          <Info size={14} />
          <span>For {numberOfPeople} guests during {nightsCount} {nightsCount === 1 ? 'night' : 'nights'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {services.map((service: any, index: number) => (
          <div 
            key={service.name} 
            className="group relative bg-stone-900/40 border border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-sm transition-all duration-500 hover:border-lime-500/30 hover:shadow-[0_0_30px_rgba(163,230,53,0.1)]"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Image Container */}
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={service.images}
                alt={service.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <button 
                onClick={() => setZoomedImage(service.images)}
                className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-full text-white/70 hover:text-white transition-colors"
              >
                <Maximize2 size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-medium text-white">{capitalize(service.name)}</h4>
                <span className="text-lime-400 font-mono font-bold">${service.price}</span>
              </div>

              <div className="flex items-center justify-between bg-black/40 rounded-2xl p-2 border border-white/5">
                <button 
                  className="p-2 text-stone-500 hover:text-red-400 transition-colors disabled:opacity-20"
                  onClick={() => updateQuantity(service, -1)}
                  disabled={getQuantity(service.name) === 0}
                >
                  <MinusCircle size={24} strokeWidth={1.5} />
                </button>
                
                <span className="text-white font-bold text-lg w-8 text-center">
                  {getQuantity(service.name)}
                </span>

                <button 
                  className="p-2 text-stone-500 hover:text-lime-400 transition-colors"
                  onClick={() => updateQuantity(service, 1)}
                >
                  <PlusCircle size={24} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {zoomedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setZoomedImage(null)}
        >
          <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
            <X size={40} />
          </button>
          <div className="relative w-full max-w-4xl h-[70vh]">
            <Image 
              src={zoomedImage} 
              alt="Zoomed view" 
              fill 
              className="object-contain rounded-2xl" 
            />
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-8 mt-16">
        <button 
          className="group flex flex-col items-center gap-2" 
          onClick={onBack}
        >
          <ArrowLeftCircle 
            size={50} 
            strokeWidth={1} 
            className="text-stone-500 group-hover:text-white transition-all group-hover:scale-110" 
          />
          <span className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-bold">Back</span>
        </button>

        <button 
          className="group flex flex-col items-center gap-2" 
          onClick={onNext}
        >
          <ArrowRightCircle 
            size={50} 
            strokeWidth={1} 
            className="text-lime-500 group-hover:text-lime-400 transition-all group-hover:scale-110" 
          />
          <span className="text-[10px] uppercase tracking-[0.3em] text-lime-500 font-bold">Next</span>
        </button>
      </div>
    </div>
  );
}