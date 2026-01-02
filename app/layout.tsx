import type { Metadata } from "next";
import { siteUrl } from "@/lib/seo";
import AOSProvider from "./AOSProvider";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), 
  title: {
    template: '%s | Go Mad Productions',
    default: 'Go Mad Productions', 
  },
  icons: {
    icon: '/favicon.ico', 
  },
};

// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Dejamos "en" como fallback global del HTML
    <html>
      <AOSProvider>
      <body>{children}</body>
      </AOSProvider>
    </html>
  );
}