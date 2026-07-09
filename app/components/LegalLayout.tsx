import { ReactNode } from 'react';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalLayoutProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  sections: LegalSection[];
}

export const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-5 space-y-2 marker:text-[#EB268F]">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const LegalLayout = ({ eyebrow, title, subtitle, sections }: LegalLayoutProps) => {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-[#FF898B] pt-32 pb-24 px-6 text-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#F0C65A] rounded-full blur-3xl opacity-20 -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#EB268F] rounded-full blur-3xl opacity-10 -ml-48 -mb-48" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-yellow-100 text-xs font-black uppercase tracking-[0.4em]">{eyebrow}</span>
          <h1 className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight mt-4">
            {title}
          </h1>
          {subtitle && <p className="text-white/85 mt-6 font-medium max-w-2xl mx-auto">{subtitle}</p>}
        </div>
      </section>

      <nav className="max-w-5xl mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white shadow-xl rounded-3xl border border-slate-100 p-6 flex flex-wrap gap-3 justify-center">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-xs font-bold uppercase tracking-wide text-slate-600 hover:text-white bg-[#FF898B]/10 hover:bg-[#EB268F] px-4 py-2 rounded-full transition-colors"
            >
              {s.title}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-20 px-6 max-w-4xl mx-auto space-y-16">
        {sections.map((s) => (
          <article key={s.id} id={s.id} className="scroll-mt-28">
            <h2 className="text-2xl md:text-3xl font-black text-[#EB268F] uppercase tracking-tight mb-6">
              {s.title}
            </h2>
            <div className="text-slate-600 leading-relaxed space-y-4">{s.body}</div>
          </article>
        ))}

        <div className="text-center pt-10 border-t border-slate-100">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
            Rutas del Encanto (RNT 272928) — Colombia Voyages (RNT 204336)
          </p>
        </div>
      </section>
    </main>
  );
};

export default LegalLayout;
