import type { Metadata } from "next";
import Image from "next/image";
import { wrap, OrangeButton, Nav, Footer } from "../v3-ui";

/* Church social media landing page (Ed, Dec 3 2026: "put church social media
   on its own page. that's probably the best google search for me").
   Done-for-you voice: the church hands the work off. A human (the pastor)
   picks which moments matter; I do the cutting. */

export const metadata: Metadata = {
  title: "Church Social Media Help | Super Simple Marketing",
  description:
    "Church social media, video, websites and Google listings, done for you by Ed Oyama in Gardena, California. Your pastor picks the moments; I handle the rest.",
  alternates: { canonical: "https://supersimplemarketing.net/church-social-media" },
};

const pains = [
  {
    head: "One volunteer does it all.",
    body: "And they're tired. Posts go quiet for weeks, then come back in a rush.",
  },
  {
    head: "It's all announcements.",
    body: "Potluck, parking, sign-up sheet. Your people scroll right past. (So does everyone else.)",
  },
  {
    head: "Visitors can't picture it.",
    body: "Where do I park? What do I wear? Is it okay that I haven't been in years?",
  },
];

const work = [
  {
    dot: "bg-ssm-orange",
    head: "Sunday, all week long.",
    body: "Your pastor picks the moments that mattered. I cut them into short videos and posts for the week.",
  },
  {
    dot: "bg-ssm-sky",
    head: "Found on Google.",
    body: "Your Google listing is current, with real photos, service times, and directions to the right door.",
  },
  {
    dot: "bg-white",
    head: "A website that welcomes.",
    body: "Built for the stranger who found you first. Welcome mat, not members' lounge.",
  },
];

export default function ChurchSocialMediaPage() {
  return (
    <div className="bg-ssm-cream text-ink min-h-screen">
      <Nav />

      <section className="pt-10 pb-12 md:pt-16 md:pb-16">
        <div className={`${wrap} grid md:grid-cols-[1.1fr_0.9fr] gap-8 md:gap-12 items-center`}>
          <div>
            <h1 className="font-chunky! font-black text-ink text-[44px] md:text-[68px] leading-[0.95] tracking-[-0.035em] mb-5">
              Church social media, done for you.
            </h1>
            <p className="font-chunky! font-medium text-ink/85 text-[20px] md:text-[23px] leading-[1.4] mb-8 max-w-[560px]">
              Your pastor picks what matters. I turn it into posts, videos, and
              a Google listing that helps new people walk through your door.
            </p>
            <OrangeButton>Book a free 15-minute call</OrangeButton>
          </div>
          <Image
            src="/images/v3/ed-speaking.webp"
            alt="Ed Oyama teaching a room"
            width={2048}
            height={1536}
            className="w-full rounded-[28px] object-cover aspect-[4/5]"
            priority
          />
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className={wrap}>
          <div className="bg-navy text-white rounded-[28px] px-6 py-10 md:px-12 md:py-14">
            <h2 className="font-chunky! font-black text-[32px] md:text-[48px] leading-[1.04] tracking-[-0.025em] mb-12 text-center">
              Sound familiar?
            </h2>
            <ul className="grid md:grid-cols-3 gap-7 md:gap-10">
              {pains.map((p) => (
                <li key={p.head} className="flex gap-4 items-start">
                  <span className="text-ssm-orange text-[30px] font-black leading-none pt-1" aria-hidden="true">✕</span>
                  <div>
                    <h3 className="font-chunky! font-extrabold text-white text-[24px] md:text-[26px] leading-[1.12] mb-2">{p.head}</h3>
                    <p className="font-chunky text-white/80 text-[18px] md:text-[19px] leading-[1.45]">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className={wrap}>
          <div className="bg-ssm-yellow rounded-[28px] px-6 py-10 md:px-12 md:py-14">
            <h2 className="font-chunky! font-black text-ink text-[32px] md:text-[48px] leading-[1.04] tracking-[-0.025em] mb-12 text-center">
              Here&apos;s what I handle:
            </h2>
            <div className="grid md:grid-cols-3 gap-7 md:gap-10">
              {work.map((w) => (
                <div key={w.head} className="flex gap-4 items-start">
                  <span className={`block w-7 h-7 shrink-0 rounded-full mt-1 ${w.dot}`} aria-hidden="true" />
                  <div>
                    <h3 className="font-chunky! font-extrabold text-ink text-[24px] md:text-[26px] leading-[1.12] mb-2">{w.head}</h3>
                    <p className="font-chunky text-ink/75 text-[18px] md:text-[19px] leading-[1.45]">{w.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className={`${wrap} max-w-[820px]!`}>
          <h2 className="font-chunky! font-black text-ink text-[32px] md:text-[44px] leading-[1.04] tracking-[-0.025em] mb-6">
            Why it matters
          </h2>
          <p className="font-chunky text-ink/85 text-[19px] md:text-[21px] leading-[1.55] mb-5">
            Someone coming back to church after years away will google you
            first. Some of them are carrying hurt. If they can see inside before
            they come, where to walk in, where the coffee is, who&apos;ll say
            hello, the first step gets a lot smaller.
          </p>
          <p className="font-chunky text-ink/85 text-[19px] md:text-[21px] leading-[1.55]">
            I serve a whole district of churches in Ohio this way: websites,
            Google listings, social media, and video. The pastors stay in
            charge of what gets said. I make sure people see it.
          </p>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className={wrap}>
          <div className="bg-ssm-orange rounded-[28px] p-7 md:p-12 text-white text-center">
            <h2 className="font-chunky! font-black text-[32px] md:text-[46px] leading-[1] tracking-[-0.025em] mb-4">
              What would help your church first?
            </h2>
            <p className="font-chunky text-[18px] md:text-[21px] leading-[1.5] mb-7 max-w-[560px] mx-auto">
              Tell me on a free 15-minute call. If I&apos;m not the right fit,
              I&apos;ll point you to someone who is.
            </p>
            <OrangeButton className="bg-ssm-cream! hover:bg-white! text-ink!">Book a free 15-minute call</OrangeButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
