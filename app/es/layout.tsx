import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates } from "@/lib/hreflangRoutes";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Producción Audiovisual en el Amazonas ',
  description: 'Expertos en video cinematográfico y contenido creativo.',
  alternates: makeAlternates("inicio", "es"),
};

export default function ESLayout({ children }: { children: React.ReactNode }) {


  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Corporation",
    "name": "Go Mad Productions",
    "url": `${siteUrl}/es`,
    "logo": `${siteUrl}/logo.png`,
    "sameAs": [
      "https://www.instagram.com/gomadproductions"],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+57-312-319-6246",
      "contactType": "customer service",
      "areaServed": ["CO", "BR", "PE"],
      "availableLanguage": ["Spanish", "English", "German", "Portuguese"]
    }
  };

  return (
    <html lang="es">
      <body>
        <section >    
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          />
          <Navbar lang="es" />      <main>{children}</main>
          <Footer lang="es" />

        </section></body></html>
  );
}