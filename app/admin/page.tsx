'use client';
import { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, LayoutDashboard, Utensils, 
  Map, Star, LogOut, Clock, Image as ImageIcon, 
  Sparkles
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
    <div className="bg-[#BF5557] h-screen flex items-center justify-center text-white font-bold">
      Cargando Panel de Control...
    </div>
  );

  if (!session) return null;

  return (
    <div className="min-h-screen mt-20 bg-[#BF5557] text-white p-6 md:p-12">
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
        
        <button 
          onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
          className="bg-white text-[#EB268F] px-8 py-3 rounded-full font-bold hover:scale-105 transition-all flex items-center gap-2 shadow-lg"
        >
          <Plus size={18} /> Nuevo {activeTab === 'services' ? 'Servicio' : activeTab === 'tours' ? 'Tour' : 'Experiencia'}
        </button>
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