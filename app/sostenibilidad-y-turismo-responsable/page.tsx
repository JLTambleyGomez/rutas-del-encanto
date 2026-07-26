import { Metadata } from 'next';
import LegalLayout, { Bullets } from '@/app/components/LegalLayout';
import { siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Sostenibilidad y Turismo Responsable | Rutas del Encanto',
  description: 'Política de sostenibilidad, turismo responsable y protección del patrimonio natural y cultural de Rutas del Encanto (RNT 272928) y Colombia Voyages (RNT 204336).',
};

export default function SostenibilidadPage() {
  const sections = [
    {
      id: 'introduccion',
      title: 'Introducción',
      body: (
        <>
          <p>
            En Rutas del Encanto (RNT 272928) y Colombia Voyages (RNT 204336) entendemos que el turismo es una herramienta para el desarrollo económico, social, cultural y ambiental de los destinos.
          </p>
          <p>
            Nuestro compromiso es promover experiencias de viaje responsables que generen un impacto positivo en las comunidades anfitrionas, contribuyan a la conservación del patrimonio natural y cultural, y fomenten el respeto por las personas, las tradiciones y el entorno.
          </p>
          <p>
            Esta política se fundamenta en los principios de sostenibilidad establecidos en la legislación colombiana, la Ley General de Turismo (Ley 300 de 1996) y sus modificaciones, promoviendo un turismo responsable y ético.
          </p>
        </>
      ),
    },
    {
      id: 'politica-de-sostenibilidad',
      title: 'Política de Sostenibilidad',
      body: (
        <>
          <p>
            Rutas del Encanto y Colombia Voyages desarrollan sus actividades bajo principios de sostenibilidad, procurando equilibrar el crecimiento económico, la conservación ambiental y el bienestar de las comunidades.
          </p>
          <p>Nos comprometemos a:</p>
          <Bullets
            items={[
              'Promover prácticas responsables en todas nuestras operaciones.',
              'Trabajar con proveedores que compartan principios de sostenibilidad y responsabilidad social.',
              'Incentivar el uso eficiente de los recursos naturales.',
              'Sensibilizar a nuestros viajeros sobre el respeto por el medio ambiente y la cultura local.',
              'Favorecer experiencias que contribuyan al desarrollo de las comunidades receptoras.',
              'Cumplir la normatividad ambiental, turística y cultural vigente.',
            ]}
          />
          <p>Nuestro propósito es generar experiencias memorables sin comprometer los recursos y oportunidades de las futuras generaciones.</p>
        </>
      ),
    },
    {
      id: 'turismo-responsable',
      title: 'Turismo Responsable',
      body: (
        <>
          <p>Promovemos un turismo basado en el respeto, la inclusión y la sostenibilidad.</p>
          <p>Invitamos a nuestros viajeros a:</p>
          <Bullets
            items={[
              'Respetar las costumbres, tradiciones y normas de cada destino.',
              'Contribuir al cuidado de los espacios naturales y urbanos.',
              'Apoyar el comercio local y los emprendimientos comunitarios.',
              'Utilizar responsablemente el agua, la energía y demás recursos.',
              'Mantener una actitud de respeto hacia las comunidades anfitrionas.',
              'Viajar de manera consciente, minimizando el impacto ambiental de sus actividades.',
            ]}
          />
          <p>Cada viajero tiene la oportunidad de convertirse en un agente positivo para los destinos que visita.</p>
        </>
      ),
    },
    {
      id: 'prevencion-trafico-ilicito',
      title: 'Prevención del Tráfico Ilícito de Flora y Fauna',
      body: (
        <>
          <p>
            Rutas del Encanto y Colombia Voyages rechazan cualquier actividad relacionada con la extracción, comercialización, transporte o adquisición ilegal de especies silvestres de flora y fauna.
          </p>
          <p>
            En cumplimiento de la legislación ambiental colombiana y los acuerdos internacionales de conservación, promovemos el respeto por la biodiversidad y la protección de los ecosistemas.
          </p>
          <p>Por ello:</p>
          <Bullets
            items={[
              'No promovemos actividades que impliquen el maltrato o la explotación de animales silvestres.',
              'No apoyamos la compra de productos elaborados con especies protegidas.',
              'Recomendamos visitar únicamente establecimientos y actividades autorizadas por las autoridades competentes.',
              'Sensibilizamos a nuestros viajeros sobre la importancia de conservar la riqueza natural de los destinos.',
            ]}
          />
          <p>La protección de la biodiversidad es responsabilidad de todos.</p>
        </>
      ),
    },
    {
      id: 'proteccion-patrimonio-cultural',
      title: 'Protección del Patrimonio Cultural',
      body: (
        <>
          <p>Reconocemos el valor histórico, cultural y arqueológico de los destinos que promovemos.</p>
          <p>Por esta razón:</p>
          <Bullets
            items={[
              'Fomentamos el respeto por el patrimonio material e inmaterial de las comunidades.',
              'Promovemos visitas responsables a museos, monumentos, parques arqueológicos y demás bienes culturales.',
              'Rechazamos la comercialización o adquisición de bienes pertenecientes al patrimonio cultural obtenidos de manera ilegal.',
              'Incentivamos el conocimiento y valoración de las expresiones culturales locales.',
            ]}
          />
          <p>Cada destino conserva una identidad única que merece ser protegida y preservada.</p>
        </>
      ),
    },
    {
      id: 'recomendaciones-viajero-responsable',
      title: 'Recomendaciones para el Viajero Responsable',
      body: (
        <>
          <p>Invitamos a nuestros viajeros a adoptar buenas prácticas durante sus experiencias:</p>
          <Bullets
            items={[
              'Respetar las normas establecidas en cada destino.',
              'Reducir el consumo de plásticos de un solo uso.',
              'Depositar los residuos en los lugares autorizados.',
              'Hacer un uso responsable del agua y la energía.',
              'No alimentar, capturar o perturbar la fauna silvestre.',
              'No extraer plantas, minerales, corales, conchas u otros elementos naturales.',
              'Respetar los senderos, áreas protegidas y zonas restringidas.',
              'Cuidar los monumentos, sitios históricos y bienes culturales.',
              'Comprar productos elaborados legalmente y apoyar a los artesanos y productores locales.',
              'Seguir las recomendaciones de guías, autoridades y administradores de los destinos.',
            ]}
          />
          <p>
            Viajar de manera responsable significa proteger el entorno, respetar la diversidad cultural y contribuir al desarrollo sostenible de las comunidades que nos reciben.
          </p>
        </>
      ),
    },
    {
      id: 'nuestro-compromiso',
      title: 'Nuestro Compromiso',
      body: (
        <>
          <p>
            En Rutas del Encanto y Colombia Voyages creemos que cada viaje representa una oportunidad para transformar vidas, fortalecer el respeto por la naturaleza y valorar la riqueza cultural de cada destino.
          </p>
          <p>
            Trabajamos para ofrecer experiencias auténticas, seguras y responsables, promoviendo un turismo que contribuya al bienestar de las personas, la conservación del patrimonio y la protección del medio ambiente.
          </p>
          <p>
            Invitamos a nuestros viajeros, colaboradores, proveedores y aliados a ser parte de este compromiso, convencidos de que cada acción cuenta para construir un turismo más sostenible y responsable.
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
          { "@type": "ListItem", "position": 2, "name": "Sostenibilidad y Turismo Responsable", "item": `${siteUrl}/sostenibilidad-y-turismo-responsable` }
        ]
      },
      {
        "@type": "WebPage",
        "name": "Sostenibilidad y Turismo Responsable | Rutas del Encanto",
        "description": "Política de sostenibilidad, turismo responsable y protección del patrimonio natural y cultural.",
        "url": `${siteUrl}/sostenibilidad-y-turismo-responsable`,
        "inLanguage": "es",
        "isPartOf": { "@id": `${siteUrl}/#website` }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LegalLayout
      eyebrow="Compromiso ambiental y cultural"
      title={<>Sostenibilidad y <span className="text-yellow-100">Turismo Responsable</span></>}
      subtitle="Rutas del Encanto (RNT 272928) — Colombia Voyages (RNT 204336)"
      sections={sections}
    />
    </>
  );
}
