import { Metadata } from 'next';
import ReservaFlow from "@/app/components/Reserva/ReservaFlow";

// SEO: Metadatos para mejorar el posicionamiento y la apariencia en redes sociales
export const metadata: Metadata = {
  title: 'Reserva tu Estancia en el Amazonas | Reserva Iku',
  description: 'Asegura tu cabaña en el corazón de la selva amazónica. Proceso de reserva seguro, servicios adicionales de pesca y caminatas, y pago garantizado vía PayPal.',
  keywords: ['reserva cabaña amazonas', 'turismo sostenible leticia', 'alojamiento selva amazonas', 'pago seguro reserva iku'],
  openGraph: {
    title: 'Reserva tu aventura en Reserva Iku Amazonas',
    description: 'Vive la magia del Amazonas. Reserva hoy tu estancia con total seguridad.',
    images: [{ url: '/images/og-reserva.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function ReservaPage() {
  return (
    <>
      {/* Datos Estructurados (JSON-LD) para Google: Mejora el Rich Snippet en búsquedas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ReservationPackage",
            "name": "Reserva de Estancia en Iku Amazonas",
            "description": "Proceso de reserva para cabañas ecológicas en el Amazonas.",
            "provider": {
              "@type": "LodgingBusiness",
              "name": "Reserva Iku",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Leticia",
                "addressRegion": "Amazonas",
                "addressCountry": "CO"
              }
            },
            "offers": {
              "@type": "Offer",
              "priceCurrency": "USD",
              "availability": "https://schema.org/InStock"
            }
          }),
        }}
      />

      <main className="min-h-screen bg-black">
        {/* Título H1 oculto visualmente pero presente para SEO (Accesibilidad) */}
        <h1 className="sr-only">Proceso de Reserva y Pago Seguro - Reserva Iku Amazonas</h1>
        
        {/* El flujo de reserva */}
        <ReservaFlow />
        
        {/* Footer de confianza (SEO Secundario y Conversión) */}
        <footer className="relative z-10 py-10 bg-black/80 backdrop-blur-md border-t border-white/5">
          <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-3">Pago Seguro</h4>
              <p className="text-stone-500 text-xs leading-relaxed">
                Tus transacciones están protegidas por encriptación SSL y procesadas a través de PayPal.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-3">Soporte 24/7</h4>
              <p className="text-stone-500 text-xs leading-relaxed">
                ¿Tienes dudas con tu reserva? Contáctanos por WhatsApp para asistencia inmediata.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-3">Ubicación</h4>
              <p className="text-stone-500 text-xs leading-relaxed">
                Km 18, Leticia, Amazonas. Sumérgete en la naturaleza virgen.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}