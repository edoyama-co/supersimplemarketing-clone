import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "../LeadCta";

export const metadata: Metadata = {
  title: "See Where You Rank on Google | Super Simple Marketing",
  description:
    "Free: see where your business ranks on Google across your city. No call, no strings.",
};

export default function Rank() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-[520px] mx-auto px-6 py-8">
        <div className="text-center mb-6">
          <Link href="/">
            <Image
              src="/images/logo.png"
              alt="Super Simple Marketing"
              width={180}
              height={90}
              className="h-[70px] w-auto mx-auto mb-6"
              priority
            />
          </Link>
          <h1 className="font-heading font-bold text-[30px] md:text-[38px] text-navy leading-[1.2] mb-3">
            See where you rank on Google.
          </h1>
          <p className="font-body text-[17px] md:text-[19px] text-navy leading-[1.5]">
            Google is the #1 website in the world, and no one googles
            &ldquo;plumber near me&rdquo; for fun. Those are customers ready to
            book. Find out what they see when they search for what you do.
          </p>
        </div>

        <div
          className="bg-white rounded-[10px] p-6"
          style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}
        >
          <LeadForm source="flyer-qr" />
        </div>

        <p className="text-center font-body text-[14px] text-[#8a959b] mt-6">
          We&apos;ll send back a simple map of where you show up across your
          city. Free. No call required.
        </p>

        <p className="text-center font-body text-[13px] text-[#8a959b] mt-8">
          <Link href="/" className="hover:underline">
            supersimplemarketing.net
          </Link>
          {" · "}
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
          {" · "}
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
        </p>
      </div>
    </main>
  );
}
