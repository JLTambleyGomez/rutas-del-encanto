import { Metadata } from 'next';
import { 
  ShieldCheck, Lock, Eye, Scale, Users2, 
  HandMetal, AlertCircle, Heart
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Política de Privacidad y Compromiso Ético | Rutas del Encanto',
  description: 'Conoce nuestro compromiso con la protección de datos (Ley 1581) y nuestras políticas de prevención ESCNNA y LA/FT en Rutas del Encanto Col Travel.',
};

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen ">
      {/* Header Impactante */}
      <section className=" pt-32 pb-20 px-6 relative overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64  rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
            Privacidad & <br /> <span className="text-[#F0C65A]">Compromiso Ético</span>
          </h1>
          <p className="text-white/80 mt-6 font-bold uppercase tracking-widest text-sm">
            Rutas del Encanto Col Travel • RNT 272928
          </p>
        </div>
      </section>

      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 gap-12">
          
          {/* 1. TRATAMIENTO DE DATOS (LEY 1581) */}
          <article className=" p-8 md:p-12 rounded-[3rem] shadow-xl border border-slate-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-[#F0C65A] p-4 rounded-2xl text-slate-900 shadow-lg">
                <Lock size={32} />
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-200 uppercase">Tratamiento de Datos</h2>
            </div>
            <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
              <p>
                En cumplimiento de la <strong>Ley 1581 de 2012</strong> y demás normas concordantes, Rutas del Encanto informa que los datos personales recolectados serán utilizados únicamente para fines comerciales, administrativos y de contacto con el cliente.
              </p>
              <p>
                La información suministrada por los usuarios será tratada de manera <strong>confidencial</strong> y no será compartida con terceros sin autorización, salvo requerimiento legal o para la correcta prestación de los servicios turísticos contratados.
              </p>
              <div className="bg-[#EB268F]/5 p-6 rounded-2xl border-l-4 border-[#EB268F] mt-6">
                <p className="text-sm font-bold text-slate-800">
                  El titular de la información podrá en cualquier momento conocer, actualizar, rectificar o solicitar la eliminación de sus datos mediante solicitud al correo electrónico oficial de la agencia.
                </p>
              </div>
            </div>
          </article>

          {/* 2. PREVENCIÓN ESCNNA (LEY 679) */}
          <article className="bg-slate-900 p-8 md:p-12 rounded-[3rem] text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-red-600 p-4 rounded-2xl text-white shadow-lg shadow-red-600/20">
                  <Scale size={32} />
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-[#F0C65A] uppercase tracking-tight">Prevención ESCNNA</h2>
              </div>
              <div className="space-y-6 opacity-90">
                <p className="text-lg font-bold italic">
                  Rutas del Encanto rechaza de manera categórica toda forma de explotación sexual comercial de niños, niñas y adolescentes.
                </p>
                <p>En cumplimiento de la Ley 679 de 2001 y la Ley 1336 de 2009, nos comprometemos a:</p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                  <li className="flex gap-3"><ShieldCheck className="text-[#F0C65A] shrink-0" /> No promover ni facilitar la explotación sexual de menores.</li>
                  <li className="flex gap-3"><ShieldCheck className="text-[#F0C65A] shrink-0" /> Informar y sensibilizar a clientes, proveedores y aliados.</li>
                  <li className="flex gap-3"><ShieldCheck className="text-[#F0C65A] shrink-0" /> Denunciar cualquier conducta sospechosa ante las autoridades.</li>
                  <li className="flex gap-3"><ShieldCheck className="text-[#F0C65A] shrink-0" /> Incluir cláusulas de prevención en acuerdos comerciales.</li>
                </ul>
              </div>
            </div>
          </article>

          {/* 3. PREVENCIÓN LAVADO DE ACTIVOS (LA/FT) */}
          <article className=" p-8 md:p-12 rounded-[3rem] shadow-xl border border-slate-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-[#EB268F] p-4 rounded-2xl text-white shadow-lg">
                <Eye size={32} />
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-100 uppercase">Prevención LA/FT</h2>
            </div>
            <div className="space-y-4 text-slate-600">
              <p>Rutas del Encanto adopta medidas para prevenir el uso de sus servicios en actividades relacionadas con el lavado de activos o la financiación del terrorismo.</p>
              <div className="grid md:grid-cols-2 gap-4 pt-4">
                {[
                  "Verificación de identidad de clientes",
                  "Reporte de operaciones sospechosas",
                  "Transparencia en transacciones",
                  "Evitar relaciones con actividades ilícitas"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-black uppercase tracking-tighter text-slate-100">
                    <div className="w-2 h-2 bg-[#F0C65A] rounded-full" /> {item}
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* 4. COMPROMISO ÉTICO FINAL */}
          <article className="bg-[#FF898B] p-12 rounded-[4rem] text-center text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <Heart size={48} className="mx-auto text-[#F0C65A]" />
              <h2 className="text-3xl font-black uppercase tracking-tighter">Compromiso Ético</h2>
              <p className="text-lg font-medium leading-relaxed">
                Promovemos un turismo responsable, ético y seguro, respetando los derechos humanos, la legalidad y el bienestar de las comunidades.
              </p>
              <p className="text-xl font-black italic">
                “En Rutas del Encanto creemos en un turismo que protege, respeta y transforma.”
              </p>
            </div>
          </article>

          {/* Mensaje de Cierre Obligatorio */}
          <div className="text-center pt-8">
            <div className="inline-block bg-white border-2 border-red-600 text-red-600 px-8 py-4 rounded-2xl font-black uppercase tracking-tighter text-sm md:text-base animate-pulse">
              “Rechazamos la explotación sexual de menores y el uso indebido del turismo para actividades ilícitas”
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}