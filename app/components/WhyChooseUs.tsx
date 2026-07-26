import { CheckCircle2 } from 'lucide-react';

const reasons = [
  'Atención personalizada',
  'Aliados certificados',
  'Acompañamiento antes y durante el viaje',
  'Planes flexibles',
  'Pagos seguros',
  'Experiencias auténticas',
];

const variants = [
  { iconBg: 'bg-[#9E4648]/10', iconColor: 'text-[#EB268F]', hoverBg: 'group-hover:bg-[#EB268F]' },
  { iconBg: 'bg-[#F0C65A]/20', iconColor: 'text-[#c99a2e]', hoverBg: 'group-hover:bg-[#F0C65A]' },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-32">
      <div className="relative z-10 container mx-auto px-6 text-center">
        <h2 className="text-[#C41C66] text-sm font-black uppercase tracking-[0.3em] mb-4">
          Nuestra promesa
        </h2>
        <h3 className="text-slate-900 text-4xl md:text-6xl font-black leading-tight mb-16">
          ¿Por qué <span className="text-[#C41C66]">elegirnos?</span>
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-12">
          {reasons.map((reason, index) => {
            const v = variants[index % variants.length];
            return (
              <div
                key={reason}
                className="group flex flex-col items-center gap-4"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className={`p-6 ${v.iconBg} rounded-full shadow-lg group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300 ${v.hoverBg}`}>
                  <CheckCircle2 className={`${v.iconColor} group-hover:text-white transition-colors duration-300`} size={36} aria-hidden="true" />
                </div>
                <h4 className="font-black text-slate-800 uppercase text-sm tracking-widest">
                  {reason}
                </h4>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
