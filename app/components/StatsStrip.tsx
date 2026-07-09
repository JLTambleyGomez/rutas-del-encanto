const stats = [
  { icon: '🌎', label: '+35 destinos' },
  { icon: '✈️', label: '+3.500 viajeros felices' },
  { icon: '🏨', label: '+450 hoteles aliados' },
  { icon: '⭐', label: '98% de satisfacción' },
  { icon: '🤝', label: 'Atención personalizada' },
];

const StatsStrip = () => {
  return (
    <section className="relative overflow-hidden  py-8">
      <div className="absolute top-0 right-0 w-40 h-40 bg-[#F0C65A] rounded-full blur-3xl opacity-20 -mr-16 -mt-16" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#F0C65A] rounded-full blur-3xl opacity-20 -ml-16 -mb-16" />

      <div className="relative z-10 container mx-auto px-6">
        <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-center">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex items-center gap-3 text-white"
              data-aos="fade-up"
            >
              <span className="text-2xl leading-none">{stat.icon}</span>
              <span className="text-sm md:text-base font-semibold uppercase tracking-widest text-white">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default StatsStrip;
