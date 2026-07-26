import { MessageCircle, PenTool, CreditCard, FileText, Plane, Heart } from 'lucide-react';

const steps = [
  { t: 'Cuéntanos tu idea.', i: <MessageCircle size={22} aria-hidden="true" /> },
  { t: 'Diseñamos el viaje.', i: <PenTool size={22} aria-hidden="true" /> },
  { t: 'Confirmas y realizas el pago.', i: <CreditCard size={22} aria-hidden="true" /> },
  { t: 'Recibes documentación.', i: <FileText size={22} aria-hidden="true" /> },
  { t: 'Viajas.', i: <Plane size={22} aria-hidden="true" /> },
  { t: 'Regresas con recuerdos inolvidables.', i: <Heart size={22} aria-hidden="true" /> },
];

const variants = [
  { cardBg: 'bg-[#9E4648]/5', border: 'border-[#FF898B]/20', iconBg: 'bg-white', iconColor: 'text-[#EB268F]', hoverBg: 'group-hover:bg-[#EB268F]' },
  { cardBg: 'bg-[#F0C65A]/10', border: 'border-[#F0C65A]/30', iconBg: 'bg-white', iconColor: 'text-[#c99a2e]', hoverBg: 'group-hover:bg-[#F0C65A]' },
];

const HowItWorks = () => {
  return (
    <section className="relative overflow-hidden bg-[#f0c65b] py-20 lg:py-32">
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h2 className="text-slate-800 text-sm font-black uppercase tracking-[0.3em] mb-4">
          Así es viajar con nosotros
        </h2>
        <h3 className="text-slate-800 text-4xl md:text-6xl font-black leading-tight mb-16">
          Tu ruta hacia el <span className="text-slate-900">encanto</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
          {steps.map((step, index) => {
            const v = variants[index % variants.length];
            return (
              <div
                key={step.t}
                className={`group relative flex bg-[#ff8a8c] flex-col items-center gap-3 ${v.cardBg} border ${v.border} rounded-2xl p-5 shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <span className="absolute -top-3 -left-3 w-7 h-7 flex items-center justify-center rounded-full bg-[#EB268F] text-white text-xs font-black shadow-md">
                  {index + 1}
                </span>
                <div className={`p-3 ${v.iconBg} rounded-full ${v.iconColor} group-hover:text-white transition-colors duration-300 ${v.hoverBg}`}>
                  {step.i}
                </div>
                <p className="font-bold text-xs leading-snug text-slate-800">{step.t}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
