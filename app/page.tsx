import Image from "next/image";
import Link from "next/link";
import { LeadButton, LeadDialog } from "./LeadCta";

const BOOKING_URL = "https://tidycal.com/edoyama/quick-connect";
const WORKSHOP_URL = "https://edoyama.com/next10";

/* v3 look (Dec 2026): cream ground, orange "s" bubble, yellow mascot,
   chunky rounded Figtree, flat color-block cards. Look book:
   ssm-web-3b-mix-cta-photos.jpg */

const wrap = "max-w-[1200px] mx-auto px-5 md:px-8";

function OrangeButton({
  children = "Book a free 15-minute call",
  className = "",
  href = BOOKING_URL,
}: {
  children?: React.ReactNode;
  className?: string;
  href?: string;
}) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-block bg-ssm-orange hover:bg-ssm-orange-hover text-white font-chunky! font-extrabold text-[17px] md:text-[20px] px-7 py-4 rounded-full whitespace-nowrap transition-colors text-center ${className}`}
    >
      {children}
    </Link>
  );
}

function OutlineButton({
  children,
  href,
  className = "",
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-block border-[3px] border-ink text-ink hover:bg-ink hover:text-ssm-cream font-chunky! font-extrabold text-[17px] md:text-[20px] px-7 py-[13px] rounded-full whitespace-nowrap transition-colors text-center ${className}`}
    >
      {children}
    </Link>
  );
}

/* ============================================================
   NAV
   ============================================================ */
