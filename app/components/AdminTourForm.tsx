'use client';
import { useState } from 'react';
import { Save, X, PlusCircle, MinusCircle, Info, Image as ImageIcon, Trash2, Star, UploadCloud } from 'lucide-react';
import Image from 'next/image';

export default function AdminTourForm({ tour, onClose, onRefresh }: any) {
  const [loading, setLoading] = useState(false);
  
  // 1. Estados de Información Básica y Listas
  const [included, setIncluded] = useState<string[]>(tour?.included || [""]);
  const [notIncluded, setNotIncluded] = useState<string[]>(tour?.notIncluded || [""]);
  
  // 2. Estados de Multimedia Separados
  // cover y gallery pueden contener tanto URLs (strings) como Archivos (File)
  const [cover, setCover] = useState<string | File | null>(tour?.images?.[0] || null);
  const [coverPreview, setCoverPreview] = useState<string | null>(tour?.images?.[0] || null);

  const [gallery, setGallery] = useState<(string | File)[]>(tour?.images?.slice(1) || []);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>(tour?.images?.slice(1) || []);

  // --- Handlers de Listas ---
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

  // --- Handlers de Multimedia ---
  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCover(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArr = Array.from(e.target.files);
      setGallery([...gallery, ...filesArr]);
      const newPreviews = filesArr.map(file => URL.createObjectURL(file));
      setGalleryPreviews([...galleryPreviews, ...newPreviews]);
    }
  };

  const removeFromGallery = (index: number) => {
    setGallery(gallery.filter((_, i) => i !== index));
    setGalleryPreviews(galleryPreviews.filter((_, i) => i !== index));
  };

  const promoteToCover = (index: number) => {
    const newCover = gallery[index];
    const oldCover = cover;
    const newCoverPreview = galleryPreviews[index];
    const oldCoverPreview = coverPreview;

    setCover(newCover);
    setCoverPreview(newCoverPreview);

    if (oldCover) {
      const newGallery = [...gallery];
      newGallery[index] = oldCover;
      setGallery(newGallery);
      
      const newPreviews = [...galleryPreviews];
      newPreviews[index] = oldCoverPreview!;
      setGalleryPreviews(newPreviews);
    } else {
      removeFromGallery(index);
    }
  };

  // --- Envío del Formulario ---
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    // Serializar listas
    formData.append("included", JSON.stringify(included.filter(i => i.trim() !== "")));
    formData.append("notIncluded", JSON.stringify(notIncluded.filter(i => i.trim() !== "")));
    
    // Gestionar imágenes existentes para que el backend no las borre de Cloudinary
    const toKeep: string[] = [];
    if (typeof cover === 'string') toKeep.push(cover);
    gallery.forEach(item => { if (typeof item === 'string') toKeep.push(item); });
    formData.append("toKeep", JSON.stringify(toKeep));

    // Mandar archivos nuevos en orden (Portada primero si es nueva)
    if (cover instanceof File) formData.append("images", cover);
    gallery.forEach(item => {
      if (item instanceof File) formData.append("images", item);
    });

    const url = tour ? `/api/tours/${tour.id}` : '/api/tours';
    const method = tour ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, { method, body: formData });
      if (res.ok) {
        onRefresh();
        onClose();
      }
    } catch (error) {
      console.error("Error al guardar:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] w-full max-w-4xl my-auto overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-30">
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">{tour ? 'Editar Experiencia' : 'Nueva Experiencia'}</h2>
            <p className="text-[10px] text-[#EB268F] font-black uppercase tracking-widest">Rutas del Encanto - Catálogo Admin</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-[#EB268F] transition-all">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-10 max-h-[80vh] overflow-y-auto scrollbar-hide">
          
          {/* SECCIÓN MULTIMEDIA */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-[#EB268F]">
              <ImageIcon size={18} />
              <h3 className="font-black uppercase text-xs tracking-widest">Galería y Portada</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Portada Principal */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Imagen de Portada</label>
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-[#F0C65A] bg-slate-50 group shadow-xl">
                  {coverPreview ? (
                    <>
                      <Image src={coverPreview} alt="Cover" fill className="object-cover" />
                      <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                        <input type="file" onChange={handleCoverChange} className="hidden" accept="image/*" />
                        <UploadCloud className="text-white" size={32} />
                      </label>
                    </>
                  ) : (
                    <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-100 transition-colors">
                      <input type="file" onChange={handleCoverChange} className="hidden" accept="image/*" />
                      <PlusCircle className="text-slate-300 mb-2" size={32} />
                      <span className="text-[10px] font-bold text-slate-400">Subir Portada</span>
                    </label>
                  )}
                  <div className="absolute top-4 left-4 bg-[#F0C65A] text-slate-900 text-[9px] font-black px-3 py-1 rounded-full shadow-lg">PORTADA</div>
                </div>
              </div>

              {/* Galería Secundaria */}
              <div className="md:col-span-2 space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Fotos del Tour (Galería)</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {galleryPreviews.map((url, idx) => (
                    <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-slate-100 group shadow-md">
                      <Image src={url} alt="Gallery" fill className="object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <button type="button" onClick={() => promoteToCover(idx)} className="p-2 bg-[#F0C65A] rounded-full text-slate-900 hover:scale-110 transition-transform" title="Convertir en Portada">
                          <Star size={16} fill="currentColor" />
                        </button>
                        <button type="button" onClick={() => removeFromGallery(idx)} className="p-2 bg-red-500 rounded-full text-white hover:scale-110 transition-transform">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                  <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center hover:bg-slate-50 hover:border-[#EB268F] transition-all cursor-pointer group">
                    <input type="file" multiple onChange={handleGalleryChange} className="hidden" accept="image/*" />
                    <PlusCircle className="text-slate-300 group-hover:text-[#EB268F]" size={28} />
                    <span className="text-[8px] font-black text-slate-400 mt-2 uppercase tracking-tighter">Añadir Fotos</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* INFORMACIÓN BÁSICA */}
          <section className="space-y-6 pt-6 border-t border-slate-50">
            <div className="flex items-center gap-2 text-[#EB268F]">
              <Info size={18} />
              <h3 className="font-black uppercase text-xs tracking-widest">Información Detallada</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Nombre de la Experiencia</label>
                <input name="name" defaultValue={tour?.name} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700 font-medium" placeholder="Ej: Aventura en el Cañón del Chicamocha" required />
              </div>
              
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Precio Comercial (COP)</label>
                <input name="price" type="number" defaultValue={tour?.price} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700 font-mono" placeholder="0.00" required />
              </div>

<div>
      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Duración Estimada</label>
      <input name="duration" defaultValue={tour?.duration} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700" placeholder="Ej: 4 horas o 2 días" required />
    </div>
    
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Ubicación</label>
                <input name="location" defaultValue={tour?.location} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700" placeholder="Ej: San Gil, Santander" required />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Descripción</label>
                <textarea name="description" defaultValue={tour?.description} rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#EB268F] transition-all text-slate-700 resize-none" placeholder="Describe la experiencia..." required />
              </div>
            </div>
          </section>

          {/* LISTAS INCLUYE / NO INCLUYE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="space-y-4">
              <h3 className="text-[10px] font-black text-[#26eb8f] uppercase tracking-widest flex items-center gap-2 ml-1">Incluye</h3>
              <div className="space-y-3">
                {included.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input value={item} onChange={(e) => handleListChange(idx, e.target.value, 'inc')} className="flex-1 text-sm text-black bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 outline-none focus:border-[#26eb8f]" />
                    <button type="button" onClick={() => removeItem(idx, 'inc')} className="text-slate-300 hover:text-red-500 transition-colors"><MinusCircle size={20}/></button>
                  </div>
                ))}
                <button type="button" onClick={() => addItem('inc')} className="text-[#26eb8f] text-[9px] font-black uppercase flex items-center gap-2 hover:opacity-70 transition-opacity">
                  <PlusCircle size={14}/> Añadir Item
                </button>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-[10px] font-black text-[#EB268F] uppercase tracking-widest flex items-center gap-2 ml-1">No Incluye</h3>
              <div className="space-y-3">
                {notIncluded.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input value={item} onChange={(e) => handleListChange(idx, e.target.value, 'notInc')} className="flex-1 text-black text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 outline-none focus:border-[#EB268F]" />
                    <button type="button" onClick={() => removeItem(idx, 'notInc')} className="text-slate-300 hover:text-red-500 transition-colors"><MinusCircle size={20}/></button>
                  </div>
                ))}
                <button type="button" onClick={() => addItem('notInc')} className="text-[#EB268F] text-[9px] font-black uppercase flex items-center gap-2 hover:opacity-70 transition-opacity">
                  <PlusCircle size={14}/> Añadir Item
                </button>
              </div>
            </section>
          </div>

          {/* BOTÓN DE ACCIÓN FINAL */}
          <div className="pt-6 sticky bottom-0 bg-white pb-2">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#EB268F] text-white font-black py-5 rounded-[1.5rem] flex items-center justify-center gap-3 shadow-xl shadow-[#EB268F]/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center gap-3 animate-pulse">Sincronizando con Catálogo...</span>
              ) : (
                <><Save size={20} /> GUARDAR EXPERIENCIA</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}