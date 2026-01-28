'use client';

import { useState } from 'react';
import { 
  User, 
  Mail, 
  IdCard, 
  ShieldCheck, 
  ArrowLeftCircle, 
  ArrowRightCircle, 
  X 
} from 'lucide-react';

export default function UserForm({
  userData,
  setUserData,
  onNext,
  onBack,
  termsAccepted,
  setTermsAccepted,
}: {
  userData: { name: string; id: string; email: string };
  setUserData: (data: { name: string; id: string; email: string }) => void;
  termsAccepted: boolean;
  setTermsAccepted: (accepted: boolean) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [localData, setLocalData] = useState(userData);
  const [errors, setErrors] = useState({ name: '', id: '', email: '' });
  const [showModal, setShowModal] = useState(false);

  const handleNext = () => {
    let formIsValid = true;
    let newErrors = { name: '', id: '', email: '' };

    if (!localData.name) {
      newErrors.name = 'Por favor, ingresa tu nombre completo';
      formIsValid = false;
    }
    if (!localData.id) {
      newErrors.id = 'Ingresa tu número de identificación';
      formIsValid = false;
    }
    if (!localData.email) {
      newErrors.email = 'El correo es obligatorio';
      formIsValid = false;
    } else if (!/\S+@\S+\.\S+/.test(localData.email)) {
      newErrors.email = 'Ingresa un correo válido';
      formIsValid = false;
    }

    setErrors(newErrors);
    if (formIsValid) {
      setUserData(localData);
      onNext();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-transparent">
      <div className="w-full max-w-lg bg-stone-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-2xl animate-in fade-in zoom-in duration-500">
        
        <header className="text-center mb-10">
          <div className="inline-flex p-3 rounded-full bg-lime-400/10 text-lime-400 mb-4">
            <User size={28} />
          </div>
          <h2 className="text-3xl font-serif italic text-white">Tus Datos</h2>
          <p className="text-stone-400 text-sm mt-2">Necesitamos esta información para tu registro</p>
        </header>

        <div className="space-y-6">
          {/* Input Nombre */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-500 group-focus-within:text-lime-400 transition-colors">
              <User size={18} />
            </div>
            <input
              type="text"
              placeholder="Nombre Completo"
              value={localData.name}
              onChange={(e) => setLocalData({ ...localData, name: e.target.value })}
              className={`w-full bg-black/20 border ${errors.name ? 'border-red-500/50' : 'border-white/10'} focus:border-lime-400/50 rounded-2xl py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-stone-600`}
            />
            {errors.name && <p className="text-red-400 text-[10px] mt-1 ml-4 uppercase font-bold tracking-widest leading-none">{errors.name}</p>}
          </div>

          {/* Input ID */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-500 group-focus-within:text-lime-400 transition-colors">
              <IdCard size={18} />
            </div>
            <input
              type="text"
              placeholder="Cédula o Pasaporte"
              value={localData.id}
              onChange={(e) => setLocalData({ ...localData, id: e.target.value })}
              className={`w-full bg-black/20 border ${errors.id ? 'border-red-500/50' : 'border-white/10'} focus:border-lime-400/50 rounded-2xl py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-stone-600`}
            />
            {errors.id && <p className="text-red-400 text-[10px] mt-1 ml-4 uppercase font-bold tracking-widest leading-none">{errors.id}</p>}
          </div>

          {/* Input Email */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-500 group-focus-within:text-lime-400 transition-colors">
              <Mail size={18} />
            </div>
            <input
              type="email"
              placeholder="Correo Electrónico"
              value={localData.email}
              onChange={(e) => setLocalData({ ...localData, email: e.target.value })}
              className={`w-full bg-black/20 border ${errors.email ? 'border-red-500/50' : 'border-white/10'} focus:border-lime-400/50 rounded-2xl py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-stone-600`}
            />
            {errors.email && <p className="text-red-400 text-[10px] mt-1 ml-4 uppercase font-bold tracking-widest leading-none">{errors.email}</p>}
          </div>

          {/* Términos y Condiciones */}
          <div className="pt-4 border-t border-white/5">
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative mt-1">
                <input 
                  type="checkbox" 
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="w-5 h-5 border-2 border-stone-600 rounded peer-checked:bg-lime-400 peer-checked:border-lime-400 transition-all"></div>
                <ShieldCheck className="absolute inset-0 text-black scale-0 peer-checked:scale-100 transition-transform m-auto" size={14} strokeWidth={3} />
              </div>
              <span className="text-xs text-stone-400 leading-relaxed">
                Acepto los <button type="button" onClick={() => setShowModal(true)} className="text-lime-400 hover:underline">términos y condiciones</button> de Reserva Iku Amazonas.
              </span>
            </label>
          </div>
        </div>

        {/* Botones de Navegación */}
        <div className="flex justify-center gap-12 mt-12">
          <button onClick={onBack} className="flex flex-col items-center gap-2 group">
            <ArrowLeftCircle size={44} strokeWidth={1} className="text-stone-500 group-hover:text-white transition-all group-hover:scale-110" />
            <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Atrás</span>
          </button>
          
          <button 
            onClick={handleNext} 
            disabled={!termsAccepted}
            className={`flex flex-col items-center gap-2 group transition-all ${!termsAccepted ? 'opacity-20 grayscale' : ''}`}
          >
            <ArrowRightCircle size={44} strokeWidth={1} className="text-lime-400 group-hover:text-white transition-all group-hover:scale-110" />
            <span className="text-[10px] uppercase tracking-widest text-lime-400 font-bold font-mono">Siguiente</span>
          </button>
        </div>
      </div>

      {/* Modal Moderno */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300 backdrop-blur-md">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(false)} />
          <div className="relative bg-stone-900 border border-white/10 p-8 rounded-[2rem] max-w-lg w-full shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-serif italic text-white">Términos y Condiciones</h3>
              <button onClick={() => setShowModal(false)} className="text-stone-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4 text-stone-400 text-sm max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
              <p><strong>Reserva Iku Amazonas</strong> no se hace responsable por objetos perdidos dentro de las cabañas. El huésped es responsable de sus pertenencias.</p>
              <p>Contamos con extintores, salidas de emergencia, kit de primeros auxilios y camilla para tu seguridad.</p>
              <p>Los reembolsos están sujetos a una deducción del 20% por costos administrativos y de depósito. Pagos vía PayPal incluyen un cargo adicional del 4%.</p>
              <p>Al llegar, es obligatorio el registro en el libro de huéspedes.</p>
            </div>

            <button 
              onClick={() => setShowModal(false)}
              className="w-full mt-8 py-4 bg-lime-400 text-black font-bold rounded-2xl hover:bg-lime-300 transition-colors uppercase tracking-widest text-sm"
            >
              He leído y entiendo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}