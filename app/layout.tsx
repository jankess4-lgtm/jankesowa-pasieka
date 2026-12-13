// Fixed 404 - correct App Router structure
// Recreated layout, page, globals from scratch with full Jankesowa Pasieka content (hero, products, about, contact) + Navbar/Footer
import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/next";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleAdsScripts from "@/components/GoogleAdsScripts";
import CookieBanner from "@/components/CookieBanner";
import AdsClickIdCapture from "@/components/AdsClickIdCapture";
import TrafficSourceCapture from "@/components/TrafficSourceCapture";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";
import { organizationJsonLd, jsonLdString } from "@/lib/structured-data";

// Nagłówki: Fraunces (ciepła, redakcyjna antykwa). Tekst: DM Sans.
const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jankesowapasieka.pl"),
  title: {
    default: "Jankesowa Pasieka – miód prosto z pasieki | Toruń, Bydgoszcz, Świecie",
    template: "%s | Jankesowa Pasieka",
  },
  description: "Naturalny miód prosto z pasieki w Topolnie (gm. Pruszcz) na Kujawach: miód akacjowy, wielokwiatowy, rzepakowo-mniszkowy i plastry miodu. Bez pasteryzacji. Wysyłka w całej Polsce, odbiór osobisty w Topolnie, w Bydgoszczy i w Świeciu.",
  verification: { google: "xtNvLvCc66eNeXbXfqZvpFHdRVKvTArgEnvOWCqma-Q" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://jankesowapasieka.pl",
    siteName: "Jankesowa Pasieka",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Ule Jankesowej Pasieki w Topolnie" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
  icons: {
    // Małe pliki zamiast 1,9 MB logo.png wczytywanego kilka razy jako favicon.
    icon: [
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${dmSans.variable} ${fraunces.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(organizationJsonLd),
          }}
        />
        <script
          id="google-consent-default"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('set', 'url_passthrough', true);
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'denied',
                wait_for_update: 500
              });
              try {
                var c = localStorage.getItem('${CONSENT_STORAGE_KEY}');
                if (c === 'granted') {
                  gtag('consent', 'update', {
                    ad_storage: 'granted',
                    ad_user_data: 'granted',
                    ad_personalization: 'granted',
                    analytics_storage: 'granted'
                  });
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#fbf7f0] text-[#1F2937] antialiased">
        <GoogleAdsScripts />
        <AdsClickIdCapture />
        <TrafficSourceCapture />
        <AnnouncementBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster
          position="top-center"
          richColors
          closeButton
          offset={{ top: 112 }}
          mobileOffset={{ top: 112, left: 16, right: 16, bottom: 16 }}
        />
        <Analytics />
        <CookieBanner />
      </body>
    </html>
  );
}
