import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { wrap, Nav, Footer } from "../v3-ui";
import { DownloadButton } from "./DownloadButton";

/* Freebie page, Dec 12 2026: the "Score your message in five minutes" sheet.
   Meta comment auto-replies (MESSAGE / SCORECARD) send people here.
   /scorecard redirects here (next.config.ts). The GA4 tag is loaded on this
   page only, because the root layout on main doesn't carry it yet. If the tag
   moves into app/layout.tsx, delete the two <Script> tags below. */

const PREVIEW = "/message/score-your-message-preview.png";
const GA_ID = "G-8PJ8L3SC35";

export const metadata: Metadata = {
  title: "Score your message in five minutes | Super Simple Marketing",
  description:
    "A free one-page sheet from Ed Oyama. Twelve boxes, five minutes, and you'll know what to fix in how you explain what you do.",
  openGraph: {
    title: "Score your message in five minutes",
    description: "A free one-page sheet from Ed Oyama. Twelve boxes, five minutes.",
    type: "website",
    url: "https://supersimplemarketing.net/message",
    images: [
      {
        url: `https://supersimplemarketing.net${PREVIEW}`,
        width: 850,
        height: 1100,
        alt: "The Score your message in five minutes sheet",
      },
    ],
  },
};

export default function MessagePage() {
  return (
    <div className="ssm-v3 bg-ssm-cream text-ink min-h-screen">
      <style>{`.ssm-v3 { text-wrap: pretty; } .ssm-v3 :is(h1,h2,h3) { text-wrap: balance; }`}</style>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-message" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
      <Nav />
      <section className="pt-6 pb-16 md:pt-16 md:pb-24">
        <div className={`${wrap} grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-16 items-center`}>
          <div>
            <h1 className="font-chunky! font-black text-ink text-[38px] sm:text-[52px] lg:text-[64px] leading-[0.98] tracking-[-0.035em] mb-5 md:mb-7">
              Score your message in five minutes
            </h1>
            <p className="font-chunky! font-medium text-ink/85 text-[18px] md:text-[22px] leading-[1.4] mb-6 md:mb-8 max-w-[540px]">
              This is the sheet from my Donald Miller story. Write down how you
              answer &ldquo;what do you do?&rdquo;, check the boxes that are
              true, and you&apos;ll have your score in five minutes.
            </p>
            <DownloadButton className="w-full sm:w-auto" />
            <p className="font-chunky text-ink/75 text-[16px] md:text-[18px] leading-[1.5] mt-8 max-w-[540px]">
              Want help with yours? Come to my workshop, Messaging That Makes
              Money, Monday, Dec 21 at 6:00 PM at The Lab in Gardena.{" "}
              <Link href="/messaging" className="font-bold text-ssm-orange underline underline-offset-4">
                Get the details
              </Link>
            </p>
          </div>

          <a href="/message/score-your-message.pdf" className="relative mx-3 md:mx-0 block">
            <div
              className="absolute inset-0 bg-ssm-orange rounded-[22px] rotate-[3deg] translate-x-3 translate-y-3 md:translate-x-5 md:translate-y-5"
              aria-hidden="true"
            />
            <Image
              src={PREVIEW}
              alt="The one-page sheet: twelve checkboxes in three sections, customer as hero, clear language, and a call to action, with a score out of 12"
              width={850}
              height={1100}
              sizes="(min-width: 768px) 460px, 100vw"
              className="relative rounded-[18px] w-full h-auto bg-white shadow-sm"
              priority
            />
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
}
