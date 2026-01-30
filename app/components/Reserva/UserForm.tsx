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
      newErrors.name = 'Please enter your full name';
      formIsValid = false;
    }
    if (!localData.id) {
      newErrors.id = 'Identification number is required';
      formIsValid = false;
    }
    if (!localData.email) {
      newErrors.email = 'Email is required';
      formIsValid = false;
    } else if (!/\S+@\S+\.\S+/.test(localData.email)) {
      newErrors.email = 'Please enter a valid email address';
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
          <h2 className="text-3xl font-serif italic text-white">Your Details</h2>
          <p className="text-stone-400 text-sm mt-2">We need this information to complete your registration</p>
        </header>

        <div className="space-y-6">
          {/* Name Input */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-500 group-focus-within:text-lime-400 transition-colors">
              <User size={18} />
            </div>
            <input
              type="text"
              placeholder="Full Name"
              value={localData.name}
              onChange={(e) => setLocalData({ ...localData, name: e.target.value })}
              className={`w-full bg-black/20 border ${errors.name ? 'border-red-500/50' : 'border-white/10'} focus:border-lime-400/50 rounded-2xl py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-stone-600`}
            />
            {errors.name && <p className="text-red-400 text-[10px] mt-1 ml-4 uppercase font-bold tracking-widest leading-none">{errors.name}</p>}
          </div>

          {/* ID Input */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-500 group-focus-within:text-lime-400 transition-colors">
              <IdCard size={18} />
            </div>
            <input
              type="text"
              placeholder="ID or Passport Number"
              value={localData.id}
              onChange={(e) => setLocalData({ ...localData, id: e.target.value })}
              className={`w-full bg-black/20 border ${errors.id ? 'border-red-500/50' : 'border-white/10'} focus:border-lime-400/50 rounded-2xl py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-stone-600`}
            />
            {errors.id && <p className="text-red-400 text-[10px] mt-1 ml-4 uppercase font-bold tracking-widest leading-none">{errors.id}</p>}
          </div>

          {/* Email Input */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-500 group-focus-within:text-lime-400 transition-colors">
              <Mail size={18} />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              value={localData.email}
              onChange={(e) => setLocalData({ ...localData, email: e.target.value })}
              className={`w-full bg-black/20 border ${errors.email ? 'border-red-500/50' : 'border-white/10'} focus:border-lime-400/50 rounded-2xl py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-stone-600`}
            />
            {errors.email && <p className="text-red-400 text-[10px] mt-1 ml-4 uppercase font-bold tracking-widest leading-none">{errors.email}</p>}
          </div>

          {/* Terms and Conditions Checkbox */}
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
                I accept the <button type="button" onClick={() => setShowModal(true)} className="text-lime-400 hover:underline">terms and conditions</button> of Îkü Amazon Reserve.
              </span>
            </label>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-12 mt-12">
          <button onClick={onBack} className="flex flex-col items-center gap-2 group">
            <ArrowLeftCircle size={44} strokeWidth={1} className="text-stone-500 group-hover:text-white transition-all group-hover:scale-110" />
            <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Back</span>
          </button>
          
          <button 
            onClick={handleNext} 
            disabled={!termsAccepted}
            className={`flex flex-col items-center gap-2 group transition-all ${!termsAccepted ? 'opacity-20 grayscale' : ''}`}
          >
            <ArrowRightCircle size={44} strokeWidth={1} className="text-lime-400 group-hover:text-white transition-all group-hover:scale-110" />
            <span className="text-[10px] uppercase tracking-widest text-lime-400 font-bold font-mono">Next</span>
          </button>
        </div>
      </div>

      {/* Modern Modal synchronized with official Terms */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300 backdrop-blur-md">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowModal(false)} />
          <div className="relative bg-stone-900 border border-white/10 p-8 rounded-[2rem] max-w-lg w-full shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-serif italic text-white">Terms & Conditions</h3>
              <button onClick={() => setShowModal(false)} className="text-stone-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4 text-stone-400 text-sm max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
              <section>
                <h4 className="text-white font-bold mb-1">1. Booking and Payments</h4>
                <p>Reservations are confirmed only after successful payment via Bold or PayPal.</p>
              </section>
              
              <section>
                <h4 className="text-white font-bold mb-1">2. Cancellation Policy</h4>
                <ul className="list-disc pl-4 space-y-1">
                  <li>15+ days before: 100% refund.</li>
                  <li>7-14 days before: 50% refund.</li>
                  <li>Less than 7 days: No refund.</li>
                </ul>
              </section>

              <section>
                <h4 className="text-white font-bold mb-1">3. Nature and Safety</h4>
                <p>Guests acknowledge inherent risks of the jungle (wildlife/weather). Travel insurance and Yellow Fever vaccination are highly recommended.</p>
              </section>

              <section>
                <h4 className="text-white font-bold mb-1">4. Conduct</h4>
                <p>Respect for the ecosystem and Tikuna community is mandatory. Harmful behavior results in eviction without refund.</p>
              </section>
            </div>

            <button 
              onClick={() => setShowModal(false)}
              className="w-full mt-8 py-4 bg-lime-400 text-black font-bold rounded-2xl hover:bg-lime-300 transition-colors uppercase tracking-widest text-sm"
            >
              I have read and understood
            </button>
          </div>
        </div>
      )}
    </div>
  );
}