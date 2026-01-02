import React from 'react';
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from 'next/image';
export const metadata: Metadata = {
  title: "Preproducción Audiovisual en el Amazonas | Planificación y Presupuestos",
  description: "Servicios de preproducción técnica en Leticia. Desglose de guion, planificación de seguridad, presupuestos de rodaje y cronogramas tácticos para la selva.",
  keywords: [
    "Preproducción Amazonas", "Planificación rodaje Colombia", "Presupuestos producción selva",
    "Seguridad en rodajes Amazonas", "Desglose de guion técnico", "Production management Leticia",
    "Gestión de riesgos audiovisuales", "Plan de rodaje Amazonas"
  ],
  alternates: { canonical: `${siteUrl}/es/servicios/preproduccion-amazonas` },
};

export default function PreproduccionPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Audiovisual Pre-production and Planning",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Go Mad Productions"
    },
    "areaServed": ["Colombia", "Brazil", "Peru"],
    "description": "Consultoría y gestión técnica previa al rodaje, enfocada en la viabilidad económica y operativa en entornos selváticos."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Cómo se calculan los costos de rodaje en el Amazonas?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Los presupuestos se basan en la accesibilidad de las locaciones, el tamaño del crew y la temporada (lluvia vs. sequía). Realizamos desgloses detallados para optimizar cada recurso en la triple frontera."
        }
      },
      {
        "@type": "Question",
        "name": "¿Qué protocolos de seguridad manejan para el equipo técnico?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Incluimos planes de evacuación médica (MedEvac), protocolos contra enfermedades tropicales, gestión de sueros antiofídicos y acompañamiento de paramédicos expertos en selva."
        }
      }
    ]
  };

       const breadcrumbSchema = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}/es` },
            { "@type": "ListItem", position: 2, name: "Soporte de Preproducción Audiovisual", item: `${siteUrl}/es/servicios/preproduccion-amazonas` }
          ]
        };
    


  return (
    <article className="max-w-5xl mx-auto px-6 py-16 text-slate-800 leading-relaxed">
      <div className="fixed inset-0 -z-10 h-screen w-full overflow-hidden">
  <Image
    src="/filming.jpg"
    alt="Fondo Amazonas Go Mad"
    fill
    priority // Recomendado para la imagen principal de fondo
    className="object-cover opacity-20 select-none pointer-events-none"
    quality={85}
  />
</div>
      <header className="mb-16 border-b pb-10">
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Ingeniería de Producción</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Soporte de <span className="text-green-700">Preproducción</span> Audiovisual
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          La selva no perdona la improvisación. Diseñamos la hoja de ruta técnica y financiera para que su proyecto sea viable, seguro y rentable.
        </p>
      </header>

      {/* TABLA DE PLANIFICACIÓN TÁCTICA: Fundamental para SEO B2B */}
      <section className="mb-20">
        <h2 id="matriz-prepro" className="text-3xl font-bold mb-8 text-slate-400">Servicios de Consultoría y Planeación</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-green-900 text-white">
              <tr>
                <th scope="col" className="p-4 border border-green-800">Fase de Soporte</th>
                <th scope="col" className="p-4 border border-green-800">Entregable Técnico</th>
                <th scope="col" className="p-4 border border-green-800">Impacto en el Proyecto</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Análisis de Guion</td>
                <td className="p-4 border text-slate-600">Desglose de necesidades (Breakdown)</td>
                <td className="p-4 border text-slate-700 font-medium">Detección temprana de retos logísticos.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Diseño Presupuestal</td>
                <td className="p-4 border text-slate-600">Top-sheet y Presupuesto detallado</td>
                <td className="p-4 border text-slate-700 font-medium">Control total de la inversión local.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Gestión de Riesgos</td>
                <td className="p-4 border text-slate-600">Matriz de Seguridad y Plan de Crisis</td>
                <td className="p-4 border text-slate-700 font-medium">Seguridad para el crew y equipos.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Plan de Rodaje</td>
                <td className="p-4 border text-slate-600">Shooting Schedule optimizado</td>
                <td className="p-4 border text-slate-700 font-medium">Maximización de horas de luz y clima.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECCIÓN DE SEGURIDAD Y VIABILIDAD */}
      <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl text-slate-400 font-bold mb-6">Seguridad Audiovisual (Safety)</h2>
          <p className="text-lg text-slate-500 mb-6">
            Preproducir en el Amazonas implica anticiparse a factores biológicos y climáticos. Integramos protocolos de **Seguridad y Salud en el Trabajo (SST)** específicos para entornos tropicales.
          </p>
          <div className="bg-slate-100 p-6 rounded-xl border-r-4 border-slate-900">
            <p className="text-sm italic">
              "Reducimos la incertidumbre. Un buen desglose en la preproducción ahorra hasta un 25% de sobrecostos durante el rodaje en selva."
            </p>
          </div>
        </div>
        <div className="bg-slate-900 p-10 rounded-3xl text-white">
          <h3 className="text-2xl font-bold mb-6 text-green-400">Servicios Administrativos</h3>
          <ul className="space-y-4 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="text-green-500">✓</span>
              <span>Contratación de personal local y seguros.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500">✓</span>
              <span>Gestión de visas y carnets de prensa (si aplica).</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500">✓</span>
              <span>Alianzas con proveedores de equipos en Bogotá/Manaos.</span>
            </li>
          </ul>
        </div>
      </section>

              {/* FAQ */}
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </article>
  );
}