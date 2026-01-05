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

    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Corporation",
        "name": "Go Mad Productions",
        "url": `${siteUrl}/de`,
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
        <html lang="de">
            <body>
                <section>
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
                    />
                    <Navbar lang="de" />
                    <main>{children}</main>
                    <Footer lang="de" />
                </section>
            </body></html>
    );
}