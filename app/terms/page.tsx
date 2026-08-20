import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Super Simple Marketing",
  description:
    "Terms of service and disclaimers for supersimplemarketing.net.",
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-heading font-bold text-[22px] text-navy mt-8 mb-3">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-body text-[17px] text-navy leading-[1.6] mb-4">
      {children}
    </p>
  );
}

export default function Terms() {
  return (
    <main className="max-w-[760px] mx-auto px-6 py-12">
      <Link
        href="/"
        className="font-body text-[15px] text-green hover:underline"
      >
        &larr; Back to home
      </Link>
      <h1 className="font-heading font-bold text-[34px] text-navy mt-4 mb-2">
        Terms of Service
      </h1>
      <p className="font-body text-[14px] text-[#8a959b] mb-8">
        Last updated: August 20, 2026. This page also contains our
        disclaimers.
      </p>

      <H2>Who we are</H2>
      <P>
        This website is operated by Edo Design LLC, a California limited
        liability company doing business as Super Simple Marketing
        (&ldquo;we,&rdquo; &ldquo;us,&rdquo; &ldquo;our&rdquo;). You can reach
        us at ed@edodesign.co.
      </P>

      <H2>Using this site</H2>
      <P>
        By using this site, you agree to these terms. The site and its content
        are provided as is, without warranties of any kind. Content on this
        site belongs to Edo Design LLC and may not be copied for commercial
        use without permission.
      </P>

      <H2>The free ranking report</H2>
      <P>
        Our free ranking report is informational. It is a snapshot based on
        publicly available search data at the time we run it. Search results
        vary by location, device, and time, and third-party data sources can
        contain errors, so we do not guarantee its accuracy or completeness.
      </P>

      <H2>No guaranteed results</H2>
      <P>
        Search rankings are decided by Google and other platforms, not by us.
        We do not promise any specific ranking, number of reviews, calls,
        customers, or revenue. Examples and case studies on this site are
        real, but they are not a promise that your business will get the same
        results.
      </P>

      <H2>How we handle reviews</H2>
      <P>
        We help businesses make it easy for real customers to leave honest
        reviews. We do not write reviews, buy reviews, offer incentives for
        reviews, or filter who gets asked based on how happy they seem. If you
        hire us, we follow the review policies of Google, Yelp, and the other
        platforms involved.
      </P>

      <H2>Paid services</H2>
      <P>
        Paid services are governed by a separate written service agreement
        provided before you buy. If anything in these terms conflicts with
        that agreement, the agreement wins.
      </P>

      <H2>Limitation of liability</H2>
      <P>
        To the fullest extent permitted by law, Edo Design LLC is not liable
        for indirect, incidental, or consequential damages arising from your
        use of this site or the free report. Our total liability for any claim
        related to this site will not exceed one hundred dollars.
      </P>

      <H2>Governing law</H2>
      <P>
        These terms are governed by the laws of the State of California. Any
        disputes will be handled in the courts of Los Angeles County,
        California.
      </P>

      <H2>Changes</H2>
      <P>
        We may update these terms from time to time. The date at the top tells
        you when they last changed. Questions? Email ed@edodesign.co.
      </P>
    </main>
  );
}
