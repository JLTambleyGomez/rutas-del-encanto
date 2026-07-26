'use client';

import { useEffect, useState } from 'react';
import { X, Gift } from 'lucide-react';

const STORAGE_KEY = 'rde_newsletter_dismissed';

const NewsletterPopup = () => {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => setVisible(true), 4500);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem(STORAGE_KEY, '1');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      setStatus('error');
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-6">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 pt-10 text-center overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#D46E70] to-[#F0C65A]" />

        <button
          onClick={close}
          aria-label="Cerrar"
          className="absolute top-6 right-4 text-slate-400 hover:text-[#EB268F] transition-colors"
        >
          <X size={22} aria-hidden="true" />
        </button>

        <div className="mx-auto mb-6 w-16 h-16 flex items-center justify-center rounded-full bg-[#D46E70]/10 text-[#EB268F]">
          <Gift size={32} aria-hidden="true" />
        </div>

        {status === 'success' ? (
          <>
            <h3 className="text-2xl font-black text-slate-900 mb-2">¡Listo! 🎉</h3>
            <p className="text-slate-600 font-medium">
              Ya estás suscrito. Pronto recibirás promociones exclusivas e inspiración para viajar.
            </p>
          </>
        ) : (
          <>
            <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 leading-snug">
              🎁 Suscríbete y recibe promociones exclusivas, inspiración para viajar y beneficios especiales.
            </h3>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Correo electrónico para suscribirse al newsletter
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3 rounded-full border border-[#D46E70]/30 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#F0C65A]"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-[#F0C65A] hover:bg-[#EB268F] hover:text-white text-[#3d2b00] px-8 py-3 rounded-full font-black uppercase tracking-wider text-sm transition-all disabled:opacity-60"
              >
                {status === 'loading' ? 'Enviando...' : 'Suscribirme'}
              </button>
              {status === 'error' && (
                <p className="text-sm text-red-500 font-medium">
                  Ocurrió un error, intenta de nuevo.
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default NewsletterPopup;
