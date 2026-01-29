import { Metadata } from 'next';
import ReservaFlow from "@/app/components/Reserva/ReservaFlow";
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Book Your Stay | Îkü Amazon Reserve',
  description: 'Secure your eco-cabin in the heart of the Amazon. Safe booking process, jungle treks, and guaranteed payments.',
  keywords: ['amazon booking', 'leticia eco-lodge reservation', 'secure payment iku', 'jungle stay colombia'],
  openGraph: {
    title: 'Book Your Adventure at Îkü Reserve',
    description: 'Experience the magic of the Amazon. Reserve your stay today with total security.',
    images: [{ url: '/cabana.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
};

export default function ReservaPage() {
  // 1. FAQ específica para el proceso de reserva (Resuelve dudas de pago)
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is it safe to book online with Îkü Reserve?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our booking system uses SSL encryption and secure payment gateways like Bold and PayPal to ensure your financial data is protected."
        }
      },
      {
        "@type": "Question",
        "name": "What is the cancellation policy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Cancellations made 15 days before check-in receive a full refund. Please contact our support for specific cases."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need yellow fever vaccination?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, vaccination against yellow fever is highly recommended for all travelers visiting the Amazon region in Colombia."
        }
      }
    ]
  };

  // 2. Esquema de Producto/Servicio para la Reserva
const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Jungle Stay Reservation - Îkü Reserve",
    "image": "https://www.reservaiku.com/cabana.jpg", // Added required field
    "description": "Reservation for eco-friendly cabins and ancestral experiences in Leticia, Amazonas.",
    "brand": {
      "@type": "Brand",
      "name": "Îkü Amazon Reserve"
    },
    // 👇 ESTO ACTIVARÁ LAS ESTRELLAS EN GOOGLE
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "14"
    },
    // 👇 Es recomendable incluir al menos una reseña destacada
    "review": {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Emmanuel Angel Cardona" // Cambia por el nombre de un cliente real si quieres
      },
      "reviewBody": "Sin duda alguna, Îkü es un lugar maravilloso. Es de los pocos lugares que te permiten estar en una verdadera conexión con la naturaleza. La cabaña, las cosas dentro de ella, la alimentación, y todo en si me pareció perfecto. En las noches uno cerraba los ojos y literalmente uno se sentía en medio de la selva. Todas las instrucciones fueron claras para llegar, la comunicación siempre fue bastante rápida."
    },

    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "USD",
      "lowPrice": "30", // 👈 Critical: Add your minimum price
      "highPrice": "350", // 👈 Add your maximum price
      "offerCount": "3", // Number of cabins/options available
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <>
      {/* Insertamos los scripts en el Head */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <main className="min-h-screen bg-black">
        <h1 className="sr-only">Book Your Amazon Adventure - Îkü Reserve</h1>
   <Suspense fallback={
          <div className="h-screen w-full flex items-center justify-center bg-black text-white">
            <div className="animate-pulse text-lime-400 font-bold uppercase tracking-widest">
              Loading Booking System...
            </div>
          </div>
        }>
          <ReservaFlow />
        </Suspense>

        <footer className="...">
        </footer>
      </main>
    </>
  );
}