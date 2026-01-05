import React from 'react';
import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Image from 'next/image';
import { makeAlternates, hreflangRoutes } from '@/lib/hreflangRoutes';

export const metadata: Metadata = {
  title: "Asesoría Cultural y Casting Indígena en el Amazonas | Go Mad",
  description: "Especialistas en casting etnográfico y protocolos culturales con comunidades Ticuna, Yukunas, Uitotos, Korubo, Cocama y Yagua. Garantizamos autenticidad y ética en producciones amazónicas.",
  keywords: [
    "Casting indígena Amazonas",
    "Asesoría cultural rodajes",
    "Talento local Leticia",
    "Comunidades Ticuna Yagua Cocama Yukunas Uitotos Korubo",
    "Casting etnográfico Colombia",
    "Protocolos culturales indígenas",
    "Producción audiovisual ética",
    "Actores naturales Amazonas"
  ],
  alternates: makeAlternates("casting-cultura","es")

};

export default function CastingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Ethnographic Casting and Cultural Consulting",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Go Mad Productions",
      "address": { "@type": "PostalAddress", "addressLocality": "Leticia", "addressCountry": "CO" }
    },
    "areaServed": ["Colombia", "Brazil", "Peru"],
    "description": "Servicios de casting de talentos locales y asesoría en protocolos culturales con pueblos indígenas de la cuenca amazónica."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "¿Con qué etnias indígenas trabaja Go Mad Productions?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Contamos con relaciones consolidadas y respeto mutuo con las etnias Ticuna, Cocama, Yagua, Uitotos, Korubo, Yukunas y comunidades del Valle del Yavarí en Brasil (como los Matis)."
        }
      },
      {
        "@type": "Question",
        "name": "¿Qué es el casting inclusivo y representativo en el Amazonas?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Es el proceso de seleccionar actores naturales y talentos locales que reflejen con precisión la identidad cultural de la región, evitando estereotipos y respetando la propiedad intelectual de sus tradiciones."
        }
      }
    ]
  };

    const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Go Mad Productions", item: `${siteUrl}${hreflangRoutes["inicio"].es}`},
      { "@type": "ListItem", position: 2, name: "Asesoría Cultural y Casting local", item: `${siteUrl}${hreflangRoutes["casting-cultura"].es}` }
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
        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Identidad y Ética Audiovisual</span>
        <h1 className="text-5xl md:text-7xl font-black text-slate-400 mt-4 mb-8">
          Asesoría Cultural y <span className="text-green-700">Casting Local</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl">
          Facilitamos una conexión respetuosa y auténtica con el corazón humano del Amazonas, asegurando que su producción sea culturalmente responsable y representativa.
        </p>
      </header>

{/* TABLA TÉCNICA DE ENTIDADES ÉTNICAS */} 
    <section className="mb-20">
        <h2 id="matriz-etnica" className="text-3xl text-slate-400 font-bold mb-8">Matriz de Representación Étnica y Lingüística</h2>
        <div className="overflow-x-auto shadow-2xl rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse bg-white">
            <thead className="bg-green-900 text-white">
              <tr>
                <th scope="col" className="p-4 border border-green-800">Grupo Étnico</th>
                <th scope="col" className="p-4 border border-green-800">Ubicación Principal</th>
                <th scope="col" className="p-4 border border-green-800">Dominio Lingüístico</th>
                <th scope="col" className="p-4 border border-green-800">Especialidad de Rodaje</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              <tr>
                <td className="p-4 border font-bold text-green-900">Ticuna (Magüta)</td>
                <td className="p-4 border italic">Río Amazonas / Leticia</td>
                <td className="p-4 border">Ticuna / Español / Portugués</td>
                <td className="p-4 border text-slate-600">Actores naturales, artesanía, escenas de selva.</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Yagua</td>
                <td className="p-4 border italic">Resguardos cerca a Leticia</td>
                <td className="p-4 border">Yagua / Español</td>
                <td className="p-4 border text-slate-600">Demostraciones culturales, vestimenta tradicional.</td>
              </tr>
              <tr>
                <td className="p-4 border font-bold text-green-900">Cocama</td>
                <td className="p-4 border italic">Zonas de Ribera / Puerto Nariño</td>
                <td className="p-4 border">Español / Cocama</td>
                <td className="p-4 border text-slate-600">Navegación, pesca, logística fluvial.</td>
              </tr>
                       <tr>
                <td className="p-4 border font-bold text-green-900">Yukunas</td>
                <td className="p-4 border italic">Zonas de Caquetá / Río Mirití</td>
                <td className="p-4 border">Español / Yukuna</td>
                <td className="p-4 border text-slate-600">Bailes, Trajes y Máscaras tradicionales, .</td>
              </tr>
          <tr>
                <td className="p-4 border font-bold text-green-900">Uitotos</td>
                <td className="p-4 border italic">La Chorrera </td>
                <td className="p-4 border">Español / Murui / Muinane</td>
                <td className="p-4 border text-slate-600">Experiencia Ambíl, Coca, Mambe, Tabaco .</td>
              </tr>

   <tr>
                <td className="p-4 border font-bold text-green-900">Korubo</td>
                <td className="p-4 border italic">Valle del Río Yavarí Brasil </td>
                <td className="p-4 border">Español / Korubo / Pano</td>
                <td className="p-4 border text-slate-600">Demostraciónes culturales, conocimiento profundo de selva y supervivencia .</td>
              </tr>


              <tr className="bg-slate-50">
                <td className="p-4 border font-bold text-green-900">Matis / Mayoruna</td>
                <td className="p-4 border italic">Valle del Yavarí (Brasil)</td>
                <td className="p-4 border">Pano / Portugués</td>
                <td className="p-4 border text-slate-600">Documental de selva profunda, expediciones.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECCIÓN 2: PROCESO TÉCNICO DE CASTING */}
      <section className="mb-20 bg-slate-50 p-10 rounded-3xl border border-slate-200 shadow-inner">
        <div className="max-w-3xl">
          <h2 id="proceso-casting" className="text-3xl font-bold mb-6">Nuestro Proceso de Casting Etnográfico</h2>
          <p className="mb-8 text-lg">
            No buscamos solo rostros; buscamos historias y habilidades auténticas. Nuestra red local nos permite acceder a talentos que no están en agencias convencionales.
          </p>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-700 text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-bold text-xl">Scouting de Talento</h4>
                <p className="text-slate-600">Búsqueda activa en comunidades remotas y zonas urbanas de Leticia y Tabatinga.</p>
              </div>
            </li>
         
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-700 text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-bold text-xl">Mediación Lingüística</h4>
                <p className="text-slate-600">Traducción simultánea y asesoría en diálogos en lenguas nativas para guiones de ficción o documental.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* SECCIÓN 3: PROTOCOLOS ÉTICOS (VALOR PARA GOOGLE) */}
      <section className="mb-20">
        <h2 id="protocolos-eticos" className="text-3xl text-slate-400  font-bold mb-6">Protocolos Culturales y Ética de Rodaje</h2>
        <div className="bg-green-50 p-8 rounded-xl border-l-8 border-green-700">
          <p className="text-lg italic text-green-900 mb-4">
            "La representación del Amazonas debe alejarse de la visión colonialista. En Go Mad Productions aseguramos que cada imagen capturada respete el patrimonio inmaterial de los pueblos."
          </p>
          <p className="text-slate-700">
            Trabajamos bajo el principio del <strong>Consentimiento Previo, Libre e Informado</strong>. Asesoramos a los directores sobre vestuarios, rituales y locaciones sagradas para evitar apropiación cultural indebida.
          </p>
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