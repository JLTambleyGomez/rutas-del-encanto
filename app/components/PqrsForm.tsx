'use client';

import { useState } from 'react';
import { telephone } from '@/lib/seo';

const types = ['Petición', 'Queja', 'Reclamo', 'Sugerencia'];

const PqrsForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState(types[0]);
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `📋 *${type} - PQRS*\n\nNombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`;
    const url = `https://wa.me/${telephone.replace(/\+/g, '')}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="pqrs-name" className="text-xs font-black uppercase tracking-widest text-slate-700">Nombre completo</label>
          <input
            id="pqrs-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Nombre completo"
            className="w-full px-5 py-3 rounded-2xl border border-[#BF5557]/30 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#F0C65A]"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="pqrs-email" className="text-xs font-black uppercase tracking-widest text-slate-700">Correo electrónico</label>
          <input
            id="pqrs-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Correo electrónico"
            className="w-full px-5 py-3 rounded-2xl border border-[#BF5557]/30 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#F0C65A]"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-black uppercase tracking-widest text-slate-700">Tipo de solicitud</label>
        <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Tipo de solicitud">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={type === t}
              onClick={() => setType(t)}
              className={`px-5 py-4 rounded-full text-sm font-bold uppercase tracking-wide transition-colors ${
                type === t ? 'bg-[#EB268F] text-white' : 'bg-[#BF5557]/10 text-slate-700 hover:bg-[#BF5557]/20'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="pqrs-message" className="text-xs font-black uppercase tracking-widest text-slate-700">Mensaje</label>
        <textarea
          id="pqrs-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-label="Mensaje de la solicitud"
          className="w-full px-5 py-3 rounded-2xl border border-[#BF5557]/30 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#F0C65A] resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto bg-[#F0C65A] hover:bg-[#EB268F] hover:text-white text-[#7a5a10] px-10 py-4 rounded-full font-black uppercase tracking-wider text-sm transition-all"
      >
        Enviar por WhatsApp
      </button>
    </form>
  );
};

export default PqrsForm;
