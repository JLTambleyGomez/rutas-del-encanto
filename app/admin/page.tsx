'use client';
import { useState, useEffect } from 'react';
import { 
  Plus, Edit2, Trash2, LayoutDashboard, Utensils, 
  Home, EyeOff, Eye, ClipboardList ,LogOut
} from 'lucide-react';
import { signOut, useSession } from 'next-auth/react'; // Importa esto
// Componentes locales
import AdminServiceForm from '@/app/components/AdminServiceForm';
import AdminCabanaForm from '@/app/components/AdminCabanaForm';
import AdminCalendar from '@/app/components/AdminCalendar';
import { useRouter } from 'next/navigation'; // Importa el rout er


export default function AdminPage() {
    const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState<'services' | 'cabanas' | 'bookings'>('bookings');
  const [services, setServices] = useState([]);
  const [cabanas, setCabanas] = useState([]);
const router = useRouter();  
  // Estados para Modales
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
useEffect(() => {
  // Si terminó de cargar y no hay sesión O la sesión no tiene rol admin
  if (status === "unauthenticated" || (status === "authenticated" && !session?.user?.admin)) {
    router.push('/login');
  }
}, [status, session, router]);



  const fetchData = async () => {
    try {
      if (activeTab === 'services') {
        const res = await fetch('/api/services');
        const data = await res.json();
        setServices(data);
      } else if (activeTab === 'cabanas') {
        const res = await fetch('/api/cabins');
        const data = await res.json();
        setCabanas(data);
      }
      // 'bookings' carga sus propios datos internamente en AdminBookings
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => { 
    fetchData(); 
  }, [activeTab]);

  const handleDelete = async (id: number) => {
    const itemName = activeTab === 'services' ? 'service' : 'cabin';
    if (confirm(`Are you sure? This will delete the ${itemName} and its images.`)) {
      await fetch(`/api/${activeTab === 'services' ? 'services' : 'cabins'}/${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  const toggleStatus = async (id: number, currentStatus: boolean) => {
    await fetch(`/api/cabins/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ active: !currentStatus }),
      headers: { 'Content-Type': 'application/json' }
    });
    fetchData();
  };
  if (status === "loading") return <div className="bg-black h-screen flex items-center justify-center text-lime-400">Loading Access...</div>
  if (!session) return null;
  return (
    <div className="min-h-screen mt-20 bg-black text-white p-6 md:p-12">
      {/* HEADER */}
      <div className="flex justify-end mb-4">
          <div className="bg-zinc-900 px-4 py-2 rounded-full border border-white/5 flex items-center gap-4">
             <span className="text-xs text-slate-400">Admin: <b className="text-white">{session.user?.name}</b></span>
             <button 
               onClick={() => signOut()} 
               className="text-slate-400 hover:text-red-500 transition-colors"
               title="Sign Out"
             >
               <LogOut size={16} />
             </button>
          </div>
       </div>

      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-white/10 pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <LayoutDashboard className="text-lime-400" /> IKU Administration
          </h1>
          <p className="text-slate-400 mt-2">Manage your Amazonian experiences, lodges, and reservations.</p>
        </div>
        
        {activeTab !== 'bookings' && (
          <button 
            onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
            className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-lime-400 transition-colors flex items-center gap-2 shadow-lg shadow-lime-500/10"
          >
            <Plus size={18} /> Add {activeTab === 'services' ? 'Service' : 'Cabin'}
          </button>
        )}
      </header>

      {/* TABS NAVIGATION */}
      <nav className="flex gap-8 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <button 
          onClick={() => setActiveTab('bookings')}
          className={`flex items-center gap-2 pb-2 border-b-2 whitespace-nowrap transition-all ${activeTab === 'bookings' ? 'border-lime-500 text-white' : 'border-transparent text-slate-500 hover:text-white'}`}
        >
          <ClipboardList size={18} /> Reservations & Calendar
        </button>
        <button 
          onClick={() => setActiveTab('services')}
          className={`flex items-center gap-2 pb-2 border-b-2 whitespace-nowrap transition-all ${activeTab === 'services' ? 'border-lime-500 text-white' : 'border-transparent text-slate-500 hover:text-white'}`}
        >
          <Utensils size={18} /> Services
        </button>
        <button 
          onClick={() => setActiveTab('cabanas')}
          className={`flex items-center gap-2 pb-2 border-b-2 whitespace-nowrap transition-all ${activeTab === 'cabanas' ? 'border-lime-500 text-white' : 'border-transparent text-slate-500 hover:text-white'}`}
        >
          <Home size={18} /> Cabins
        </button>
      </nav>

      {/* MAIN CONTENT AREA */}
      <div className="animate-in fade-in duration-500">
        {activeTab === 'bookings' ? (
          <AdminCalendar />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTab === 'services' ? (
              services.map((s: any) => (
                <ServiceCard 
                  key={s.id} 
                  service={s} 
                  onEdit={() => { setEditingItem(s); setIsModalOpen(true); }} 
                  onDelete={() => handleDelete(s.id)} 
                />
              ))
            ) : (
              cabanas.map((c: any) => (
                <CabanaCard 
                  key={c.id} 
                  cabana={c} 
                  onEdit={() => { setEditingItem(c); setIsModalOpen(true); }} 
                  onDelete={() => handleDelete(c.id)} 
                  onToggleStatus={() => toggleStatus(c.id, c.active)} 
                />
              ))
            )}
          </div>
        )}
      </div>

      {/* MODALS */}
      {isModalOpen && activeTab === 'services' && (
        <AdminServiceForm service={editingItem} onClose={() => setIsModalOpen(false)} onRefresh={fetchData} />
      )}
      
      {isModalOpen && activeTab === 'cabanas' && (
        <AdminCabanaForm cabana={editingItem} onClose={() => setIsModalOpen(false)} onRefresh={fetchData} />
      )}
    </div>
  );
}

