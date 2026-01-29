import { Metadata } from 'next';
import DonationSection from '@/app/components/DonationSection';

export const metadata: Metadata = {
  title: 'Donations - Protect the Amazon with Îkü Reserve',
  description: 'Help us protect the Palo Sangre trees and Amazonian wildlife. Your donation supports reforestation and animal care in our private reserve.',
  openGraph: {
    title: 'Join the Conservation at Îkü Reserve',
    description: 'Protect the lungs of the world. Secure donations for the Amazon Rainforest.',
    images: ['/images/palo-sangre-conservation.jpg'],
  },
};

export default function DonationPage() {
  return (
    <main className="bg-[#0a0f0a]">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "DonateAction",
            "recipient": {
              "@type": "Organization",
              "name": "Îkü Amazon Reserve",
              "url": "https://ikureserve.com"
            },
            "description": "Protection of Palo Sangre trees and wildlife rescue in the Amazon."
          })
        }}
      />

      {/* Hidden H1 for SEO compliance */}
      <section className="pt-32 pb-2 px-6 text-center">
        <h1 className="sr-only">Amazon Conservation Donations - Îkü Reserve</h1>
      </section>

      <DonationSection />
      
      {/* Additional SSR content like articles or galleries can go here */}
    </main>
  );
}