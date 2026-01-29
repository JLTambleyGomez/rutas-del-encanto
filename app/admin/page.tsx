'use client';
import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, LayoutDashboard, Utensils, Home, EyeOff, Eye } from 'lucide-react';
import AdminServiceForm from '@/app/components/AdminServiceForm';
import AdminCabanaForm from '@/app/components/AdminCabanaForm';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'services' | 'cabanas'>('services');
  const [services, setServices] = useState([]);
  const [cabanas, setCabanas] = useState([]);
  
  // Estados para Modales
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  const fetchData = async () => {
    if (activeTab === 'services') {
      const res = await fetch('/api/services');
      const data = await res.json();
      setServices(data);
    } else {
      const res = await fetch('/api/cabins');
      const data = await res.json();
      setCabanas(data);
    }
  };

  useEffect(() => { fetchData(); }, [activeTab]);

  const handleDelete = async (id: number) => {
    const itemName = activeTab === 'services' ? 'service' : 'cabin';
    if (confirm(`Are you sure? This will delete the ${itemName} and its images.`)) {
      await fetch(`/api/${activeTab}/${id}`, { method: 'DELETE' });
      fetchData();
    }
  };

  const toggleStatus = async (id: number, currentStatus: boolean) => {
    // Ejemplo rápido para inactivar cabañas sin abrir el modal
    await fetch(`/api/cabanas/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ active: !currentStatus }),
      headers: { 'Content-Type': 'application/json' }
    });
    fetchData();
  };

  return (
    <div className="min-h-screen mt-20 bg-black text-white p-6 md:p-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-white/10 pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <LayoutDashboard className="text-lime-400" /> IKU Administration
          </h1>
          <p className="text-slate-400 mt-2">Manage your Amazonian experiences and lodges.</p>
        </div>
        <button 
          onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
          className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-lime-400 transition-colors flex items-center gap-2 shadow-lg shadow-lime-500/10"
        >
          <Plus size={18} /> Add {activeTab === 'services' ? 'Service' : 'Cabin'}
        </button>
      </header>

      {/* Tabs Navigation */}
      <nav className="flex gap-8 mb-8">
        <button 
          onClick={() => setActiveTab('services')}
          className={`flex items-center gap-2 pb-2 border-b-2 transition-all ${activeTab === 'services' ? 'border-lime-500 text-white' : 'border-transparent text-slate-500 hover:text-white'}`}
        >
          <Utensils size={18} /> Services
        </button>
        <button 
          onClick={() => setActiveTab('cabanas')}
          className={`flex items-center gap-2 pb-2 border-b-2 transition-all ${activeTab === 'cabanas' ? 'border-lime-500 text-white' : 'border-transparent text-slate-500 hover:text-white'}`}
        >
          <Home size={18} /> Cabins
        </button>
      </nav>

      {/* RENDERIZADO DE LISTAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeTab === 'services' ? (
          // Vista de Servicios
          services.map((s: any) => (
            <ServiceCard key={s.id} service={s} onEdit={() => { setEditingItem(s); setIsModalOpen(true); }} onDelete={() => handleDelete(s.id)} />
          ))
        ) : (
          // Vista de Cabañas
          cabanas.map((c: any) => (
            <CabanaCard key={c.id} cabana={c} onEdit={() => { setEditingItem(c); setIsModalOpen(true); }} onDelete={() => handleDelete(c.id)} onToggleStatus={() => toggleStatus(c.id, c.active)} />
          ))
        )}
      </div>

      {/* MODALES DINÁMICOS */}
      {isModalOpen && activeTab === 'services' && (
        <AdminServiceForm service={editingItem} onClose={() => setIsModalOpen(false)} onRefresh={fetchData} />
      )}
      
      {isModalOpen && activeTab === 'cabanas' && (
        <AdminCabanaForm cabana={editingItem} onClose={() => setIsModalOpen(false)} onRefresh={fetchData} />
      )}
    </div>
  );
}

// Sub-componente para tarjetas de Servicio
function ServiceCard({ service, onEdit, onDelete }: any) {
  return (
    <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden group hover:border-white/20 transition-all">
      <div className="relative h-44 bg-zinc-800">
        <img src={service.images || '/placeholder.jpg'} alt={service.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-4 right-4 flex gap-2">
          <button onClick={onEdit} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-lime-400 transition-colors"><Edit2 size={16} /></button>
          <button onClick={onDelete} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1">{service.name}</h3>
        <p className="text-lime-400 font-mono text-sm mb-3">${service.price} COP</p>
        <p className="text-slate-400 text-sm line-clamp-2 italic">"{service.description}"</p>
      </div>
    </div>
  );
}

// Sub-componente para tarjetas de Cabaña
function CabanaCard({ cabana, onEdit, onDelete, onToggleStatus }: any) {
  return (
    <div className={`bg-zinc-900 border rounded-2xl overflow-hidden group transition-all ${cabana.active ? 'border-white/5' : 'border-red-900/30 opacity-80'}`}>
      <div className="relative h-44 bg-zinc-800">
        <img src={cabana.images?.[0] || '/placeholder.jpg'} alt={cabana.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-4 right-4 flex gap-2">
          <button onClick={onToggleStatus} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-yellow-400 transition-colors">
            {cabana.active ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
          <button onClick={onEdit} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-lime-400 transition-colors"><Edit2 size={16} /></button>
          <button onClick={onDelete} className="p-2 bg-black/60 backdrop-blur-md rounded-lg hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
        </div>
        {!cabana.active && <div className="absolute inset-0 bg-red-900/20 flex items-center justify-center pointer-events-none text-red-500 font-bold uppercase text-xs">Inactive</div>}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold">{cabana.name}</h3>
          <span className="text-xs bg-white/5 px-2 py-1 rounded text-slate-400">Cap: {cabana.capacity}</span>
        </div>
        <p className="text-lime-400 font-mono text-sm mb-3">${cabana.pricePerNight} COP / night</p>
      </div>
    </div>
  );
}