// --- SUB-COMPONENTS ---

function ServiceCard({ service, onEdit, onDelete }: any) {
  return (
    <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden group hover:border-white/20 transition-all shadow-xl">
      <div className="relative h-44 bg-zinc-800">
        <img 
          src={service.images || '/placeholder.jpg'} 
          alt={service.name} 
          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" 
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <button onClick={onEdit} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-lime-400 transition-colors">
            <Edit2 size={16} />
          </button>
          <button onClick={onDelete} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-red-500 transition-colors">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1">{service.name}</h3>
        <p className="text-lime-400 font-mono text-sm mb-3">${Number(service.price).toLocaleString()} COP</p>
        <p className="text-slate-400 text-sm line-clamp-2 italic">"{service.description}"</p>
      </div>
    </div>
  );
}

function CabanaCard({ cabana, onEdit, onDelete, onToggleStatus }: any) {
  return (
    <div className={`bg-zinc-900 border rounded-2xl overflow-hidden group transition-all shadow-xl ${cabana.active ? 'border-white/5' : 'border-red-900/30 opacity-80'}`}>
      <div className="relative h-44 bg-zinc-800">
        <img 
          src={cabana.images?.[0] || '/placeholder.jpg'} 
          alt={cabana.name} 
          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" 
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <button onClick={onToggleStatus} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-yellow-400 transition-colors">
            {cabana.active ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
          <button onClick={onEdit} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-lime-400 transition-colors">
            <Edit2 size={16} />
          </button>
          <button onClick={onDelete} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-red-500 transition-colors">
            <Trash2 size={16} />
          </button>
        </div>
        {!cabana.active && (
          <div className="absolute inset-0 bg-red-900/40 flex items-center justify-center pointer-events-none">
            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter">Inactive</span>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold">{cabana.name}</h3>
          <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-slate-400 font-mono uppercase tracking-widest">
            Capacity: {cabana.capacity}
          </span>
        </div>
        <p className="text-lime-400 font-mono text-sm mb-3">${Number(cabana.pricePerNight).toLocaleString()} COP / night</p>
      </div>
    </div>
  );
}