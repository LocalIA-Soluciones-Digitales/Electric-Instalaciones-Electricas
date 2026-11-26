import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import CookieConsent from "@/components/CookieConsent";
import Analytics from "@/components/Analytics";
import ConsentGate from "@/components/ConsentGate";
import ContactClickNotifier from "@/components/ContactClickNotifier";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import { business } from "@/lib/business";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(business.domain),
  title: {
    default: `${business.name} | Electricista en Barakaldo y Euskadi 24h`,
    template: `%s | ${business.name}`,
  },
  description:
    "Electricista urgente 24 horas en Barakaldo, Bilbao y toda Euskadi. Averías, cuadros eléctricos, instalaciones y reparaciones. Presupuesto sin compromiso. Llama al 624 64 51 09.",
  keywords: [
    "electricista barakaldo",
    "electricista cruces",
    "electricista bizkaia",
    "electricista bilbao",
    "electricista euskadi",
    "electricista gipuzkoa",
    "electricista araba",
    "electricista urgente",
    "avería eléctrica",
    "electricista 24 horas",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: business.domain,
    siteName: business.name,
    title: `Electricista en Barakaldo y Euskadi 24h | ${business.name}`,
    description:
      "Electricista urgente 24 horas en Barakaldo, Bilbao y toda Euskadi. Presupuesto sin compromiso.",
  },
  appleWebApp: {
    capable: true,
    title: business.shortName,
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${jakarta.variable} ${sora.variable} h-full antialiased`}>
      <head>
        {/* Autoalojado (public/fonts/remixicon): evita la petición externa a
            cdnjs.cloudflare.com que bloqueaba el render antes de pintar cualquier
            icono. El preload adelanta la descarga del woff2 en paralelo al CSS. */}
        <link
          rel="preload"
          href="/fonts/remixicon/remixicon.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/fonts/remixicon/remixicon.css" />
      </head>
      <body className="flex min-h-full flex-col bg-white">
        <ConsentGate>
          <Analytics />
        </ConsentGate>
        {/* Vercel Web Analytics: no usa cookies ni identificadores persistentes,
            así que no depende del consentimiento como el resto de Analytics. */}
        <VercelAnalytics />
        <LocalBusinessSchema />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
        <CookieConsent />
        <ContactClickNotifier />
      </body>
    </html>
  );
}
