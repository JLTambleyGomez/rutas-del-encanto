import { Metadata } from 'next';
import LegalLayout, { Bullets } from '@/app/components/LegalLayout';
import { siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Política de Privacidad | Rutas del Encanto',
  description: 'Política de privacidad y tratamiento de datos personales de Rutas del Encanto (RNT 272928) y Colombia Voyages (RNT 204336), conforme a la Ley 1581 de 2012.',
};

export default function PrivacidadPage() {
  const sections = [
    {
      id: 'introduccion',
      title: 'Introducción',
      body: (
        <>
          <p>
            En Rutas del Encanto (RNT 272928) y Colombia Voyages (RNT 204336) reconocemos la importancia de proteger la información personal de nuestros clientes, proveedores, aliados comerciales, colaboradores y usuarios.
          </p>
          <p>
            La presente Política de Privacidad establece los lineamientos para la recolección, almacenamiento, uso, circulación, actualización y protección de los datos personales, en cumplimiento de la Ley 1581 de 2012, el Decreto 1074 de 2015 y las demás normas que regulan la protección de datos personales en Colombia.
          </p>
          <p>Nuestro compromiso es garantizar que el tratamiento de la información se realice de manera responsable, segura, confidencial y transparente.</p>
        </>
      ),
    },
    {
      id: 'tratamiento-de-datos-personales',
      title: 'Tratamiento de Datos Personales (Ley 1581 de 2012)',
      body: (
        <>
          <p>
            Los datos personales suministrados por nuestros usuarios serán tratados exclusivamente para el desarrollo de nuestras actividades comerciales y la adecuada prestación de los servicios turísticos ofrecidos.
          </p>
          <p>La información podrá ser utilizada para:</p>
          <Bullets
            items={[
              'Elaborar cotizaciones y gestionar reservas.',
              'Emitir tiquetes, vouchers y demás documentos de viaje.',
              'Coordinar servicios con hoteles, aerolíneas, operadores turísticos, transportadores y demás proveedores autorizados.',
              'Atender consultas, solicitudes, PQRS y requerimientos de nuestros clientes.',
              'Informar sobre promociones, novedades, campañas comerciales y eventos, siempre que exista autorización previa del titular.',
              'Cumplir obligaciones legales, contractuales y regulatorias.',
              'Prevenir fraudes y proteger la seguridad de nuestras operaciones.',
            ]}
          />
          <p>
            Rutas del Encanto y Colombia Voyages implementan medidas técnicas, administrativas y organizacionales para proteger la información personal contra pérdida, acceso no autorizado, alteración, divulgación o uso indebido.
          </p>
          <p>
            La información solo será compartida con terceros cuando sea necesaria para la prestación del servicio contratado, exista autorización del titular o sea requerida por una autoridad competente en cumplimiento de la ley.
          </p>
        </>
      ),
    },
    {
      id: 'politica-de-cookies',
      title: 'Política de Cookies',
      body: (
        <>
          <p>
            Este sitio web puede utilizar cookies propias y de terceros con el fin de mejorar la experiencia de navegación, analizar el uso del sitio y personalizar contenido.
          </p>
          <p>
            Las cookies son pequeños archivos que se almacenan en el navegador del usuario y no recopilan información personal identificable sin su consentimiento.
          </p>
          <p>
            El usuario puede configurar su navegador para aceptar, bloquear o eliminar las cookies en cualquier momento; sin embargo, esto podría afectar el funcionamiento de algunas secciones del sitio.
          </p>
        </>
      ),
    },
    {
      id: 'derechos-del-titular',
      title: 'Derechos del Titular',
      body: (
        <>
          <p>De conformidad con la Ley 1581 de 2012, los titulares de los datos personales tienen derecho a:</p>
          <Bullets
            items={[
              'Conocer, actualizar y rectificar sus datos personales.',
              'Solicitar prueba de la autorización otorgada para el tratamiento de sus datos, cuando corresponda.',
              'Ser informado sobre el uso que se ha dado a su información personal.',
              'Presentar consultas, solicitudes o reclamos relacionados con el tratamiento de sus datos.',
              'Solicitar la supresión de sus datos personales cuando sea procedente conforme a la ley.',
              'Revocar la autorización otorgada para el tratamiento de sus datos, cuando no exista un deber legal o contractual que impida dicha revocatoria.',
            ]}
          />
        </>
      ),
    },
    {
      id: 'canales-de-contacto',
      title: 'Canales de Contacto',
      body: (
        <>
          <p>
            Los titulares podrán ejercer sus derechos o presentar consultas relacionadas con el tratamiento de sus datos personales a través de nuestros canales oficiales de atención.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-[#9E4648]/10 p-5 rounded-2xl">
              <p className="font-black text-slate-800">Rutas del Encanto</p>
              <p className="text-sm">Registro Nacional de Turismo (RNT): 272928</p>
            </div>
            <div className="bg-[#F0C65A]/15 p-5 rounded-2xl">
              <p className="font-black text-slate-800">Colombia Voyages</p>
              <p className="text-sm">Registro Nacional de Turismo (RNT): 204336</p>
            </div>
          </div>
          <p>Los usuarios podrán comunicarse mediante:</p>
          <Bullets
            items={[
              'Correo electrónico de atención al cliente.',
              'Formulario de contacto disponible en nuestro sitio web.',
              'Línea telefónica y WhatsApp corporativo.',
              'Atención presencial en nuestras oficinas, cuando aplique.',
            ]}
          />
          <p>Las consultas y reclamos serán atendidos dentro de los plazos establecidos por la legislación colombiana.</p>
        </>
      ),
    },
    {
      id: 'actualizacion-de-la-politica',
      title: 'Actualización de la Política',
      body: (
        <>
          <p>
            Rutas del Encanto y Colombia Voyages podrán modificar la presente Política de Privacidad cuando sea necesario para dar cumplimiento a cambios normativos, regulatorios o por mejoras en nuestros procesos internos.
          </p>
          <p>Las actualizaciones serán publicadas oportunamente en nuestro sitio web y entrarán en vigencia desde la fecha de su publicación.</p>
          <p>Recomendamos a nuestros usuarios consultar periódicamente esta política para conocer cualquier modificación.</p>
        </>
      ),
    },
    {
      id: 'vigencia',
      title: 'Vigencia',
      body: (
        <>
          <p>
            La presente Política de Privacidad rige a partir de su fecha de publicación y permanecerá vigente mientras Rutas del Encanto y Colombia Voyages realicen tratamiento de datos personales en el desarrollo de sus actividades.
          </p>
          <p>
            El tratamiento de la información se realizará respetando los principios de legalidad, finalidad, libertad, veracidad, transparencia, acceso y circulación restringida, seguridad y confidencialidad establecidos en la legislación colombiana.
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
          { "@type": "ListItem", "position": 2, "name": "Política de Privacidad", "item": `${siteUrl}/privacidad` }
        ]
      },
      {
        "@type": "WebPage",
        "name": "Política de Privacidad | Rutas del Encanto",
        "description": "Política de privacidad y tratamiento de datos personales de Rutas del Encanto (RNT 272928) y Colombia Voyages (RNT 204336).",
        "url": `${siteUrl}/privacidad`,
        "inLanguage": "es",
        "isPartOf": { "@id": `${siteUrl}/#website` }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LegalLayout
      eyebrow="Habeas Data"
      title={<>Política de <span className="text-yellow-100">Privacidad</span></>}
      subtitle="Rutas del Encanto Col Travel • RNT 272928 — Colombia Voyages • RNT 204336"
      sections={sections}
    />
    </>
  );
}
