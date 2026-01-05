import { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import { makeAlternates } from "@/lib/hreflangRoutes";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: 'Audiovisuelle Produktion im Amazonas',
    description: 'Experten für Kinovideo und kreative Content-Erstellung im Amazonas-Regenwald.',
    alternates: makeAlternates("inicio", "de"),
};

export default function DELayout({ children }: { children: React.ReactNode }) {

 

    return (
        <html lang="de">
            <body>
                <section>
                    <Navbar lang="de" />
                    <main>{children}</main>
                    <Footer lang="de" />
                </section>
            </body></html>
    );
}