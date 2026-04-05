'use client';
import { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, LayoutDashboard, Utensils, 
  Map, EyeOff, Eye, LogOut, MapPin, Clock
} from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

// Componentes que deberás crear/adaptar
import AdminServiceForm from '@/app/components/AdminServiceForm';
import AdminTourForm from '@/app/components/AdminTourForm';

export default function AdminPage() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState<'services' | 'tours'>('tours');
  const [services, setServices] = useState([]);
  const [tours, setTours] = useState([]);
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  useEffect(() => {
    if (status === "unauthenticated" || (status === "authenticated" && !session?.user?.admin)) {
      router.push('/login');
    }
  }, [status, session, router]);

  const fetchData = async () => {
    try {
      const endpoint = activeTab === 'services' ? '/api/services' : '/api/tours';
      const res = await fetch(endpoint);
      const data = await res.json();
      if (activeTab === 'services') setServices(data);
      else setTours(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => { 
    if (status === "authenticated") fetchData(); 
  }, [activeTab, status]);

  const handleDelete = async (id: number) => {
    const itemName = activeTab === 'services' ? 'servicio' : 'tour';
    if (confirm(`¿Estás seguro? Esto eliminará el ${itemName} y sus imágenes de Cloudinary.`)) {
      await fetch(`/api/${activeTab === 'services' ? 'services' : 'tours'}/${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  if (status === "loading") return (
    <div className="bg-[#FF898B] h-screen flex items-center justify-center text-white font-bold">
      Cargando Panel de Control...
    </div>
  );

  if (!session) return null;

  return (
    <div className="min-h-screen mt-20 bg-[#FF898B] text-white p-6 md:p-12">
      {/* HEADER USUARIO */}
      <div className="flex justify-end mb-4">
          <div className="bg-white px-4 py-2 rounded-full border border-slate-200 flex items-center gap-4 shadow-sm">
              <span className="text-xs text-slate-500 font-medium">Agente: <b className="text-[#EB268F]">{session.user?.name}</b></span>
              <button 
                onClick={() => signOut()} 
                className="text-slate-400 hover:text-[#EB268F] transition-colors"
                title="Cerrar Sesión"
              >
                <LogOut size={16} />
              </button>
          </div>
       </div>

      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-slate-200 pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-3 ">
            <LayoutDashboard className="text-[#EB268F]" /> Panel Rutas del Encanto
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Gestiona el catálogo de experiencias y servicios logísticos.</p>
        </div>
        
        <button 
          onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
          className=" text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-all flex items-center gap-2 shadow-lg shadow-[#EB268F]/20"
        >
          <Plus size={18} /> Nuevo {activeTab === 'services' ? 'Servicio' : 'Tour'}
        </button>
      </header>

      {/* NAVEGACIÓN POR TABS */}
      <nav className="flex gap-8 mb-8 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('tours')}
          className={`flex items-center gap-2 pb-4 border-b-4 transition-all font-bold ${activeTab === 'tours' ? 'border-[#F0C65A] text-[#EB268F]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <Map size={20} /> Catálogo de Tours
        </button>
        <button 
          onClick={() => setActiveTab('services')}
          className={`flex items-center gap-2 pb-4 border-b-4 transition-all font-bold ${activeTab === 'services' ? 'border-[#F0C65A] text-[#EB268F]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <Utensils size={20} /> Servicios Logísticos
        </button>
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activeTab === 'tours' ? (
          tours.map((t: any) => (
            <TourCard 
              key={t.id} 
              tour={t} 
              onEdit={() => { setEditingItem(t); setIsModalOpen(true); }} 
              onDelete={() => handleDelete(t.id)} 
            />
          ))
        ) : (
          services.map((s: any) => (
            <ServiceCard 
              key={s.id} 
              service={s} 
              onEdit={() => { setEditingItem(s); setIsModalOpen(true); }} 
              onDelete={() => handleDelete(s.id)} 
            />
          ))
        )}
      </div>

      {/* MODALES */}
      {isModalOpen && activeTab === 'services' && (
        <AdminServiceForm service={editingItem} onClose={() => setIsModalOpen(false)} onRefresh={fetchData} />
      )}
      
      {isModalOpen && activeTab === 'tours' && (
        <AdminTourForm tour={editingItem} onClose={() => setIsModalOpen(false)} onRefresh={fetchData} />
      )}
    </div>
  );
}

// --- SUB-COMPONENTES DE CARDS ---

function TourCard({ tour, onEdit, onDelete }: any) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 group hover:shadow-xl transition-all">
      <div className="relative h-52">
        <img 
          src={tour.images?.[0] || '/placeholder.jpg'} 
          alt={tour.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <button onClick={onEdit} className="p-2 bg-white/90 backdrop-blur-md rounded-xl shadow-sm hover:text-[#EB268F] transition-colors">
            <Edit2 size={16} />
          </button>
          <button onClick={onDelete} className="p-2 bg-white/90 backdrop-blur-md rounded-xl shadow-sm hover:text-red-500 transition-colors">
            <Trash2 size={16} />
          </button>
        </div>
        <div className="absolute bottom-4 left-4">
           <span className="bg-[#F0C65A] text-slate-900 px-3 py-1 rounded-full text-xs font-black uppercase shadow-sm">
             {tour.location}
           </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-black text-slate-800 mb-2 leading-tight">{tour.name}</h3>
        <div className="flex items-center gap-4 text-slate-500 text-sm mb-4 font-medium">
          <span className="flex items-center gap-1"><Clock size={14}/> {tour.duration}</span>
          <span className="text-[#EB268F] font-bold text-lg">${Number(tour.price).toLocaleString()} COP</span>
        </div>
        <p className="text-slate-400 text-sm line-clamp-2">{tour.description}</p>
      </div>
    </div>
  );
}

function ServiceCard({ service, onEdit, onDelete }: any) {
  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex items-center gap-6">
      <div className="w-20 h-20 bg-slate-100 rounded-2xl overflow-hidden flex-shrink-0">
        <img src={service.image || '/placeholder.jpg'} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <span className="text-[10px] font-black text-[#F0C65A] uppercase tracking-widest">{service.category}</span>
        <h3 className="font-bold text-slate-800">{service.name}</h3>
        <div className="flex gap-4 mt-3">
          <button onClick={onEdit} className="text-xs font-bold text-slate-400 hover:text-[#EB268F] flex items-center gap-1">
            <Edit2 size={12} /> Editar
          </button>
          <button onClick={onDelete} className="text-xs font-bold text-slate-400 hover:text-red-500 flex items-center gap-1">
            <Trash2 size={12} /> Borrar
          </button>
        </div>
      </div>
    </div>
  );
}