'use client';
import { useState } from 'react';
import { Save, X, ImageIcon, Users, DollarSign } from 'lucide-react';

export default function AdminCabanaForm({ cabana, onClose, onRefresh }: any) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    // Si es edición, enviamos a la ruta con ID, si es nuevo a la base
    const url = cabana ? `/api/cabins/${cabana.id}` : '/api/cabins';
    const method = cabana ? 'PATCH' : 'POST';

    try {
      const res = await fetch(url, { method, body: formData });
      if (res.ok) {
        onRefresh();
        onClose();
      }
    } catch (error) {
      console.error("Error saving cabana", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[110] flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-white/5 flex justify-between items-center sticky top-0 bg-zinc-900 z-10">
          <h2 className="text-2xl font-bold text-white">{cabana ? 'Update Cabin' : 'Create New Cabin'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs uppercase tracking-widest font-semibold text-slate-500 mb-2">Cabin Name</label>
              <input 
                name="name" 
                defaultValue={cabana?.name} 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-lime-500 outline-none transition-all" 
                placeholder="e.g. Jaguar's Nest"
                required 
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-slate-500 mb-2">Max Capacity</label>
              <div className="relative">
                <Users className="absolute left-3 top-3.5 text-slate-500" size={18} />
                <input 
                  name="capacity" 
                  type="number" 
                  defaultValue={cabana?.capacity} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:border-lime-500 outline-none" 
                  required 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-slate-500 mb-2">Price per Night (USD)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3.5 text-slate-500" size={18} />
                <input 
                  name="pricePerNight" 
                  type="number" 
                  step="0.01"
                  defaultValue={cabana?.pricePerNight} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:border-lime-500 outline-none" 
                  required 
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-semibold text-slate-500 mb-2">Description</label>
            <textarea 
              name="description" 
              defaultValue={cabana?.description} 
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-lime-500 outline-none resize-none" 
              placeholder="Describe the unique features of this lodge..."
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-semibold text-slate-500 mb-2">Gallery (Multiple Images)</label>
            <div className="relative group border-2 border-dashed border-white/10 rounded-2xl p-8 hover:border-lime-500/50 transition-all text-center bg-white/5">
              <input type="file" name="images" multiple className="absolute inset-0 opacity-0 cursor-pointer" />
              <ImageIcon className="mx-auto text-lime-500 mb-3" size={32} />
              <p className="text-sm text-slate-400">Drag images here or click to browse</p>
              <p className="text-[10px] text-slate-600 mt-2">JPG, PNG or WEBP (Up to 5 images recommended)</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
            <input 
              type="checkbox" 
              name="active" 
              defaultChecked={cabana?.active ?? true} 
              id="active"
              className="w-5 h-5 accent-lime-500"
            />
            <label htmlFor="active" className="text-sm font-medium text-slate-300 cursor-pointer">Published and available for booking</label>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-lime-500 hover:bg-lime-400 text-black font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Uploading Experience...' : <><Save size={20} /> Deploy Cabin</>}
          </button>
        </form>
      </div>
    </div>
  );
}