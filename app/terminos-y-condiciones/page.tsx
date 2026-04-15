import { Metadata } from 'next';
import { Scale, Users, Briefcase, FileCheck, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Términos y Condiciones | Rutas del Encanto',
  description: 'Consulta los términos y condiciones de servicio de Rutas del Encanto Col Travel. Información sobre intermediación y responsabilidad.',
};

export default function TerminosPage() {
  return (
    <main className="min-h-screen">
      <section className=" pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-7xl font-black text-white uppercase italic">
            Términos de <br /><span className="text-[#EB268F]">Servicio</span>
          </h1>
          <p className="text-slate-400 mt-6 font-medium">Vigente para todos los servicios turísticos de Rutas del Encanto Col Travel.</p>
        </div>
      </section>

      <section className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        
        {/* 1. Intermediación */}
        <div className="flex gap-6 flex-col md:flex-row">
          <div className="text-[#EB268F] shrink-0"><Briefcase size={40} /></div>
          <div>
            <h2 className="text-2xl font-black text-slate-100 mb-4 uppercase">Responsabilidad e Intermediación</h2>
            <p className="text-slate-600 leading-relaxed">
              Rutas del Encanto actúa como <strong>intermediario</strong> entre los viajeros y los prestadores de servicios turísticos (hoteles, aerolíneas, operadores, transporte, entre otros). 
              Garantizamos la correcta gestión de los servicios, sin embargo, la ejecución final depende directamente de los proveedores.
            </p>
          </div>
        </div>

        {/* 2. El Cliente */}
        <div className="flex gap-6 flex-col md:flex-row">
          <div className="text-[#F0C65A] shrink-0"><Users size={40} /></div>
          <div>
            <h2 className="text-2xl font-black text-slate-100 mb-4 uppercase">Responsabilidad del Cliente</h2>
            <p className="text-slate-600 leading-relaxed">
              El cliente es responsable de cumplir con los requisitos de viaje como:
            </p>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-bold text-slate-200">
              <li className="flex items-center gap-2"><FileCheck size={16} className="text-[#EB268F]" /> Documentación al día</li>
              <li className="flex items-center gap-2"><FileCheck size={16} className="text-[#EB268F]" /> Puntualidad en horarios</li>
              <li className="flex items-center gap-2"><FileCheck size={16} className="text-[#EB268F]" /> Condiciones de salud</li>
              <li className="flex items-center gap-2"><FileCheck size={16} className="text-[#EB268F]" /> Normas del destino</li>
            </ul>
          </div>
        </div>

        {/* 3. Tarifas */}
        <article className=" p-8 md:p-12 rounded-[3rem] border border-slate-100">
          <h2 className="text-2xl font-black text-slate-100 mb-4 uppercase">Tarifas y Disponibilidad</h2>
          <p className="text-slate-600">
            Las tarifas están sujetas a disponibilidad y pueden variar sin previo aviso hasta el momento de la confirmación. El uso de nuestros servicios implica la aceptación total de estas políticas.
          </p>
        </article>

        {/* 4. Disposiciones Generales */}
        <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100 flex gap-4 items-start">
          <AlertCircle className="text-red-600 shrink-0" size={24} />
          <div>
            <span className="text-red-900 text-sm font-medium">
              Rutas del Encanto se reserva el derecho de modificar estas condiciones en cualquier momento para cumplir con nuevas normativas o mejorar el servicio, informando oportunamente a los usuarios a través de este sitio web.
            </span>
          </div>
        </div>

        <div className="text-center pt-10 border-t border-slate-100">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
            RNT 272928 - 204336 • NIT 1152184418-7 - 1030526028-4
          </p>
        </div>
      </section>
    </main>
  );
}