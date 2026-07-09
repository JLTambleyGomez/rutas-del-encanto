'use client';
import { useState } from 'react';
import { Save, X, PlusCircle, ImageIcon, Trash2, UploadCloud } from 'lucide-react';
import Image from 'next/image';

export default function AdminExperienceForm({ experience, onClose, onRefresh }: any) {
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<(string | File)[]>(experience?.images || []);
  const [previews, setPreviews] = useState<string[]>(experience?.images || []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArr = Array.from(e.target.files);
      setImages([...images, ...filesArr]);
      const newPreviews = filesArr.map(file => URL.createObjectURL(file));
      setPreviews([...previews, ...newPreviews]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
    setPreviews(previews.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    const toKeep = images.filter(img => typeof img === 'string');
    formData.append("toKeep", JSON.stringify(toKeep));

    images.forEach(img => {
      if (img instanceof File) formData.append("images", img);
    });

    const url = experience ? `/api/experiences/${experience.id}` : '/api/experiences';
    const method = experience ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, { method, body: formData });
      if (res.ok) { onRefresh(); onClose(); }
    } catch (error) {
      console.error("Error:", error);
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] w-full max-w-2xl my-auto overflow-hidden shadow-2xl">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-2xl font-black text-slate-800">{experience ? 'Editar' : 'Nueva'} Experiencia</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-[#EB268F]"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Galería de Fotos</label>
            <div className="grid grid-cols-3 gap-4">
              {previews.map((url, idx) => (
                <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden group shadow-md">
                  <Image src={url} alt="preview" fill className="object-cover" />
                  <button type="button" onClick={() => removeImage(idx)} className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
              <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center hover:bg-slate-50 cursor-pointer">
                <input type="file" multiple onChange={handleImageChange} className="hidden" accept="image/*" />
                <PlusCircle className="text-slate-300" size={28} />
                <span className="text-[8px] font-black text-slate-400 mt-2 uppercase">Añadir</span>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <input name="name" defaultValue={experience?.name} className="w-full bg-slate-50 border text-black border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F]" placeholder="Nombre de la experiencia" required />
            <textarea name="description" defaultValue={experience?.description} rows={4} className="w-full text-black bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] resize-none" placeholder="Descripción corta..." required />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-[#EB268F] text-white font-black py-5 rounded-2xl shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50">
            {loading ? 'Sincronizando...' : 'GUARDAR EXPERIENCIA'}
          </button>
        </form>
      </div>
    </div>
  );
}