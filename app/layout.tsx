import type { Metadata } from "next";
import { Montserrat, Lato } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Super Simple Marketing | Get Calls From Google",
  description:
    "Local SEO made simple. Google is the #1 website in the world, and we make sure it sends customers to you. Reviews, Google Business Profile, and monthly proof it's working.",
  authors: [{ name: "Ed Oyama" }],
  openGraph: {
    title: "Super Simple Marketing | Get Calls From Google",
    description:
      "Local SEO made simple. Google is the #1 website in the world, and we make sure it sends customers to you. Reviews, Google Business Profile, and monthly proof it's working.",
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
      className={`${montserrat.variable} ${lato.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col font-body text-navy">
        {children}
      </body>
    </html>
  );
}
