import { Metadata } from 'next';
import { Mail, Phone, Clock } from 'lucide-react';
import PqrsForm from '@/app/components/PqrsForm';
import { siteUrl, telephone, telephone2 } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'PQRS | Rutas del Encanto',
  description: 'Radica tus Peticiones, Quejas, Reclamos y Sugerencias con Rutas del Encanto (RNT 272928) y Colombia Voyages (RNT 204336).',
};

export default function PqrsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": siteUrl },
          { "@type": "ListItem", "position": 2, "name": "PQRS", "item": `${siteUrl}/pqrs` }
        ]
      },
      {
        "@type": "WebPage",
        "name": "PQRS | Rutas del Encanto",
        "description": "Radica tus Peticiones, Quejas, Reclamos y Sugerencias con Rutas del Encanto (RNT 272928) y Colombia Voyages (RNT 204336).",
        "url": `${siteUrl}/pqrs`,
        "inLanguage": "es",
        "isPartOf": { "@id": `${siteUrl}/#website` }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-[#9E4648] pt-32 pb-24 px-6 text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#F0C65A] rounded-full blur-3xl opacity-20 -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#EB268F] rounded-full blur-3xl opacity-10 -ml-48 -mb-48" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-yellow-100 text-xs font-black uppercase tracking-[0.4em]">Estamos para escucharte</span>
          <h1 className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight mt-4">
            PQRS
          </h1>
          <p className="text-white/85 mt-6 font-medium max-w-2xl mx-auto">
            Peticiones, Quejas, Reclamos y Sugerencias. Cuéntanos tu caso y nuestro equipo te responderá dentro de los plazos establecidos por la legislación colombiana.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 max-w-5xl mx-auto grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3 bg-white rounded-[3rem] shadow-xl border border-slate-100 p-8 md:p-12">
          <h2 className="text-2xl font-black text-[#EB268F] uppercase tracking-tight mb-8">Radica tu solicitud</h2>
          <PqrsForm />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#9E4648]/10 rounded-[2.5rem] p-8 space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">Canales directos</h3>

            <a href="mailto:rutasdelencantocoltravel@gmail.com" className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#EB268F] shrink-0">
                <Mail size={18} aria-hidden="true" />
              </div>
              <span className="text-sm font-bold text-slate-700 group-hover:text-[#EB268F] transition-colors break-all">
                rutasdelencantocoltravel@gmail.com
              </span>
            </a>

            <a href={`tel:${telephone}`} className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#EB268F] shrink-0">
                <Phone size={18} aria-hidden="true" />
              </div>
              <span className="text-sm font-bold text-slate-700 group-hover:text-[#EB268F] transition-colors">
                {telephone}
              </span>
            </a>

            <a href={`tel:${telephone2}`} className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#EB268F] shrink-0">
                <Phone size={18} aria-hidden="true" />
              </div>
              <span className="text-sm font-bold text-slate-700 group-hover:text-[#EB268F] transition-colors">
                {telephone2}
              </span>
            </a>

            <div className="pt-4 border-t border-[#9E4648]/20 flex items-start gap-3">
              <Clock size={18} className="text-[#EB268F] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs font-bold text-slate-600 leading-relaxed">
                Las consultas y reclamos serán atendidos dentro de los plazos establecidos por la legislación colombiana.
              </p>
            </div>
          </div>

          <div className="bg-[#F0C65A]/15 rounded-[2.5rem] p-8">
            <p className="text-xs font-black uppercase tracking-widest text-slate-800 mb-2">Rutas del Encanto</p>
            <p className="text-sm text-slate-600 mb-4">RNT 272928</p>
            <p className="text-xs font-black uppercase tracking-widest text-slate-800 mb-2">Colombia Voyages</p>
            <p className="text-sm text-slate-600">RNT 204336</p>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
