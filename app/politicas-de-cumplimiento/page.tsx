import { Metadata } from 'next';
import LegalLayout, { Bullets } from '@/app/components/LegalLayout';
import { siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Políticas de Cumplimiento | Rutas del Encanto',
  description: 'Políticas de prevención ESCNNA, prevención LA/FT, código de ética y transparencia empresarial de Rutas del Encanto (RNT 272928) y Colombia Voyages (RNT 204336).',
};

export default function PoliticasCumplimientoPage() {
  const sections = [
    {
      id: 'introduccion',
      title: 'Introducción',
      body: (
        <>
          <p>
            En Rutas del Encanto (RNT 272928) y Colombia Voyages (RNT 204336) desarrollamos nuestras actividades bajo principios de legalidad, ética, transparencia y responsabilidad empresarial.
          </p>
          <p>
            Nuestro compromiso es garantizar que todas las operaciones comerciales se realicen conforme a la legislación colombiana vigente, promoviendo una cultura de integridad, respeto por los derechos humanos y prevención de cualquier conducta ilícita que pueda afectar a nuestros viajeros, colaboradores, proveedores, aliados comerciales o a la sociedad.
          </p>
          <p>
            Estas políticas constituyen una guía para el desarrollo responsable de nuestras actividades y reflejan nuestro compromiso con un turismo seguro, sostenible y transparente.
          </p>
        </>
      ),
    },
    {
      id: 'prevencion-escnna',
      title: 'Prevención ESCNNA',
      body: (
        <>
          <p className="font-bold text-slate-800">
            Política de Prevención de la Explotación Sexual Comercial de Niños, Niñas y Adolescentes (ESCNNA)
          </p>
          <p>Rutas del Encanto y Colombia Voyages rechazan de manera absoluta cualquier forma de explotación, abuso o violencia contra niños, niñas y adolescentes.</p>
          <p>
            En cumplimiento de la Ley 679 de 2001, la Ley 1336 de 2009, la Ley 1098 de 2006 (Código de Infancia y Adolescencia) y demás normas aplicables, promovemos un turismo responsable y comprometido con la protección integral de la niñez.
          </p>
          <p>Nos comprometemos a:</p>
          <Bullets
            items={[
              'No promover, facilitar ni tolerar conductas relacionadas con la explotación sexual comercial de menores de edad.',
              'Sensibilizar a nuestros colaboradores y aliados sobre la prevención de este delito.',
              'Trabajar con proveedores que compartan este compromiso.',
              'Informar a las autoridades competentes sobre cualquier hecho del que se tenga conocimiento y que pueda constituir una conducta delictiva.',
              'Promover entre nuestros viajeros el respeto por los derechos de los niños, niñas y adolescentes.',
            ]}
          />
          <p className="font-bold text-slate-800">La protección de la infancia es una responsabilidad compartida.</p>
        </>
      ),
    },
    {
      id: 'prevencion-laft',
      title: 'Prevención LA/FT',
      body: (
        <>
          <p className="font-bold text-slate-800">
            Política de Prevención del Lavado de Activos y la Financiación del Terrorismo (LA/FT)
          </p>
          <p>Rutas del Encanto y Colombia Voyages desarrollan sus actividades bajo principios de transparencia, legalidad y responsabilidad empresarial.</p>
          <p>Rechazamos cualquier operación que pueda estar relacionada con el lavado de activos, la financiación del terrorismo, la corrupción, el fraude o cualquier otra actividad ilícita.</p>
          <p>Como parte de nuestro compromiso:</p>
          <Bullets
            items={[
              'Actuamos conforme a la legislación colombiana vigente.',
              'Promovemos relaciones comerciales basadas en la buena fe y la transparencia.',
              'Conservamos la documentación necesaria para respaldar nuestras operaciones.',
              'Cooperamos con las autoridades cuando sea requerido por la ley.',
              'Implementamos buenas prácticas orientadas a prevenir riesgos asociados a actividades ilícitas.',
            ]}
          />
          <p>Nuestro objetivo es garantizar relaciones comerciales seguras y confiables para nuestros clientes, proveedores y aliados.</p>
        </>
      ),
    },
    {
      id: 'codigo-de-etica',
      title: 'Código de Ética',
      body: (
        <>
          <p>Nuestro comportamiento empresarial se fundamenta en los siguientes principios:</p>
          <Bullets
            items={[
              'Integridad.',
              'Honestidad.',
              'Transparencia.',
              'Respeto.',
              'Responsabilidad.',
              'Legalidad.',
              'Igualdad de trato.',
              'Servicio al cliente.',
              'Respeto por los derechos humanos.',
              'Compromiso con el turismo responsable.',
            ]}
          />
          <p>
            Esperamos que todos nuestros colaboradores, aliados comerciales y proveedores desarrollen sus actividades con profesionalismo, actuando siempre de manera ética y conforme a la legislación vigente.
          </p>
          <p>No toleramos conductas relacionadas con:</p>
          <Bullets
            items={[
              'Corrupción.',
              'Soborno.',
              'Fraude.',
              'Discriminación.',
              'Acoso.',
              'Conflictos de interés no declarados.',
              'Cualquier actuación contraria a la ley o a nuestros valores institucionales.',
            ]}
          />
        </>
      ),
    },
    {
      id: 'transparencia-empresarial',
      title: 'Transparencia Empresarial',
      body: (
        <>
          <p className="font-bold text-slate-800">Política de Transparencia Empresarial</p>
          <p>En Rutas del Encanto y Colombia Voyages promovemos una gestión empresarial basada en la confianza, la honestidad y la transparencia.</p>
          <p>Nos comprometemos a:</p>
          <Bullets
            items={[
              'Brindar información clara y veraz sobre nuestros productos y servicios.',
              'Cumplir los acuerdos adquiridos con clientes, proveedores y aliados.',
              'Administrar nuestros procesos con responsabilidad.',
              'Actuar conforme a la normativa vigente.',
              'Mantener relaciones comerciales éticas y respetuosas.',
              'Promover una cultura de mejora continua y cumplimiento.',
            ]}
          />
          <p>Creemos que la transparencia fortalece la confianza y contribuye al crecimiento sostenible de nuestra organización.</p>
        </>
      ),
    },
    {
      id: 'nuestro-compromiso',
      title: 'Nuestro Compromiso',
      body: (
        <>
          <p>
            Rutas del Encanto y Colombia Voyages reafirmamos nuestro compromiso con el cumplimiento de la legislación colombiana, la ética empresarial y la promoción de un turismo responsable.
          </p>
          <p>
            Trabajamos para fortalecer relaciones de confianza con nuestros viajeros, colaboradores, proveedores y aliados, convencidos de que la integridad, la transparencia y el respeto constituyen la base de un servicio de excelencia.
          </p>
        </>
      ),
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": siteUrl },
          { "@type": "ListItem", "position": 2, "name": "Políticas de Cumplimiento", "item": `${siteUrl}/politicas-de-cumplimiento` }
        ]
      },
      {
        "@type": "WebPage",
        "name": "Políticas de Cumplimiento | Rutas del Encanto",
        "description": "Políticas de prevención ESCNNA, prevención LA/FT, código de ética y transparencia empresarial.",
        "url": `${siteUrl}/politicas-de-cumplimiento`,
        "inLanguage": "es",
        "isPartOf": { "@id": `${siteUrl}/#website` }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LegalLayout
      eyebrow="Ética e integridad"
      title={<>Políticas de <span className="text-yellow-100">Cumplimiento</span></>}
      subtitle="Rutas del Encanto (RNT 272928) — Colombia Voyages (RNT 204336)"
      sections={sections}
    />
    </>
  );
}
