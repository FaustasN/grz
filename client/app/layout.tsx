import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { GoogleTagManager } from '@next/third-parties/google';
import { GoogleAnalytics } from '@next/third-parties/google'
import { SITE_URL, SITE_DESCRIPTION, localBusinessJsonLd, webSiteJsonLd } from './lib/seo';

const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Autovaldika – autoservisas Vaidotuose, Vilniuje",
  description: SITE_DESCRIPTION,
  robots: "index, follow",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="lt" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
          <GoogleAnalytics gaId={'G-Z4ZLMNNRDF'} />
         <GoogleTagManager gtmId={'GTM-KHZ67MT8'} /> 
      </head>
      <body className="antialiased bg-white text-gray-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, '\\u003c') }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd()).replace(/</g, '\\u003c') }}
        />
        {children}
      </body>
    </html>
  );
}

