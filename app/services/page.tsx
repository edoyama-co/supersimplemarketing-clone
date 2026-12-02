import type { Metadata } from "next";
import Image from "next/image";
import { LeadButton, LeadDialog } from "../LeadCta";
import { OFFERS } from "../offers-data";
import { wrap, OrangeButton, Nav, Footer } from "../v3-ui";

/* The full menu, "in the back" (Ed, Dec 2). The homepage leads with less;
   everything SSM does lives here, including Google + Reviews. */

export const metadata: Metadata = {
  title: "Everything I Do | Super Simple Marketing",
  description:
    "The full menu of tune-ups and ongoing marketing help from Ed Oyama in Gardena, California: video, websites, social and Google + reviews.",
};

const ongoing = [
  {
    heading: "Weekly content",
    body: "A video or post every week, made from what's already happening in your business.",
  },
  {
    heading: "Website + Google care",
    body: "Your site and Google listing kept current, so what people find is always true.",
  },
  {
    heading: "Marketing coaching",
    body: "A standing call to pick the next move and keep it moving.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-ssm-cream text-ink min-h-screen">
      <Nav />

      <section className="pt-10 pb-10 md:pt-16 md:pb-14">
        <div className={wrap}>
          <h1 className="font-chunky! font-black text-ink text-[44px] md:text-[72px] leading-[0.95] tracking-[-0.035em] mb-4">
            Everything I do.
          </h1>
          <p className="font-chunky text-ink/85 text-[19px] md:text-[22px] leading-[1.4] max-w-[640px]">
            Not sure where to start? Book a free call and I&apos;ll help you pick
            one. Most people start with their message, then one tune-up.
          </p>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className={wrap}>
          <h2 className="font-chunky! font-black text-ink text-[30px] md:text-[42px] leading-[1] tracking-[-0.025em] mb-8">
            Tune-ups
          </h2>
          <div className="grid sm:grid-cols-2 gap-5 md:gap-6 mb-10">
            {OFFERS.map((o) => (
              <div key={o.heading} className={`${o.bg} rounded-[28px] p-5 md:p-6 grid md:grid-cols-[0.8fr_1fr] gap-5 items-start`}>
                <Image
                  src={o.img}
                  alt={o.alt}
                  width={o.w}
                  height={o.h}
                  className={`w-full aspect-[4/3] md:aspect-[4/5] object-cover ${o.pos} rounded-[18px]`}
                />
                <div>
                  <h3 className="font-chunky! font-black text-ink text-[26px] md:text-[28px] leading-[1] tracking-[-0.02em] mb-2">
                    {o.heading}
                  </h3>
                  <p className="font-chunky font-extrabold text-ink text-[18px] mb-3">{o.price}</p>
                  <p className="font-chunky text-ink/90 text-[16px] md:text-[17px] leading-[1.45]">{o.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <OrangeButton>Book a tune-up on a quick call</OrangeButton>
            <LeadButton className="bg-transparent! hover:bg-ink! text-ink! hover:text-ssm-cream! border-[3px] border-ink font-chunky! font-extrabold! text-[17px]! md:text-[20px]! px-7! py-[13px]! rounded-full!">
              Free: see where you rank on Google
            </LeadButton>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className={wrap}>
          <h2 className="font-chunky! font-black text-ink text-[30px] md:text-[42px] leading-[1] tracking-[-0.025em] mb-3">
            Ongoing work, for a few clients at a time
          </h2>
          <p className="font-chunky text-ink/80 text-[18px] md:text-[20px] leading-[1.45] mb-8 max-w-[680px]">
            No price list here. Most clients start with a tune-up first, and
            if we&apos;re a fit, we talk about what&apos;s next.
          </p>
          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {ongoing.map((g) => (
              <div key={g.heading} className="bg-white rounded-[28px] p-6 md:p-7">
                <h3 className="font-chunky! font-extrabold text-ink text-[22px] md:text-[24px] leading-[1.15] mb-2">{g.heading}</h3>
                <p className="font-chunky text-ink/85 text-[17px] leading-[1.45]">{g.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <LeadDialog />
    </div>
  );
}
