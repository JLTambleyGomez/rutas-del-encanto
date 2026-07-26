'use client';
import { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, LayoutDashboard, Utensils, 
  Map, Star, LogOut, Clock, Image as ImageIcon, 
  Sparkles, HelpCircle, X, BookOpen, CheckCircle
} from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

// Componentes
import AdminServiceForm from '@/app/components/AdminServiceForm';
import AdminTourForm from '@/app/components/AdminTourForm';
import AdminExperienceForm from '@/app/components/AdminExperienceForm';

export default function AdminPage() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState<'services' | 'tours' | 'experiences'>('tours');
  const [services, setServices] = useState([]);
  const [tours, setTours] = useState<any[]>([]);
  const [experiences, setExperiences] = useState([]);
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [featuredId, setFeaturedId] = useState<number | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  // Redirección si no es admin
  useEffect(() => {
    if (status === "unauthenticated" || (status === "authenticated" && !session?.user?.admin)) {
      router.push('/login');
    }
  }, [status, session, router]);

  const fetchData = async () => {
    try {
      const endpoint = activeTab === 'services' ? '/api/services' : 
                       activeTab === 'tours' ? '/api/tours' : '/api/experiences';
      const res = await fetch(endpoint);
      const data = await res.json();
      
      if (activeTab === 'services') setServices(data);
      else if (activeTab === 'tours') setTours(data);
      else setExperiences(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => { 
    if (status === "authenticated") fetchData(); 
  }, [activeTab, status]);

  // Obtener el ID del tour destacado
  useEffect(() => {
    if (tours.length > 0) {
      const featured = tours.find((t: any) => t.featured);
      setFeaturedId(featured?.id || null);
    }
  }, [tours]);

  const handleToggleFeatured = async (id: number) => {
    try {
      await fetch(`/api/tours/${id}/featured`, { method: 'PUT' });
      fetchData();
    } catch (error) {
      console.error("Error al cambiar tour destacado:", error);
    }
  };

  const handleDelete = async (id: number) => {
    const labels = { services: 'servicio', tours: 'tour', experiences: 'experiencia' };
    if (confirm(`¿Estás seguro? Esto eliminará el ${labels[activeTab]} y sus imágenes.`)) {
      await fetch(`/api/${activeTab}/${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  if (status === "loading") return (
    <div className="bg-[#9E4648] h-screen flex items-center justify-center text-white font-bold">
      Cargando Panel de Control...
    </div>
  );

  if (!session) return null;

  return (
    <div className="min-h-screen mt-20 bg-[#9E4648] text-white p-6 md:p-12">
      {/* HEADER USUARIO */}
      <div className="flex justify-end mb-4">
          <div className="bg-white px-4 py-2 rounded-full border border-slate-200 flex items-center gap-4 shadow-sm">
              <span className="text-xs text-slate-500 font-medium">Agente: <b className="text-[#EB268F]">{session.user?.name}</b></span>
              <button onClick={() => signOut()} className="text-slate-400 hover:text-[#EB268F] transition-colors">
                <LogOut size={16} />
              </button>
          </div>
       </div>

      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-slate-200 pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-3">
            <LayoutDashboard className="text-[#EB268F]" /> Panel Rutas del Encanto
          </h1>
          <p className="text-white/80 mt-2 font-medium">Gestiona el catálogo de experiencias y servicios logísticos.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowHelp(true)}
            className="bg-white/20 hover:bg-white/30 border border-white/30 text-white px-6 py-3 rounded-full font-bold transition-all flex items-center gap-2"
            title="Guía de uso del panel"
          >
            <HelpCircle size={18} /> Guía
          </button>
          <button 
            onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
            className="bg-white text-[#EB268F] px-8 py-3 rounded-full font-bold hover:scale-105 transition-all flex items-center gap-2 shadow-lg"
          >
            <Plus size={18} /> Nuevo {activeTab === 'services' ? 'Servicio' : activeTab === 'tours' ? 'Tour' : 'Experiencia'}
          </button>
        </div>
      </header>

      {/* TABS */}
      <nav className="flex gap-8 mb-8 border-b border-white/20">
        <TabButton active={activeTab === 'tours'} onClick={() => setActiveTab('tours')} icon={<Map size={20}/>} label="Tours" />
        <TabButton active={activeTab === 'experiences'} onClick={() => setActiveTab('experiences')} icon={<Star size={20}/>} label="Experiencias" />
        <TabButton active={activeTab === 'services'} onClick={() => setActiveTab('services')} icon={<Utensils size={20}/>} label="Servicios" />
      </nav>

      {/* GRID DE CONTENIDO */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activeTab === 'tours' && tours.length > 0 && tours.map((t: any) => (
          <TourCard 
            key={t.id} 
            tour={t} 
            isFeatured={t.id === featuredId}
            onEdit={() => { setEditingItem(t); setIsModalOpen(true); }} 
            onDelete={() => handleDelete(t.id)}
            onToggleFeatured={() => handleToggleFeatured(t.id)}
          />
        ))}
        {activeTab === 'experiences' &&experiences.length > 0 && experiences.map((e: any) => (
          <ExperienceCard key={e.id} experience={e} onEdit={() => { setEditingItem(e); setIsModalOpen(true); }} onDelete={() => handleDelete(e.id)} />
        ))}
        {activeTab === 'services' && services.length > 0 && services.map((s: any) => (
          <ServiceCard key={s.id} service={s} onEdit={() => { setEditingItem(s); setIsModalOpen(true); }} onDelete={() => handleDelete(s.id)} />
        ))}
      </div>

      {/* MODALES */}
      {isModalOpen && (
        <>
          {activeTab === 'services' && <AdminServiceForm service={editingItem} onClose={() => setIsModalOpen(false)} onRefresh={fetchData} />}
          {activeTab === 'tours' && <AdminTourForm tour={editingItem} onClose={() => setIsModalOpen(false)} onRefresh={fetchData} />}
          {activeTab === 'experiences' && <AdminExperienceForm experience={editingItem} onClose={() => setIsModalOpen(false)} onRefresh={fetchData} />}
        </>
      )}

      {/* MODAL DE AYUDA */}
      {showHelp && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10 rounded-t-[2.5rem]">
              <div className="flex items-center gap-3">
                <BookOpen className="text-[#EB268F]" size={24} />
                <h2 className="text-xl font-black text-slate-800">Guía del Panel de Administración</h2>
              </div>
              <button onClick={() => setShowHelp(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-[#EB268F] transition-all">
                <X size={24} />
              </button>
            </div>
            <div className="p-8 space-y-8 text-slate-700">
              
              {/* SECCIÓN TOURS */}
              <section>
                <h3 className="flex items-center gap-2 text-lg font-black text-slate-800 mb-3">
                  <Map size={20} className="text-[#EB268F]" /> Tours
                </h3>
                <div className="space-y-4 text-sm leading-relaxed">
                  <div className="flex gap-3 items-start">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <div><strong>Crear un tour:</strong> Haz clic en <span className="font-bold text-[#EB268F]">+ Nuevo Tour</span>. Completa nombre, precio, duración, ubicación y descripción. Sube una imagen de portada y fotos adicionales para la galería. Agrega qué incluye y qué no incluye la experiencia.</div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <div><strong>Editar un tour:</strong> Haz clic en el ícono ✏️ sobre la tarjeta del tour. Puedes modificar cualquier campo y reemplazar imágenes.</div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <div><strong>Eliminar un tour:</strong> Haz clic en el ícono 🗑️. Se borrará el tour y sus imágenes de Cloudinary permanentemente.</div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <div><strong>⭐ Tour destacado:</strong> Usa el botón de estrella ⭐ para marcar un tour como destacado. Este tour aparecerá en la sección "Tour Destacado" del sitio web y su nombre se mostrará en el Hero. Solo puede haber un tour destacado a la vez.</div>
                  </div>
                </div>
              </section>

              {/* SECCIÓN EXPERIENCIAS */}
              <section className="border-t border-slate-100 pt-6">
                <h3 className="flex items-center gap-2 text-lg font-black text-slate-800 mb-3">
                  <Star size={20} className="text-[#EB268F]" /> Experiencias
                </h3>
                <div className="space-y-4 text-sm leading-relaxed">
                  <div className="flex gap-3 items-start">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <div><strong>Crear experiencia:</strong> Las experiencias son galerías visuales que aparecen en la sección "Experiencias" del homepage. Agrega nombre, descripción y varias fotos.</div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <div><strong>Nota:</strong> A diferencia de los tours, las experiencias no tienen precio ni enlace a detalle. Son puramente visuales.</div>
                  </div>
                </div>
              </section>

              {/* SECCIÓN SERVICIOS */}
              <section className="border-t border-slate-100 pt-6">
                <h3 className="flex items-center gap-2 text-lg font-black text-slate-800 mb-3">
                  <Utensils size={20} className="text-[#EB268F]" /> Servicios
                </h3>
                <div className="space-y-4 text-sm leading-relaxed">
                  <div className="flex gap-3 items-start">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <div><strong>Crear servicio:</strong> Los servicios aparecen en la sección "Servicios Logísticos" y representan servicios complementarios como trámites de visa, transporte VIP, hoteles, etc.</div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <div><strong>Categorías:</strong> Asigna una categoría como <code className="bg-slate-100 px-2 py-0.5 rounded text-xs font-mono">TRÁMITES</code>, <code className="bg-slate-100 px-2 py-0.5 rounded text-xs font-mono">TRANSPORTE</code> o <code className="bg-slate-100 px-2 py-0.5 rounded text-xs font-mono">HOTELES</code> para organizarlos en el sitio.</div>
                  </div>
                </div>
              </section>

              {/* CONSEJOS GENERALES */}
              <section className="border-t border-slate-100 pt-6">
                <h3 className="flex items-center gap-2 text-lg font-black text-slate-800 mb-3">
                  <BookOpen size={20} className="text-[#EB268F]" /> Consejos Generales
                </h3>
                <ul className="space-y-4 text-sm leading-relaxed list-disc pl-5 marker:text-[#EB268F]">
                  <li>Los cambios se reflejan <strong>inmediatamente</strong> en el sitio web después de guardar.</li>
                  <li>Las imágenes se suben a <strong>Cloudinary</strong> y se optimizan automáticamente.</li>
                  <li>Si eliminas una imagen de un tour existente, también se borra de Cloudinary.</li>
                  <li>Usa imágenes de alta calidad (1920x1080px recomendado) para mejores resultados visuales.</li>
                  <li>El tour destacado aparece tanto en el Hero como en la sección "Tour Destacado" del homepage.</li>
                </ul>
              </section>

              <div className="border-t border-slate-100 pt-6 text-center">
                <button 
                  onClick={() => setShowHelp(false)}
                  className="bg-[#EB268F] text-white px-10 py-4 rounded-full font-black hover:scale-105 transition-all"
                >
                  Entendido
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- SUB-COMPONENTES AUXILIARES ---

function TabButton({ active, onClick, icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 pb-4 border-b-4 transition-all font-bold ${active ? 'border-[#F0C65A] text-white' : 'border-transparent text-white/50 hover:text-white'}`}
    >
      {icon} {label}
    </button>
  );
}

function TourCard({ tour, isFeatured, onEdit, onDelete, onToggleFeatured }: any) {
  return (
    <div className={`bg-white rounded-3xl overflow-hidden shadow-md group hover:shadow-xl transition-all ${isFeatured ? 'ring-2 ring-[#F0C65A]' : ''}`}>
      <div className="relative h-52">
        <img src={tour.images?.[0] || '/placeholder.jpg'} alt={tour.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        
        {/* Featured badge */}
        {isFeatured && (
          <div className="absolute top-4 left-4 bg-[#F0C65A] text-slate-900 text-[9px] font-black px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
            <Sparkles size={12} /> DESTACADO
          </div>
        )}

        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            onClick={onToggleFeatured}
            className={`p-2 rounded-xl transition-colors shadow-sm ${isFeatured ? 'bg-[#F0C65A] text-slate-900' : 'bg-white/90 text-slate-400 hover:text-[#F0C65A]'}`}
            title={isFeatured ? 'Quitar destacado' : 'Marcar como destacado'}
          >
            <Sparkles size={16} />
          </button>
          <button onClick={onEdit} className="p-2 bg-white/90 rounded-xl text-slate-600 hover:text-[#EB268F] transition-colors shadow-sm"><Edit2 size={16} /></button>
          <button onClick={onDelete} className="p-2 bg-white/90 rounded-xl text-slate-600 hover:text-red-500 transition-colors shadow-sm"><Trash2 size={16} /></button>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-black text-slate-800 mb-2">{tour.name}</h3>
        <div className="flex items-center justify-between text-slate-500 text-sm mb-4">
          <span className="flex items-center gap-1 font-bold text-[#EB268F] text-lg">${Number(tour.price).toLocaleString()} COP</span>
          <span className="flex items-center gap-1"><Clock size={14}/> {tour.duration}</span>
        </div>
        <p className="text-slate-400 text-sm line-clamp-2">{tour.description}</p>
      </div>
    </div>
  );
}

function ExperienceCard({ experience, onEdit, onDelete }: any) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md group border border-slate-100">
      <div className="relative h-48">
        <img src={experience.images?.[0] || '/placeholder.jpg'} alt={experience.name} className="w-full h-full object-cover" />
        <div className="absolute top-3 right-3 flex gap-2">
          <button onClick={onEdit} className="p-2 bg-white/90 rounded-xl text-slate-600 hover:text-[#EB268F] shadow-sm"><Edit2 size={14} /></button>
          <button onClick={onDelete} className="p-2 bg-white/90 rounded-xl text-slate-600 hover:text-red-500 shadow-sm"><Trash2 size={14} /></button>
        </div>
        <div className="absolute bottom-3 left-3 bg-[#F0C65A] px-3 py-1 rounded-full text-[10px] font-black text-slate-900">
          {experience.images?.length || 0} FOTOS
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-slate-800 mb-1">{experience.name}</h3>
        <p className="text-slate-400 text-xs line-clamp-2">{experience.description}</p>
      </div>
    </div>
  );
}

function ServiceCard({ service, onEdit, onDelete }: any) {
  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center gap-6">
      <div className="w-20 h-20 bg-slate-100 rounded-2xl overflow-hidden flex-shrink-0">
        <img src={service.image || '/placeholder.jpg'} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <span className="text-[10px] font-black text-[#F0C65A] uppercase tracking-widest">{service.category}</span>
        <h3 className="font-bold text-slate-800">{service.name}</h3>
        <div className="flex gap-4 mt-3">
          <button onClick={onEdit} className="text-xs font-bold text-slate-400 hover:text-[#EB268F] flex items-center gap-1"><Edit2 size={12} /> Editar</button>
          <button onClick={onDelete} className="text-xs font-bold text-slate-400 hover:text-red-500 flex items-center gap-1"><Trash2 size={12} /> Borrar</button>
        </div>
      </div>
    </div>
  );
}