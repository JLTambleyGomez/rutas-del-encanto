import { Metadata } from 'next';
import { ShieldCheck, Eye, Database, UserCheck, Mail, AlertTriangle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tratamiento de Datos Personales | Rutas del Encanto',
  description: 'Política de Privacidad y Tratamiento de Datos Personales de Rutas del Encanto Col Travel, en cumplimiento de la Ley 1581 de 2012.',
};

export default function TratamientoDatosPage() {
  return (
    <main className="min-h-screen ">
      {/* Header con Paleta de Marca */}
      <section className=" pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-24 " />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="bg-white/40 text-slate-100 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">Habeas Data</span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-100 tracking-tighter mt-4 uppercase">
            Privacidad y <br /> <span className="text-[#EB268F]">Protección de Datos</span>
          </h1>
        </div>
      </section>

      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="space-y-12 text-slate-700">
          
          {/* Introducción Legal */}
          <div className=" p-8 rounded-[3rem] border border-slate-100">
            <p className="leading-relaxed">
              En cumplimiento de la <strong>Ley 1581 de 2012</strong> y demás normas concordantes, <strong>Rutas del Encanto</strong> informa que los datos personales recolectados serán utilizados únicamente para fines comerciales, administrativos y de contacto con el cliente.
            </p>
          </div>

          {/* Grid de Puntos Clave */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 font-black text-[#EB268F] uppercase text-sm">
                <ShieldCheck size={20} /> Confidencialidad
              </div>
              <p className="text-sm text-slate-500">
                La información suministrada será tratada de manera confidencial y no será compartida con terceros sin autorización, salvo requerimiento legal.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 font-black text-[#EB268F] uppercase text-sm">
                <Database size={20} /> Finalidad
              </div>
              <p className="text-sm text-slate-500">
                Los datos se usarán para la correcta prestación de los servicios turísticos contratados y gestión administrativa interna.
              </p>
            </div>
          </div>

          {/* Derechos del Usuario */}
          <article className="bg-[#FF898B] p-10 rounded-[3rem] text-white">
            <h2 className="text-2xl font-black mb-6 uppercase flex items-center gap-3">
              <UserCheck /> Tus Derechos
            </h2>
            <p className="mb-6 opacity-90">Como titular de la información, tienes derecho a conocer, actualizar, rectificar o solicitar la eliminación de tus datos en cualquier momento.</p>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
              <p className="text-sm font-medium flex items-center gap-3">
                <Mail size={18} /> Para solicitudes escribe a: <br />
                <span className="font-black underline">rutasdelencantocoltravel@gmail.com</span>
              </p>
            </div>
          </article>

          {/* SECCIÓN OBLIGATORIA: COMPROMISO ÉTICO Y PREVENCIÓN */}
          <section className="pt-12 border-t border-slate-200">
            <div className="space-y-10">
              {/* ESCNNA */}
              <div className="space-y-4">
                <h3 className="text-xl font-black text-slate-100 uppercase tracking-tighter flex items-center gap-2">
                  <AlertTriangle className="text-red-500" size={24} /> Prevención ESCNNA
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Rutas del Encanto rechaza de manera categórica toda forma de explotación sexual comercial de niños, niñas y adolescentes. En cumplimiento de la <strong>Ley 679 de 2001</strong> y la <strong>Ley 1336 de 2009</strong>, la agencia se compromete a no promover ni facilitar la explotación sexual de menores y denunciar cualquier conducta sospechosa.
                </p>
              </div>

              {/* LA/FT */}
              <div className="space-y-4">
                <h3 className="text-xl font-black text-slate-100 uppercase tracking-tighter">Prevención LA/FT</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Adoptamos medidas para prevenir el uso de nuestros servicios en actividades relacionadas con el lavado de activos o financiación del terrorismo. Verificamos identidades y reportamos operaciones sospechosas ante las autoridades competentes.
                </p>
              </div>
            </div>
          </section>

          {/* Compromiso Ético Final */}
          <div className="text-center py-10">
            <p className="text-[#EB268F] font-black italic text-lg">
              “En Rutas del Encanto creemos en un turismo que protege, respeta y transforma.”
            </p>
            <div className="mt-8 inline-block bg-red-600 text-white px-6 py-2 rounded-lg font-bold text-xs uppercase tracking-widest">
              Rechazamos la explotación sexual de menores y el uso indebido del turismo para actividades ilícitas
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}