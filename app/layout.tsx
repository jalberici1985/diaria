import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import MetaPixel from "@/components/MetaPixel";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VolverArriba from "@/components/VolverArriba";
import Asistente from "@/components/Asistente";
import { CartProvider } from "@/components/CartProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});
const display = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display-serif",
});

export const metadata: Metadata = {
  title: { default: "DIARIA — Capacitación", template: "%s · DIARIA" },
  description:
    "Formación docente continua en línea: herramientas digitales, inteligencia artificial e innovación aplicadas a la práctica docente.",
  metadataBase: new URL(SITE_URL),
  // Verificación del dominio en Meta (Business Manager). El código es público, no es una credencial.
  verification: { other: { "facebook-domain-verification": "otvi369rho5r57bufch3wvehr6zcyy" } },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "DIARIA",
    images: [{ url: "/banners/portada.jpg", width: 2400, height: 1029 }],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${jakarta.variable} ${display.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <VolverArriba />
          <Asistente />
          <MetaPixel />
        </CartProvider>
      </body>
    </html>
  );
}
