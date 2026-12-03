import type { Metadata } from "next";
import { Montserrat, Lato, Figtree } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Super Simple Marketing | Boutique Marketing Agency, Gardena CA",
  description:
    "Ed Oyama's boutique marketing agency in Gardena, California. Websites, social, video and Google for small businesses, churches and nonprofits.",
  authors: [{ name: "Ed Oyama" }],
  openGraph: {
    title: "Super Simple Marketing | Boutique Marketing Agency, Gardena CA",
    description:
      "Ed Oyama's boutique marketing agency in Gardena, California. Websites, social, video and Google for small businesses, churches and nonprofits.",
    type: "website",
    images: ["/images/ed-headshot.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${lato.variable} ${figtree.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col font-body text-navy">
        {children}
        {/* GA4: supersimplemarketing.net, property 567039936 (Super Simple Marketing account) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-8PJ8L3SC35"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-8PJ8L3SC35');`}
        </Script>
      </body>
    </html>
  );
}
