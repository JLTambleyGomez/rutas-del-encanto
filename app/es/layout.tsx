import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import Footer from "../components/Footer";
import NavbarES from "../components/NavbarES";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/es", languages: { "es-CO": "/es" } },
};

export default function ESLayout({ children }: { children: React.ReactNode }) {
 

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Corporation",
    "name": "Go Mad Productions",
    "url": `${siteUrl}/es`,
    "logo": `${siteUrl}/logo.png`,
    "sameAs": [
      "https://www.instagram.com/gomad_productions", // Agrega tus redes reales
      "https://www.linkedin.com/company/gomad-productions"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+57-XXX-XXX-XXXX",
      "contactType": "customer service",
      "areaServed": ["CO", "BR", "PE"],
      "availableLanguage": ["Spanish", "English", "German", "Portuguese"]
    }
  };

  return (
    <html lang="es">
         <head>
     <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </head>
      <body>
        <NavbarES />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
    
    
  );
}