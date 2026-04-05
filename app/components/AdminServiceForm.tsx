'use client';
import { useState } from 'react';
import { Save, X, Upload } from 'lucide-react';

export default function AdminServiceForm({ service, onClose, onRefresh }: any) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    const url = service ? `/api/services/${service.id}` : '/api/services';
    const method = service ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, { method, body: formData });
      if (res.ok) {
        onRefresh();
        onClose();
      }
    } catch (error) {
      console.error("Error saving service", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-100">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-xl font-black text-slate-800">{service ? 'Editar Servicio' : 'Nuevo Servicio'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-[#EB268F] transition-colors"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Nombre del Servicio</label>
            <input 
              name="name" 
              defaultValue={service?.name} 
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:border-[#EB268F] outline-none transition-all" 
              placeholder="Ej: Trámites de Visado"
              required 
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Categoría</label>
            <select 
              name="category" 
              defaultValue={service?.category || "LOGÍSTICA"}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:border-[#EB268F] outline-none transition-all"
            >
              <option value="TRÁMITES">TRÁMITES</option>
              <option value="TRANSPORTE">TRANSPORTE</option>
              <option value="LOGÍSTICA">LOGÍSTICA</option>
              <option value="OTROS">OTROS</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Descripción</label>
            <textarea 
              name="description" 
              defaultValue={service?.description} 
              rows={3}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:border-[#EB268F] outline-none resize-none transition-all" 
              placeholder="Describe brevemente el servicio..."
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Imagen Representativa</label>
            <div className="relative group cursor-pointer border-2 border-dashed border-slate-200 rounded-xl p-6 hover:border-[#EB268F]/50 transition-all text-center bg-slate-50/30">
              <input type="file" name="image" className="absolute inset-0 opacity-0 cursor-pointer" />
              <Upload className="mx-auto text-slate-300 mb-2 group-hover:text-[#EB268F] transition-colors" size={24} />
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Click para subir foto</p>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#EB268F] hover:bg-[#d11f7e] text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#EB268F]/20 disabled:opacity-50"
          >
            {loading ? 'Guardando...' : <><Save size={18} /> Guardar Servicio</>}
          </button>
        </form>
      </div>
    </div>
  );
}