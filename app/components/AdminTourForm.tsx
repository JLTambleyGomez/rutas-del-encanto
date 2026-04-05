'use client';
import { useState } from 'react';
import { Save, X, Upload, PlusCircle, MinusCircle, Info } from 'lucide-react';

export default function AdminTourForm({ tour, onClose, onRefresh }: any) {
  const [loading, setLoading] = useState(false);
  
  // Estados para listas dinámicas
  const [included, setIncluded] = useState<string[]>(tour?.included || [""]);
  const [notIncluded, setNotIncluded] = useState<string[]>(tour?.notIncluded || [""]);
  const [imagePreviewCount, setImagePreviewCount] = useState(0);

  const handleListChange = (index: number, value: string, type: 'inc' | 'notInc') => {
    const newArr = type === 'inc' ? [...included] : [...notIncluded];
    newArr[index] = value;
    type === 'inc' ? setIncluded(newArr) : setNotIncluded(newArr);
  };

  const addItem = (type: 'inc' | 'notInc') => {
    type === 'inc' ? setIncluded([...included, ""]) : setNotIncluded([...notIncluded, ""]);
  };

  const removeItem = (index: number, type: 'inc' | 'notInc') => {
    if (type === 'inc') setIncluded(included.filter((_, i) => i !== index));
    else setNotIncluded(notIncluded.filter((_, i) => i !== index));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setImagePreviewCount(e.target.files.length);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    // Limpiar y agregar listas
    formData.append("included", JSON.stringify(included.filter(i => i.trim() !== "")));
    formData.append("notIncluded", JSON.stringify(notIncluded.filter(i => i.trim() !== "")));

    const url = tour ? `/api/tours/${tour.id}` : '/api/tours';
    const method = tour ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, { method, body: formData });
      if (res.ok) {
        onRefresh();
        onClose();
      }
    } catch (error) {
      console.error("Error saving tour", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-3xl my-auto overflow-hidden shadow-2xl border border-slate-100">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-black text-slate-800">{tour ? 'Editar Experiencia' : 'Nueva Experiencia'}</h2>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Rutas del Encanto - Catálogo</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-[#EB268F] transition-all">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8 max-h-[80vh] overflow-y-auto scrollbar-hide">
          
          {/* Información Básica */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-[#EB268F] mb-4">
              <Info size={18} />
              <h3 className="font-black uppercase text-sm tracking-widest">Información Principal</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Nombre del Tour</label>
                <input name="name" defaultValue={tour?.name} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700 font-medium" placeholder="Ej: Maravilla Subterránea de Zipaquirá" required />
              </div>
              
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Precio Comercial (COP)</label>
                <input name="price" type="number" defaultValue={tour?.price} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700 font-mono" placeholder="0.00" required />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Ubicación / Destino</label>
                <input name="location" defaultValue={tour?.location} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700" placeholder="Ej: Zipaquirá, Cundinamarca" required />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Duración Estimada</label>
                <input name="duration" defaultValue={tour?.duration} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700" placeholder="Ej: 8 horas" required />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Descripción del Tour</label>
                <textarea name="description" defaultValue={tour?.description} rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700 resize-none" placeholder="Describe la experiencia detalladamente..." required />
              </div>
            </div>
          </section>

          {/* Listas Dinámicas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Incluye */}
            <section>
              <h3 className="text-xs font-black text-[#26eb8f] uppercase tracking-widest mb-4 flex items-center gap-2">
                <PlusCircle size={16} /> Incluye
              </h3>
              <div className="space-y-3">
                {included.map((item, idx) => (
                  <div key={idx} className="flex gap-2 animate-in fade-in slide-in-from-left-2">
                    <input value={item} onChange={(e) => handleListChange(idx, e.target.value, 'inc')} className="flex-1 text-black bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-[#26eb8f]" placeholder="Ej: Guía bilingüe" />
                    <button type="button" onClick={() => removeItem(idx, 'inc')} className="text-slate-300 hover:text-red-500 transition-colors"><MinusCircle size={20}/></button>
                  </div>
                ))}
                <button type="button" onClick={() => addItem('inc')} className="text-[#26eb8f] text-[10px] font-black uppercase tracking-widest flex items-center gap-2 pt-2 hover:opacity-70">
                  <PlusCircle size={14}/> Añadir Item
                </button>
              </div>
            </section>

            {/* No Incluye */}
            <section>
              <h3 className="text-xs font-black text-[#EB268F] uppercase tracking-widest mb-4 flex items-center gap-2">
                <MinusCircle size={16} /> No Incluye
              </h3>
              <div className="space-y-3">
                {notIncluded.map((item, idx) => (
                  <div key={idx} className="flex gap-2 animate-in fade-in slide-in-from-right-2">
                    <input value={item} onChange={(e) => handleListChange(idx, e.target.value, 'notInc')} className="flex-1 bg-slate-50 border border-slate-200 text-black rounded-xl px-4 py-2 text-sm outline-none focus:border-[#EB268F]" placeholder="Ej: Propinas" />
                    <button type="button" onClick={() => removeItem(idx, 'notInc')} className="text-slate-300 hover:text-red-500 transition-colors"><MinusCircle size={20}/></button>
                  </div>
                ))}
                <button type="button" onClick={() => addItem('notInc')} className="text-[#EB268F] text-[10px] font-black uppercase tracking-widest flex items-center gap-2 pt-2 hover:opacity-70">
                  <PlusCircle size={14}/> Añadir Item
                </button>
              </div>
            </section>
          </div>

          {/* Multimedia */}
          <section>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1 text-center">Galería de Imágenes</label>
            <div className="relative group border-4 border-dashed border-slate-100 rounded-3xl p-10 text-center bg-slate-50/50 hover:bg-white hover:border-[#F0C65A]/50 transition-all cursor-pointer">
              <input type="file" name="images" multiple onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
              <Upload className="mx-auto text-slate-300 mb-4 group-hover:scale-110 transition-transform" size={40} />
              <p className="text-sm font-bold text-slate-500">
                {imagePreviewCount > 0 ? `${imagePreviewCount} fotos seleccionadas` : 'Arrastra las fotos aquí o haz clic'}
              </p>
              <p className="text-[10px] text-slate-400 uppercase mt-2">Formatos: JPG, PNG • Máx 5MB por foto</p>
            </div>
          </section>

          {/* Botón Guardar */}
          <div className="pt-4 sticky bottom-0 bg-white pb-2">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#EB268F] text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-[#EB268F]/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
            >
              {loading ? (
                <span className="flex items-center gap-2 animate-pulse">Procesando Experiencia...</span>
              ) : (
                <><Save size={20} /> GUARDAR TOUR EN CATÁLOGO</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}