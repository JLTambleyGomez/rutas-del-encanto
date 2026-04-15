import { Metadata } from 'next';
import { CalendarX, RefreshCw, AlertTriangle, ShieldAlert, Phone } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de Cancelación y Cambios | Rutas del Encanto',
  description: 'Conoce las condiciones para cancelaciones, cambios y reembolsos en tus servicios turísticos con Rutas del Encanto Col Travel.',
};

export default function CancelacionPage() {
  return (
    <main className="min-h-screen">
      <section className=" pt-32 pb-16 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-black  text-white uppercase tracking-tighter italic">
          Políticas de <span className="text-[#F0C65A]">Reserva y Cancelación</span>
        </h1>
      </section>

      <section className="py-16 px-6 max-w-5xl mx-auto space-y-8">
        {/* Bloque: Cancelaciones por el cliente */}
        <article className=" p-8 md:p-12 rounded-[3rem] shadow-sm border border-slate-100">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-[#FF898B]/10 p-3 rounded-2xl text-[#EB268F]">
              <CalendarX size={28} />
            </div>
            <h2 className="text-2xl font-black text-slate-100 uppercase">Cancelaciones por el Cliente</h2>
          </div>
          <div className="space-y-4 text-slate-600">
            <p>Las cancelaciones y modificaciones estarán sujetas a las condiciones específicas de cada proveedor (hoteles, transporte, guías locales).</p>
            <p className="font-bold text-slate-800">En caso de cancelación voluntaria:</p>
            <ul className="list-disc pl-5 space-y-2 text-slate-200">
              <li>Podrán aplicarse penalidades según el tiempo de antelación.</li>
              <li>Las condiciones dependen del servicio específico contratado.</li>
              <li>Se informará por escrito el porcentaje de penalidad según el caso.</li>
            </ul>
          </div>
        </article>

        {/* Bloque: Fuerza Mayor */}
        <article className="bg-amber-50 p-8 md:p-12 rounded-[3rem] border border-amber-100">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-[#F0C65A] p-3 rounded-2xl text-amber-900">
              <ShieldAlert size={28} />
            </div>
            <h2 className="text-2xl font-black text-amber-900 uppercase">Fuerza Mayor o Situaciones Externas</h2>
          </div>
          <span className="text-amber-800 leading-relaxed">
            En caso de situaciones ajenas a la agencia (clima, orden público, disposiciones gubernamentales), **Rutas del Encanto buscará alternativas de reprogramación o cambios**, sin embargo, no se garantiza el reembolso total debido a los compromisos previos con proveedores locales.
          </span>
        </article>

        {/* Bloque: Pagos */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900 p-10 rounded-[3rem] text-white">
            <h3 className="text-[#F0C65A] font-black uppercase mb-4 flex items-center gap-2">
              <RefreshCw size={20} /> Política de Pagos
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Para confirmar cualquier servicio se requiere un pago anticipado. El pago total deberá realizarse antes de la fecha de viaje. En caso de no pago en los tiempos establecidos, la reserva podrá ser cancelada automáticamente.
            </p>
          </div>
          <div className=" p-10 rounded-[3rem] border border-slate-200 flex flex-col justify-center items-center text-center">
            <p className="font-black text-slate-900 mb-4 uppercase">¿Necesitas gestionar un cambio?</p>
            <Link href="https://wa.me/573015862245" className="bg-[#EB268F] text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2">
              <Phone size={18} /> Contactar Soporte
            </Link>
          </div>
        </div>

        {/* Footer Legal Obligatorio */}
        <p className="text-center underline text-red-600 font-black text-m uppercase pt-10">
          “Rechazamos la explotación sexual de menores y el uso indebido del turismo para actividades ilícitas”
        </p>
      </section>
    </main>
  );
}