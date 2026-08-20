import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Super Simple Marketing",
  description: "Privacy policy for supersimplemarketing.net.",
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

export default function Privacy() {
  return (
    <main className="max-w-[760px] mx-auto px-6 py-12">
      <Link
        href="/"
        className="font-body text-[15px] text-green hover:underline"
      >
        &larr; Back to home
      </Link>
      <h1 className="font-heading font-bold text-[34px] text-navy mt-4 mb-2">
        Privacy Policy
      </h1>
      <p className="font-body text-[14px] text-[#8a959b] mb-8">
        Last updated: August 20, 2026
      </p>

      <H2>The short version</H2>
      <P>
        We collect what you type into our form so we can send you what you
        asked for. We do not sell your information, and we do not send spam.
      </P>

      <H2>What we collect</H2>
      <P>
        When you request a free ranking report, we collect what you submit:
        your name, business name, email, and optionally your phone number and
        website. Our hosting provider (Vercel) also keeps standard server
        logs, such as IP addresses, to run the site securely.
      </P>

      <H2>How we use it</H2>
      <P>
        We use your information to prepare your report, send it to you, and
        follow up about it. If you become a client, we use it to provide the
        service. The report itself is built from publicly available search
        data about your business.
      </P>

      <H2>What we share</H2>
      <P>
        We do not sell or rent your personal information. We share it only
        with the service providers we use to run this site and deliver
        messages (such as hosting and internal notifications), and only for
        that purpose.
      </P>

      <H2>Cookies</H2>
      <P>
        This site does not set advertising or tracking cookies of its own.
      </P>

      <H2>Your choices and rights</H2>
      <P>
        You can ask us at any time what information we have about you, ask us
        to correct it, or ask us to delete it. California residents have these
        rights under the CCPA. Email ed@edodesign.co and we will take care of
        it.
      </P>

      <H2>Children</H2>
      <P>
        This site is for business owners and is not directed at children under
        16. We do not knowingly collect information from them.
      </P>

      <H2>Changes and contact</H2>
      <P>
        If this policy changes, we will update the date at the top. Questions
        or requests: ed@edodesign.co, or write to Edo Design LLC, Torrance,
        California.
      </P>
    </main>
  );
}
