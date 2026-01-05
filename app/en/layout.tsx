import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates } from "@/lib/hreflangRoutes";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Audiovisual Production in the Amazon',
  description: 'Experts in cinematic video and creative content production in the Amazon rainforest.',
  alternates: makeAlternates("inicio", "en"),
};

export default function ENLayout({ children }: { children: React.ReactNode }) {

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Corporation",
    "name": "Go Mad Productions",
    "url": `${siteUrl}/en`,
    "logo": `${siteUrl}/logo.png`,
    "sameAs": [
      "https://www.instagram.com/gomadproductions"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+57-312-319-6246",
      "contactType": "customer service",
      "areaServed": ["CO", "BR", "PE"],
      "availableLanguage": ["Spanish", "English", "German", "Portuguese"]
    }
  };

  return (
      <html lang="en">
      <body>
    <section>
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} 
      />
      <Navbar lang="en" />
      <main>{children}</main>
      <Footer lang="en" />
    </section>
    </body></html>
  );
}