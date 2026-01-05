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



  return (
      <html lang="en">
      <body>
    <section>
      <Navbar lang="en" />
      <main>{children}</main>
      <Footer lang="en" />
    </section>
    </body></html>
  );
}