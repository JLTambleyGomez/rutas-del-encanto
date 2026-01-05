import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';
import Image from 'next/image';
import Link from 'next/link';
export const metadata: Metadata = {
  title: "Sobre Nosotros | Go Mad Productions Amazonas",
  description: "Conozca al equipo políglota detrás de Go Mad Productions. Expertos en producción audiovisual en la triple frontera con más de 10 años de experiencia local.",
  keywords: ["Equipo Go Mad Productions", "Productores Amazonas", "Fixer multilingüe Colombia", "Producción transfronteriza", "Historia Go Mad Leticia"],
  alternates: makeAlternates("sobre-nosotros", "es"),
};

export default function SobreNosotrosPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "Go Mad Productions",
      "description": "Especialistas en soporte técnico y logístico para producciones audiovisuales en la cuenca del Amazonas.",
      "knowsAbout": [
        "Amazon Rainforest Logistics",
        "Multilingual Fixer Services",
        "Cross-border Production Management",
        "Indigenous Community Relations"
      ],
      "areaServed": ["Colombia", "Brazil", "Peru"]
    }
  };
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿En qué países opera Go Mad Productions?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Operamos de forma integral en la triple frontera amazónica, cubriendo territorios en Colombia (Leticia), Brasil (Tabatinga) y Perú (Santa Rosa), gestionando la logística transfronteriza sin interrupciones."
      }
    },
    {
      "@type": "Question",
      "name": "¿Por qué cuentan con un equipo multilingüe?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Para eliminar barreras en producciones internacionales. Hablamos Español, Inglés, Alemán, Portugués y Serbio, facilitando la comunicación entre directores extranjeros, autoridades locales y comunidades indígenas."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuál es la experiencia de Go Mad en el territorio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Contamos con más de 10 años de experiencia viviendo y trabajando en el Amazonas, lo que nos permite ofrecer un conocimiento profundo de los ciclos del río, el clima y las dinámicas sociales de la región."
      }
    }
  ]
};
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].es}`},
      { "@type": "ListItem", position: 2, name: "Sobre Nosotros", item: `${siteUrl}${hreflangRoutes["sobre-nosotros"].es}`}
    ]
  };

  return (
    <article className="max-w-5xl mx-auto px-6 py-16 text-slate-800 leading-relaxed">
         <div className="fixed inset-0 -z-10 h-screen w-full overflow-hidden">
     <Image
       src="/about-us.jpg"
       alt="Fondo Amazonas Go Mad"
       fill
       priority // Recomendado para la imagen principal de fondo
       className="object-contain opacity-20 select-none pointer-events-none"
       quality={85}
     />
   </div>

      <header className="mb-16">
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm italic">Nuestra Historia</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Pasión por el Cine,<br /> Respeto por la <span className="text-green-700">Selva</span>.
        </h1>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="text-lg space-y-6 text-slate-500">
          <p>
            Ubicados en el **corazón del Amazonas**, en Go Mad Productions nos especializamos en ser el puente entre las grandes ideas audiovisuales y la compleja realidad del terreno selvático.
          </p>
          <p>
            Apoyamos producciones nacionales e internacionales ofreciendo soluciones que van más allá de la logística: ofrecemos **conocimiento profundo del territorio**. Nuestra base en Leticia nos permite movernos con agilidad en la **triple frontera** (Colombia, Brasil y Perú).
          </p>
        </div>
        <div className="bg-slate-900 p-8 rounded-3xl text-white flex flex-col justify-center shadow-xl">
          <h2 className="text-2xl font-bold mb-4 text-green-400">Nuestra Ventaja Competitiva</h2>
          <p className="text-slate-300 italic mb-6">"Facilitamos una producción fluida, segura y conectada con el entorno amazónico."</p>
          <div className="space-y-4 font-mono text-sm">
            <p className="flex justify-between border-b border-slate-700 pb-2">
              <span>Experiencia Local</span> <span>+10 Años</span>
            </p>
            <p className="flex justify-between border-b border-slate-700 pb-2">
              <span>Idiomas</span> <span>5 (ES, EN, DE, PT, SRB)</span>
            </p>
            <p className="flex justify-between border-b border-slate-700 pb-2">
              <span>Cobertura</span> <span>Amazonía Colombiana y Triple Frontera</span>
            </p>
          </div>
        </div>
      </section>

      {/* SECCIÓN VALORES / MANIFIESTO */}
      <section className="mb-20 bg-green-50 p-10 rounded-3xl border border-green-100">
        <h2 className="text-3xl font-bold mb-10 text-center">¿Por qué Gomad Productions?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-green-800 mb-2">Multilingüismo Real</h3>
            <p className="text-sm text-slate-600">Comunicación sin barreras en <strong>Español, Inglés, Alemán, Portugués y Serbio</strong>. Eliminamos cualquier fricción cultural en el set.</p>
          </div>
          <div>
            <h3 className="font-bold text-green-800 mb-2">Conexión Local</h3>
            <p className="text-sm text-slate-600">Relaciones sólidas con comunidades indígenas y autoridades locales, garantizando accesos exclusivos y respeto ético.</p>
          </div>
          <div>
            <h3 className="font-bold text-green-800 mb-2">Gestión de Riesgos</h3>
            <p className="text-sm text-slate-600">Experiencia de campo, y protocolos de evacuación. Su equipo está en las mejores manos.</p>
          </div>
        </div>
      </section>

      {/* LLAMADO A LA ACCIÓN FINAL */}
      <footer className="text-center py-10">
        <h2 className="text-3xl text-slate-400 font-bold mb-6 italic">¿Listo para rodar en el Amazonas?</h2>
        <p className="text-slate-500 mb-8 max-w-2xl mx-auto">
          Sea un documental de naturaleza, una serie de ficción o una campaña publicitaria, estamos listos para ser sus ojos y manos en la selva.
        </p>
  

<li>
  <Link 
    href="#footer" 
    className="font-semibold bg-green-900 text-slate-300 hover:text-white hover:bg-green-500 hover:shadow-lg rounded-lg px-4 py-2 transition-all ease-in-out duration-300 transform hover:scale-105">
    Hablemos de su Proyecto
  </Link>
</li>

      </footer>

  <section className="border-t pt-12">
        <h2 className="text-3xl text-slate-400 font-bold mb-8 text-center">Preguntas Frecuentes</h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          {faqSchema.mainEntity.map((faq, index) => (
            <div key={index} className="border-b pb-6">
              <h3 className="text-lg font-bold text-green-800 mb-2">{faq.name}</h3>
              <p className="text-slate-500">{faq.acceptedAnswer.text}</p>
            </div>
          ))}
        </div>
      </section>


      {/* ESQUEMAS */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </article>
  );
}