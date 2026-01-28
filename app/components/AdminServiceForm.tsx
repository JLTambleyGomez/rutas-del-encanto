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
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-white/10 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">{service ? 'Edit Service' : 'New Service'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Service Name</label>
            <input 
              name="name" 
              defaultValue={service?.name} 
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-lime-500 outline-none" 
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Price (USD)</label>
            <input 
              name="price" 
              type="number" 
              defaultValue={service?.price} 
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-lime-500 outline-none" 
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
            <textarea 
              name="description" 
              defaultValue={service?.description} 
              rows={3}
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-lime-500 outline-none resize-none" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Image</label>
            <div className="relative group cursor-pointer border-2 border-dashed border-white/10 rounded-lg p-4 hover:border-lime-500/50 transition-colors text-center">
              <input type="file" name="images" className="absolute inset-0 opacity-0 cursor-pointer" />
              <Upload className="mx-auto text-slate-500 mb-2" size={24} />
              <p className="text-xs text-slate-500 uppercase tracking-widest">Click or drag to upload</p>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-lime-500 hover:bg-lime-400 text-black font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {loading ? 'Processing...' : <><Save size={18} /> Save Service</>}
          </button>
        </form>
      </div>
    </div>
  );
}