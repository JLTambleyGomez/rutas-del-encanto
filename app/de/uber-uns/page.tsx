import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates,hreflangRoutes } from '@/lib/hreflangRoutes';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Über uns | Go Mad Productions Amazonas",
  description: "Lernen Sie das mehrsprachige Team von Go Mad Productions kennen. Experten für audiovisuelle Produktion im Dreiländereck des Amazonas mit über 10 Jahren Erfahrung.",
  keywords: ["Go Mad Productions Team", "Amazonas Produzenten", "Fixer Kolumbien", "Grenzüberschreitende Produktion", "Filmproduktion Amazonas"],
  alternates: makeAlternates("sobre-nosotros", "de"),
};

export default function UberUnsPageDE() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "Go Mad Productions",
      "description": "Spezialisten für technische und logistische Unterstützung von audiovisuellen Produktionen im Amazonasbecken.",
      "knowsAbout": [
        "Amazonas-Regenwald Logistik",
        "Mehrsprachige Fixer-Dienste",
        "Grenzüberschreitendes Produktionsmanagement",
        "Beziehungen zu indigenen Gemeinschaften"
      ],
      "areaServed": ["Kolumbien", "Brasilien", "Peru"]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "In welchen Ländern ist Go Mad Productions tätig?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wir arbeiten umfassend im gesamten Dreiländereck des Amazonas und decken Gebiete in Kolumbien (Leticia), Brasilien (Tabatinga) und Peru (Santa Rosa) ab."
        }
      },
      {
        "@type": "Question",
        "name": "Warum haben Sie ein mehrsprachiges Team?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Um Barrieren bei internationalen Produktionen abzubauen. Wir sprechen Spanisch, Englisch, Deutsch, Portugiesisch und Serbisch."
        }
      },
      {
        "@type": "Question",
        "name": "Welche Erfahrung hat Go Mad vor Ort?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Wir verfügen über mehr als 10 Jahre Erfahrung im Amazonasgebiet, was uns ein tiefes Verständnis der Flusszyklen und der regionalen Dynamik ermöglicht."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
     "itemListElement": [
          { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].de}`},
          { "@type": "ListItem", position: 2, name: "Über uns", item: `${siteUrl}${hreflangRoutes["sobre-nosotros"].de}`}
        ]
  };

  return (
    <article className="max-w-5xl mx-auto px-6 py-16 text-slate-800 leading-relaxed">
      {/* FIXED BACKGROUND */}
      <div className="fixed inset-0 -z-10 h-screen w-full overflow-hidden">
        <Image
          src="/about-us.jpg"
          alt="Amazonas Hintergrund Go Mad"
          fill
          priority
          className="object-contain opacity-20 select-none pointer-events-none"
          quality={85}
        />
      </div>

      <header className="mb-16">
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm italic">Unsere Geschichte</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Leidenschaft für Film,<br /> Respekt für den <span className="text-green-700">Dschungel</span>.
        </h1>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="text-lg space-y-6 text-slate-500">
          <p>
            Im **Herzen des Amazonas** gelegen, hat sich Go Mad Productions darauf spezialisiert, die Brücke zwischen großen audiovisuellen Ideen und der komplexen Realität des Dschungelgeländes zu schlagen.
          </p>
          <p>
            Wir unterstützen nationale und internationale Produktionen mit Lösungen, die über die reine Logistik hinausgehen: Wir bieten **tiefes territoriales Wissen**. Unsere Basis in Leticia ermöglicht es uns, agil im **Dreiländereck** (Kolumbien, Brasilien und Peru) zu agieren.
          </p>
        </div>
        <div className="bg-slate-900 p-8 rounded-3xl text-white flex flex-col justify-center shadow-xl">
          <h2 className="text-2xl font-bold mb-4 text-green-400">Unser Wettbewerbsvorteil</h2>
          <p className="text-slate-300 italic mb-6">"Wir ermöglichen eine flüssige, sichere Produktion in Harmonie mit der Amazonas-Umwelt."</p>
          <div className="space-y-4 font-mono text-sm">
            <p className="flex justify-between border-b border-slate-700 pb-2">
              <span>Lokale Erfahrung</span> <span>+10 Jahre</span>
            </p>
            <p className="flex justify-between border-b border-slate-700 pb-2">
              <span>Sprachen</span> <span>5 (DE, EN, ES, PT, SRB)</span>
            </p>
            <p className="flex justify-between border-b border-slate-700 pb-2">
              <span>Einsatzgebiet</span> <span>Kolumbianischer Amazonas & Dreiländereck</span>
            </p>
          </div>
        </div>
      </section>

      {/* MANIFESTO SECTION */}
      <section className="mb-20 bg-green-50 p-10 rounded-3xl border border-green-100">
        <h2 className="text-3xl font-bold mb-10 text-center">Warum Go Mad Productions?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-green-800 mb-2">Echte Mehrsprachigkeit</h3>
            <p className="text-sm text-slate-600">Barrierefreie Kommunikation auf <strong>Deutsch, Englisch, Spanisch, Portugiesisch und Serbisch</strong>. Wir vermeiden kulturelle Reibungsverluste am Set.</p>
          </div>
          <div>
            <h3 className="font-bold text-green-800 mb-2">Lokale Vernetzung</h3>
            <p className="text-sm text-slate-600">Starke Beziehungen zu indigenen Gemeinschaften und lokalen Behörden garantieren exklusiven Zugang und ethischen Respekt.</p>
          </div>
          <div>
            <h3 className="font-bold text-green-800 mb-2">Risikomanagement</h3>
            <p className="text-sm text-slate-600">Umfangreiche Felderfahrung und Evakuierungsprotokolle. Ihr Team ist bei uns in den besten Händen.</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <footer className="text-center py-10">
        <h2 className="text-3xl text-slate-400 font-bold mb-6 italic">Bereit für einen Dreh im Amazonas?</h2>
        <p className="text-slate-500 mb-8 max-w-2xl mx-auto">
          Ob Naturdokumentation, Spielfilm oder Werbekampagne – wir sind bereit, Ihre Augen und Hände im Dschungel zu sein.
        </p>
        <div className="flex justify-center list-none">
          <li>
            <Link 
              href="#footer" 
              className="font-semibold bg-green-900 text-slate-300 hover:text-white hover:bg-green-500 hover:shadow-lg rounded-lg px-6 py-3 transition-all ease-in-out duration-300 transform hover:scale-105">
              Lassen Sie uns über Ihr Projekt sprechen
            </Link>
          </li>
        </div>
      </footer>

      <section className="border-t pt-12">
        <h2 className="text-3xl text-slate-400 font-bold mb-8 text-center">Häufig gestellte Fragen (FAQ)</h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          {faqSchema.mainEntity.map((faq, index) => (
            <div key={index} className="border-b pb-6">
              <h3 className="text-lg font-bold text-green-800 mb-2">{faq.name}</h3>
              <p className="text-slate-500">{faq.acceptedAnswer.text}</p>
            </div>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </article>
  );
}