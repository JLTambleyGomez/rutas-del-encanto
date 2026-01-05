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




  return (
    <html lang="es">
      <body>
        <section >         
          <Navbar lang="es" />      <main>{children}</main>
          <Footer lang="es" />

        </section></body></html>
  );
}