import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { SITE_URL, og } from "@/lib";
import { DemoBand, Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap", preload: false });
const grotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], variable: "--font-grotesk", display: "swap" });

const title = "Mașini rulate verificate în Tecuci | DriveLine Auto (demo)";
const description = "Parc auto în Tecuci pentru județul Galați: mașini rulate verificate tehnic, cu istoric și acte în regulă. Test drive, rate, buy-back. Site demonstrativ, firmă fictivă.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: { default: title, template: "%s | DriveLine Auto Tecuci (demo)" },
  description,
  keywords: ["mașini rulate Tecuci", "parc auto Tecuci", "mașini second hand Galați", "autoturisme rulate în rate", "buy-back auto Tecuci"],
  alternates: { canonical: "./" },
  openGraph: og(title, description, "./"),
  twitter: { card: "summary_large_image", title, description, images: ["og.jpg"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#1a1d21", colorScheme: "light" };

// schema.org cu datele FICTIVE ale firmei demonstrative.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  name: site.nume,
  description: "Site demonstrativ realizat de Manotek pentru o firmă fictivă. " + site.descriere,
  url: SITE_URL + "/",
  image: SITE_URL + "/og.jpg",
  logo: SITE_URL + "/icon.svg",
  telephone: site.telefon.afisat,
  email: site.email,
  priceRange: "€€",
  address: { "@type": "PostalAddress", streetAddress: site.adresa.strada, addressLocality: site.adresa.localitate, addressRegion: site.adresa.judet, addressCountry: site.adresa.tara },
  geo: { "@type": "GeoCoordinates", latitude: site.harta.lat, longitude: site.harta.lng },
  areaServed: [{ "@type": "City", name: "Tecuci" }, { "@type": "AdministrativeArea", name: "Județul Galați" }],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${inter.variable} ${grotesk.variable}`}>
      <body className="font-sans antialiased">
        <a href="#continut" className="skip">Sari la conținut</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <DemoBand />
          <Header />
          <main id="continut" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <MobileBar />
        </Providers>
      </body>
    </html>
  );
}