function Nav() {
  return (
    <nav className="bg-ssm-cream/95 backdrop-blur sticky top-0 z-50 border-b border-ink/5">
      <div className={`${wrap} py-3 md:py-5 flex items-center justify-between gap-4`}>
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/images/v3/logo-s.png"
            alt=""
            width={96}
            height={96}
            className="h-[42px] w-[42px] md:h-[60px] md:w-[60px]"
            priority
          />
          <span className="font-chunky! font-black text-ink text-[17px] md:text-[24px] leading-[0.95] tracking-[-0.02em]">
            Super Simple
            <br />
            Marketing
          </span>
        </Link>
        <div className="flex items-center gap-4 md:gap-9">
          {[
            ["#offers", "Offers"],
            ["#about", "About"],
            ["#contact", "Contact"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="hidden md:inline text-ink hover:text-ssm-orange font-chunky! font-semibold text-[18px] transition-colors"
            >
              {label}
            </Link>
          ))}
          <OrangeButton className="text-[15px]! md:text-[18px]! px-4! py-[10px]! md:px-6!">
            Book a free call
          </OrangeButton>
        </div>
      </div>
    </nav>
  );
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  return (
    <section className="pt-8 pb-14 md:pt-16 md:pb-24">
      <div className={`${wrap} grid md:grid-cols-[1fr_1.05fr] gap-12 md:gap-14 items-center`}>
        <div>
          <h1 className="font-chunky! font-black text-ink text-[52px] sm:text-[64px] lg:text-[84px] leading-[0.95] tracking-[-0.035em] mb-6">
            Marketing you&apos;ll actually get done.
          </h1>
          <p className="font-chunky! font-medium text-ink/85 text-[20px] md:text-[24px] leading-[1.35] mb-8 max-w-[560px]">
            I help small business owners find the easiest next marketing move,
            and I help them make it happen!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <OrangeButton />
            <OutlineButton href="#offers">See the tune-ups</OutlineButton>
          </div>
        </div>

        <div className="relative mx-3 md:mx-0 mt-6 md:mt-0">
          <div
            className="absolute inset-0 bg-ssm-orange rounded-[28px] rotate-[4deg] translate-x-3 translate-y-4 md:translate-x-6 md:translate-y-6"
            aria-hidden="true"
          />
          <Image
            src="/images/v3/ed-lobby-laughing-closeup.webp"
            alt="Ed Oyama laughing in a lobby"
            width={1200}
            height={900}
            className="relative rounded-[24px] w-full h-auto object-cover"
            priority
          />
          <Image
            src="/images/v3/mascot.png"
            alt=""
            width={294}
            height={305}
            className="absolute -top-12 right-2 md:-top-16 md:right-6 w-[84px] md:w-[124px] h-auto -rotate-6"
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   WORKSHOP (Dec 21)
   ============================================================ */
function Workshop() {
  return (
    <section className="pb-14 md:pb-20">
      <div className={wrap}>
        <div className="bg-ssm-yellow rounded-[28px] px-6 py-7 md:px-10 md:py-9 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex-1">
            <p className="font-chunky! font-bold text-ink/75 text-[14px] md:text-[16px] uppercase tracking-[0.12em] mb-2">
              Live workshop · Mon, Dec 21 · 6:30 PM · Gardena
            </p>
            <h2 className="font-chunky! font-black text-ink text-[30px] md:text-[42px] leading-[1] tracking-[-0.025em] mb-3">
              Messaging That Makes Money
            </h2>
            <p className="font-chunky text-ink text-[17px] md:text-[20px] leading-[1.4] max-w-[680px]">
              You don&apos;t have a marketing problem. You have a messaging
              problem. In 90 minutes at The LAB, you&apos;ll work out who your
              best customers are and what to say to them. $97.
            </p>
          </div>
          <Link
            href={WORKSHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-center inline-block bg-ink hover:bg-black text-ssm-cream font-chunky! font-extrabold text-[17px] md:text-[20px] px-7 py-4 rounded-full transition-colors"
          >
            Save my seat
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   OFFERS: front-door tune-ups as color-block cards
   ============================================================ */
function Offers() {
  const offers = [
    {
      heading: "Content in an Hour",
      price: "$250",
      body: "One hour on camera at The LAB in Gardena, with me asking the questions. You leave with 5 to 10 short videos, two longer ones, and the full recording.",
      bg: "bg-ssm-orange",
      img: "/images/v3/ed-studio.webp",
      alt: "Ed at his desk with a camera light",
      w: 480,
      h: 640,
      pos: "object-center",
    },
    {
      heading: "Website Tune-Up",
      price: "$149",
      body: "An oil change and a detail for your website. I check it on a phone, fix what's stale (hours, photos, broken links, the first line people read) and send you a short list of what's next.",
      bg: "bg-ssm-yellow",
      img: "/images/v3/ed-mezzanine-casual-lean.webp",
      alt: "Ed leaning on a mezzanine railing",
      w: 1200,
      h: 900,
      pos: "object-center",
    },
    {
      heading: "Social Tune-Up",
      price: "$99",
      body: "Same idea for Instagram, Facebook or LinkedIn. Your bio, photo, banner and link get freshened up, plus a pinned post that says what you do and three post ideas for this week.",
      bg: "bg-ssm-sky",
      img: "/images/v3/ed-meshworkshop.webp",
      alt: "Ed taking a selfie with a workshop crowd",
      w: 2048,
      h: 1536,
      pos: "object-left",
    },
    {
      heading: "Google + Reviews",
      price: "$99 setup, then $29/mo",
      body: "Your Google listing tuned up, a review link and QR code your happy customers can use in 20 seconds, and one email a month showing where you rank.",
      bg: "bg-white",
      img: "/images/v3/ed-speaking.webp",
      alt: "Ed teaching a room of small business owners",
      w: 2048,
      h: 1536,
      pos: "object-center",
    },
  ];
  return (
    <section id="offers" className="py-14 md:py-20 scroll-mt-24">
      <div className={wrap}>
        <div className="mb-10 md:mb-12 max-w-[760px]">
          <h2 className="font-chunky! font-black text-ink text-[36px] sm:text-[40px] md:text-[60px] leading-[0.98] tracking-[-0.03em] mb-3">
            Start with a tune-up.
          </h2>
          <p className="font-chunky text-ink/80 text-[19px] md:text-[22px] leading-[1.4]">
            Small, fixed-price jobs. You see how I work, and I learn your
            business.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-10">
          {offers.map((o) => (
            <div
              key={o.heading}
              className={`${o.bg} rounded-[28px] p-5 md:p-6 flex flex-col`}
            >
              <Image
                src={o.img}
                alt={o.alt}
                width={o.w}
                height={o.h}
                className={`w-full aspect-[4/3] sm:aspect-[4/5] object-cover ${o.pos} rounded-[18px] mb-5`}
              />
              <h3 className="font-chunky! font-black text-ink text-[28px] lg:text-[27px] xl:text-[30px] leading-[1] tracking-[-0.02em] mb-2">
                {o.heading}
              </h3>
              <p className="font-chunky! font-extrabold text-ink text-[18px] mb-3">
                {o.price}
              </p>
              <p className="font-chunky text-ink/90 text-[16px] md:text-[17px] leading-[1.45]">
                {o.body}
              </p>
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
  );
}

/* ============================================================
   HOW IT WORKS (front door -> selective ongoing work)
   ============================================================ */
function HowItWorks() {
  const steps = [
    {
      img: "/images/v3/step-1.png",
      w: 170,
      h: 148,
      heading: "1. Book a free call",
      desc: "15 minutes. Tell me what you've tried and where it's stuck. I'll ask a few questions. No pitch.",
    },
    {
      img: "/images/v3/step-2.png",
      w: 168,
      h: 144,
      heading: "2. Start with a tune-up",
      desc: "One small fix, done this week.",
    },
    {
      img: "/images/v3/step-3.png",
      w: 120,
      h: 148,
      heading: "3. Keep going, if it fits",
      desc: "I take on a handful of ongoing clients: weekly content, website and Google care, or marketing coaching. If we're a fit, we talk about what's next.",
    },
  ];
  return (
    <section className="py-14 md:py-20">
      <div className={wrap}>
        <h2 className="font-chunky! font-black text-ink text-[40px] md:text-[56px] leading-[1] tracking-[-0.03em] text-center mb-12">
          How it works
        </h2>
        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {steps.map((s) => (
            <div key={s.heading}>
              <div className="h-[120px] md:h-[140px] flex items-end justify-center mb-5">
                <Image
                  src={s.img}
                  alt=""
                  width={s.w}
                  height={s.h}
                  className="h-full w-auto"
                />
              </div>
              <h3 className="font-chunky! font-extrabold text-ink text-[24px] md:text-[27px] leading-[1.15] mb-2">
                {s.heading}
              </h3>
              <p className="font-chunky text-ink/85 text-[17px] md:text-[19px] leading-[1.45]">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ABOUT + PROOF
   ============================================================ */
function AboutSection() {
  const proof = [
    {
      lead: "I run my own newsletter, What's New Torrance.",
      rest: "I started it this fall. It has over 300 readers, plus a Santa Float map families use to find the sleigh.",
    },
    {
      lead: "I serve about 60 churches in Ohio",
      rest: "with websites, Google and video, so a newcomer can see what Sunday looks like before they walk in.",
    },
    {
      lead: "A home dog groomer",
      rest: "in Rancho Santa Margarita went to the top 3 on Google in under two months, and she's still there.",
    },
  ];
  return (
    <section id="about" className="py-14 md:py-20 scroll-mt-24">
      <div className={`${wrap} grid md:grid-cols-[0.9fr_1.1fr] gap-10 md:gap-16 items-center`}>
        <div className="relative mx-3 md:mx-0">
          <div className="relative">
            <div
              className="absolute inset-0 bg-ssm-sky rounded-[28px] -rotate-[3deg] -translate-x-3 translate-y-4"
              aria-hidden="true"
            />
            <Image
              src="/images/ed-headshot.jpeg"
              alt="Ed Oyama"
              width={500}
              height={500}
              className="relative rounded-[24px] w-full h-auto"
            />
          </div>
          <div className="relative mt-8">
            <p className="font-chunky! font-extrabold text-ink text-[22px]">
              Ed Oyama
            </p>
            <p className="font-chunky text-ink/80 text-[17px]">
              Marketing Coach, Gardena, California
            </p>
            <p className="font-chunky text-ink/70 text-[15px] mt-1">
              Certified Business Made Simple Coach · Small Business Flight Plan
              Certified Coach
            </p>
          </div>
        </div>
        <div>
          <h2 className="font-chunky! font-black text-ink text-[40px] md:text-[56px] leading-[1] tracking-[-0.03em] mb-8">
            Does it actually work?
          </h2>
          <div className="space-y-5 mb-8">
            {proof.map((p) => (
              <p
                key={p.lead}
                className="font-chunky text-ink text-[19px] md:text-[21px] leading-[1.45] pl-5 border-l-[6px] border-ssm-orange"
              >
                <strong className="font-extrabold">{p.lead}</strong> {p.rest}
              </p>
            ))}
          </div>
          <p className="font-chunky text-ink/80 text-[17px] md:text-[18px] leading-[1.45] mb-8">
            My business coaching lives at{" "}
            <Link href="https://edoyama.com" className="underline decoration-2 underline-offset-2 hover:text-ssm-orange">
              edoyama.com
            </Link>
            . This site is where I do the marketing work with you.
          </p>
          <OrangeButton />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   LOGOS BAR
   ============================================================ */
function LogosBar() {
  const clients = [
    { src: "/images/client-1.png", alt: "Kiwanis International" },
    { src: "/images/client-2.jpeg", alt: "Palos Verdes Peninsula Chamber of Commerce" },
    { src: "/images/client-3.png", alt: "Bravecore" },
    { src: "/images/client-4.png", alt: "Asian Business Association Inland Empire" },
    { src: "/images/client-5.jpeg", alt: "Palos Verdes Peninsula Association of Realtors" },
  ];
  return (
    <section className="pb-14 md:pb-20">
      <div className={wrap}>
        <p className="font-chunky! font-bold text-ink/70 text-[15px] md:text-[17px] uppercase tracking-[0.1em] text-center mb-5">
          A few of the businesses and organizations I&apos;ve worked with
        </p>
        <div className="bg-white rounded-[28px] flex flex-wrap items-center justify-center gap-6 md:gap-10 px-6 py-6">
          {clients.map((c) => (
            <Image
              key={c.src}
              src={c.src}
              alt={c.alt}
              width={150}
              height={125}
              className="h-[52px] md:h-[84px] w-auto object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CHURCHES + CLOSING CTA
   ============================================================ */
function CtaSection() {
  return (
    <section id="contact" className="pb-16 md:pb-24 scroll-mt-24">
      <div className={`${wrap} grid md:grid-cols-2 gap-5 md:gap-6`}>
        <div className="bg-ssm-sky rounded-[28px] p-7 md:p-10">
          <h2 className="font-chunky! font-black text-ink text-[32px] md:text-[42px] leading-[1] tracking-[-0.025em] mb-5">
            Churches and nonprofits
          </h2>
          <p className="font-chunky text-ink text-[18px] md:text-[20px] leading-[1.5] mb-4">
            I&apos;ll tell you what the work normally costs. Then you pay what
            you want. If I have room, I&apos;ll take the job.
          </p>
          <p className="font-chunky text-ink text-[18px] md:text-[20px] leading-[1.5]">
            Someone coming back to church after years away will google you
            first. I help make sure what they find feels like a welcome.
          </p>
        </div>
        <div className="bg-ssm-orange rounded-[28px] p-7 md:p-10 text-white">
          <h2 className="font-chunky! font-black text-[32px] md:text-[42px] leading-[1] tracking-[-0.025em] mb-5">
            What would you fix first?
          </h2>
          <p className="font-chunky text-[18px] md:text-[20px] leading-[1.5] mb-7">
            Tell me on a free 15-minute call. If I&apos;m not the right fit,
            I&apos;ll point you to someone who is.
          </p>
          <Link
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-ssm-cream hover:bg-white text-ink font-chunky! font-extrabold text-[17px] md:text-[20px] px-7 py-4 rounded-full transition-colors"
          >
            Book a free 15-minute call
          </Link>
          <p className="font-chunky text-[15px] md:text-[16px] mt-7 text-white/90">
            Need a brand-new website or app? That&apos;s my studio,{" "}
            <Link href="https://edodesign.co" className="underline decoration-2 underline-offset-2 hover:text-ink">
              Edo Design Co.
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const socials = [
    { icon: "/images/social-fb.png", url: "https://www.facebook.com/supersimplemarketing.net", alt: "Facebook" },
    { icon: "/images/social-yt.png", url: "https://www.youtube.com/@itsedoyama", alt: "YouTube" },
    { icon: "/images/social-li.png", url: "https://www.linkedin.com/in/edoyama/", alt: "LinkedIn" },
  ];
  const links = [
    ["#offers", "Offers"],
    ["#about", "About"],
    ["#contact", "Contact"],
    ["/terms", "Terms of Service"],
    ["/privacy", "Privacy Policy"],
  ];
  return (
    <footer className="bg-ink text-ssm-cream">
      <div className={`${wrap} py-12 md:py-14 grid md:grid-cols-[1.3fr_1fr] gap-10`}>
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/images/v3/logo-s.png" alt="" width={96} height={96} className="h-[48px] w-[48px]" />
            <span className="font-chunky! font-black text-[22px] leading-[0.95] tracking-[-0.02em]">
              Super Simple
              <br />
              Marketing
            </span>
          </div>
          <p className="font-chunky text-[18px] md:text-[20px] text-ssm-cream/90 max-w-[460px]">
            Local marketing coach in Gardena, California. Ed Oyama&apos;s
            coaching and content work for small businesses, churches and
            nonprofits.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="font-chunky! font-semibold text-[18px] hover:text-ssm-yellow w-fit">
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className={`${wrap} pb-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6`}>
        <p className="text-white/50 text-[13px] font-chunky">
          Copyright 2026 | Super Simple Marketing | All Rights Reserved
        </p>
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <Link key={s.alt} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.alt}>
              <Image src={s.icon} alt={s.alt} width={30} height={30} className="h-[30px] w-auto" />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function Home() {
  return (
    <div className="ssm-v3 bg-ssm-cream text-ink">
      <Nav />
      <Hero />
      <Workshop />
      <Offers />
      <HowItWorks />
      <AboutSection />
      <LogosBar />
      <CtaSection />
      <Footer />
      <LeadDialog />
    </div>
  );
}
