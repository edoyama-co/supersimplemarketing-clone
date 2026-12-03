import Image from "next/image";
import Link from "next/link";
import { OFFERS } from "./offers-data";
import {
  BOOKING_URL,
  WORKSHOP_URL,
  wrap,
  OrangeButton,
  OutlineButton,
  Nav,
  Footer,
} from "./v3-ui";

/* v3 look (Dec 2026): cream ground, orange "s" bubble, yellow mascot,
   chunky rounded Figtree, flat color-block cards. Look book:
   ssm-web-3b-mix-cta-photos.jpg */


/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  return (
    <section className="pt-8 pb-14 md:pt-16 md:pb-24">
      <div className={`${wrap} grid md:grid-cols-[1fr_1.05fr] gap-12 md:gap-14 items-center`}>
        <div>
          <h1 className="font-chunky! font-black text-ink text-[52px] sm:text-[64px] lg:text-[84px] leading-[0.95] tracking-[-0.035em] mb-6">
            Marketing that simply works.
          </h1>
          <p className="font-chunky! font-medium text-ink/85 text-[20px] md:text-[24px] leading-[1.35] mb-8 max-w-[560px]">
            I help small business owners find the easiest next marketing move
            that will bring them the most new business, and I help them make it
            happen!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <OrangeButton />
            <OutlineButton href="#services">See starter services</OutlineButton>
          </div>
        </div>

        <div className="relative mx-3 md:mx-0 mt-6 md:mt-0">
          <div
            className="absolute inset-0 bg-ssm-orange rounded-[28px] rotate-[4deg] translate-x-3 translate-y-4 md:translate-x-6 md:translate-y-6"
            aria-hidden="true"
          />
          <Image
            src="/images/v3/ed-lobby-flash.webp"
            alt="Ed Oyama laughing in a lobby"
            width={1600}
            height={1200}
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

function LogoStrip() {
  // Monochrome logos, sized by area (not height) so wide wordmarks and square badges look equal.
  const logos = [
    { src: "/images/logos/kiwanis.png", alt: "Kiwanis International", w: 188, h: 34 },
    { src: "/images/logos/nco.png", alt: "North Central Ohio Church of the Nazarene", w: 240, h: 28 },
    { src: "/images/logos/ucla.png", alt: "UCLA Career Center", w: 140, h: 46 },
    { src: "/images/logos/biola.png", alt: "Biola University", w: 139, h: 46 },
    { src: "/images/logos/pvld.png", alt: "Palos Verdes Library District", w: 159, h: 40 },
    { src: "/images/logos/north-high.png", alt: "North High School", w: 165, h: 39 },
    { src: "/images/logos/rotary.png", alt: "Rotary Club of Los Alamitos", w: 138, h: 52 },
    { src: "/images/logos/vistage.png", alt: "Vistage", w: 182, h: 35 },
    { src: "/images/logos/pv-chamber.png", alt: "Palos Verdes Peninsula Chamber of Commerce", w: 82, h: 79 },
    { src: "/images/logos/the-lab.png", alt: "The Lab", w: 141, h: 46 },
    { src: "/images/logos/bravecore.png", alt: "Bravecore", w: 140, h: 46 },
    { src: "/images/logos/zden.png", alt: "zDen", w: 115, h: 56 },
    { src: "/images/logos/abaie.png", alt: "Asian Business Association Inland Empire", w: 81, h: 78 },
    { src: "/images/logos/exit-hours.png", alt: "Exit Hours", w: 136, h: 47 },
    { src: "/images/logos/pvpar.png", alt: "Palos Verdes Peninsula Association of Realtors", w: 144, h: 44 },
    { src: "/images/logos/crossfit-provoke.png", alt: "CrossFit Provoke", w: 86, h: 75 },
    { src: "/images/logos/bhhs.png", alt: "Berkshire Hathaway HomeServices", w: 127, h: 50 },
    { src: "/images/logos/top-tyr.png", alt: "Top Tyr Training", w: 111, h: 57 },
    { src: "/images/logos/centenary.png", alt: "Centenary United Methodist Church", w: 161, h: 40 },
    { src: "/images/logos/bci.png", alt: "Build Change Impact", w: 161, h: 40 },
    { src: "/images/logos/stroll.png", alt: "Stroll Magazine", w: 170, h: 38 },
  ];
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <li key={l.src} className="px-7 md:px-10 flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.src} alt={hidden ? "" : l.alt} width={l.w} height={l.h} style={{ width: l.w, height: l.h }} className="opacity-70 max-w-none" loading="lazy" />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="pb-14 md:pb-20">
      <div className={wrap}>
        <p className="font-chunky! font-bold text-ink/70 text-[15px] md:text-[17px] uppercase tracking-[0.1em] text-center mb-5">
          Places I&apos;ve worked with and spoken at (logo version)
        </p>
        <div className="bg-white rounded-[28px] overflow-hidden py-7 md:py-9">
          <div className="ssm-marquee-wrap overflow-hidden">
            <div className="ssm-marquee flex w-max" style={{ animationDuration: "80s" }}>
              {row(false)}
              {row(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   OFFERS: front-door tune-ups as color-block cards
   ============================================================ */
function Offers() {
  const offers = OFFERS.filter((o) => o.homepage);
  return (
    <section id="services" className="pb-14 md:pb-20 scroll-mt-24">
      <div className={wrap}>
        <div className="mb-10 md:mb-12 max-w-[760px]">
          <h2 className="font-chunky! font-black text-ink text-[36px] sm:text-[40px] md:text-[60px] leading-[0.98] tracking-[-0.03em] mb-3">
            Starter services
          </h2>
          <p className="font-chunky text-ink/80 text-[19px] md:text-[22px] leading-[1.4]">
            Don&apos;t know where to start? Here are a few popular options.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-10">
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
          <Link
            href="/services"
            className="font-chunky! font-extrabold text-ink text-[18px] underline decoration-[3px] decoration-ssm-orange underline-offset-4 hover:text-ssm-orange"
          >
            See everything I do
          </Link>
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
      heading: "1. Fix your message",
      desc: "Say what you do in one line a customer gets right away. Start at my live workshop, or on a free 15-minute call.",
    },
    {
      img: "/images/v3/step-2.png",
      w: 168,
      h: 144,
      heading: "2. Put it to work",
      desc: "One tune-up, done this week: your homepage, your socials, or an hour of video.",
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
  // Verbatim from Google reviews (checked on the listing Dec 2, 2026)
  const quotes = [
    { q: "He's super approachable, friendly, and makes marketing not so scary for this business owner who hates marketing haha.", who: "Cara Martinez" },
    { q: "I've learned more from Ed in two coaching calls than I ever did by watching countless YouTube videos on how to excel in different avenues of marketing.", who: "Pat DiMeo" },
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
              Agency Founder, Los Angeles, CA
            </p>
          </div>
        </div>
        <div>
          <h2 className="font-chunky! font-black text-ink text-[40px] md:text-[56px] leading-[1] tracking-[-0.03em] mb-6">
            I keep it simple.
          </h2>
          <p className="font-chunky text-ink/85 text-[19px] md:text-[21px] leading-[1.5] mb-8 max-w-[38ch]">
            When you run the whole business yourself, marketing feels like one
            more technical thing you don&apos;t have time to learn. I&apos;ve
            run mine solo for five years, so I get it. Simple is what gets done.
          </p>
          <p className="font-chunky font-extrabold text-ink text-[17px] md:text-[18px] mb-4">
            <span className="text-ssm-orange tracking-[0.1em]" aria-hidden="true">★★★★★</span>{" "}
            5.0 on Google from 49 reviews
          </p>
          <div className="space-y-4 mb-10">
            {quotes.map(({ q, who }) => (
              <figure key={who} className="pl-5 border-l-[6px] border-ssm-orange">
                <blockquote className="font-chunky text-ink text-[18px] md:text-[20px] leading-[1.45]">&ldquo;{q}&rdquo;</blockquote>
                <figcaption className="font-chunky font-bold text-ink/65 text-[15px] md:text-[16px] mt-1">{who}</figcaption>
              </figure>
            ))}
          </div>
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
  // Every name set in the same type, so a tiny logo and a huge one carry equal weight.
  // Swap in real logo files later if Ed sends them (same height, one color).
  const names = [
    "Kiwanis International",
    "North Central Ohio Church of the Nazarene",
    "UCLA Career Center",
    "Biola University",
    "Palos Verdes Library District",
    "North High School",
    "Rotary Club of Los Alamitos",
    "Vistage",
    "Palos Verdes Peninsula Chamber of Commerce",
    "The Lab",
    "Bravecore",
    "zDen",
    "Asian Business Association Inland Empire",
    "Exit Hours",
    "Palos Verdes Peninsula Association of Realtors",
    "CrossFit Provoke",
    "Berkshire Hathaway HomeServices",
    "Top Tyr Training",
    "Centenary United Methodist Church",
    "Build Change Impact",
    "Stroll Magazine",
  ];
  const dots = ["bg-ssm-orange", "bg-ssm-yellow", "bg-ssm-sky"];
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {names.map((n, i) => (
        <li key={n} className="flex items-center">
          <span className="font-chunky! font-extrabold text-ink/75 text-[20px] md:text-[26px] whitespace-nowrap px-5 md:px-7">{n}</span>
          <span className={`block w-2.5 h-2.5 rounded-full ${dots[i % 3]}`} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="pb-14 md:pb-20">
      <style>{`
        @keyframes ssm-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .ssm-marquee { animation: ssm-marquee 90s linear infinite; }
        .ssm-marquee-wrap:hover .ssm-marquee { animation-play-state: paused; }
        .ssm-marquee-wrap { -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
        @media (prefers-reduced-motion: reduce) { .ssm-marquee { animation: none; flex-wrap: wrap; justify-content: center; width: 100%; } .ssm-marquee > ul:last-child { display: none; } }
      `}</style>
      <div className={wrap}>
        <p className="font-chunky! font-bold text-ink/70 text-[15px] md:text-[17px] uppercase tracking-[0.1em] text-center mb-5">
          Places I&apos;ve worked with and spoken at
        </p>
        <div className="bg-white rounded-[28px] overflow-hidden py-6 md:py-8">
          <div className="ssm-marquee-wrap overflow-hidden">
          <div className="ssm-marquee flex w-max">
            {row(false)}
            {row(true)}
          </div>
          </div>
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
   STAKES
   ============================================================ */
function Stakes() {
  const gaps = [
    {
      head: "You don't know what to say.",
      body: "You sit down to post, stare at a blank screen, and close the app.",
    },
    {
      head: "You don't know where to say it.",
      body: "Website, Instagram, Google, email. It all feels technical and a little overwhelming.",
    },
    {
      head: "You don't know who to say it to.",
      body: "Who needs a niche, anyway? So you talk to everyone, and it lands with no one.",
    },
  ];
  return (
    <section className="pb-14 md:pb-20">
      <div className={wrap}>
        <div className="relative bg-white text-ink rounded-[28px] px-6 py-10 md:px-12 md:py-14">
          <div className="relative">
          <h2 className="font-chunky! font-black text-[32px] md:text-[48px] leading-[1.04] tracking-[-0.025em] mb-12 md:mb-14 max-w-[24ch] mx-auto text-center">
            Here are three reasons you&apos;re not marketing your business:
          </h2>
          <ul className="grid md:grid-cols-3 gap-7 md:gap-10 mb-12 md:mb-14">
            {gaps.map((g) => (
              <li key={g.head}>
                <Point marker={<span className="text-ssm-orange text-[30px] font-black leading-none" aria-hidden="true">✕</span>} head={g.head} body={g.body} />
              </li>
            ))}
          </ul>
          <p className="font-chunky font-extrabold text-[22px] md:text-[28px] leading-[1.3] text-ssm-orange max-w-[24ch] mx-auto text-center">
            And it feels like a waste of time and money, so you back off.
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   EXPLANATORY PARAGRAPH (the long version, also for search)
   ============================================================ */
function LongVersion() {
  return (
    <section className="pb-16 md:pb-24">
      <div className={`${wrap} max-w-[860px]!`}>
        <h2 className="font-chunky! font-black text-ink text-[28px] md:text-[36px] leading-[1.05] tracking-[-0.02em] mb-5">
          Simple marketing for South Bay small businesses
        </h2>
        <p className="font-chunky text-ink/85 text-[18px] md:text-[20px] leading-[1.6]">
          I run Super Simple Marketing, a boutique marketing agency in Gardena.
          I help small business
          owners across the South Bay, especially the ones running it solo with
          a few good subcontractors, say what they do so the right customers
          call. Start with a free 15-minute call or the live workshop.
        </p>
      </div>
    </section>
  );
}

/* One point in a three-up list: marker on the left, text lined up beside it */
function Point({ marker, head, body, center = false }: { marker: React.ReactNode; head: string; body: string; center?: boolean }) {
  if (center) {
    return (
      <div className="flex flex-col items-center text-center">
        <div className="mb-4">{marker}</div>
        <h3 className="font-chunky! font-extrabold text-ink text-[24px] md:text-[26px] leading-[1.15] tracking-[-0.01em] mb-3">{head}</h3>
        <p className="font-chunky text-ink/70 text-[18px] md:text-[19px] leading-[1.5] max-w-[28ch]">{body}</p>
      </div>
    );
  }
  return (
    <div className="flex gap-4 items-start">
      <div className="w-8 shrink-0 flex justify-center pt-1">{marker}</div>
      <div>
        <h3 className="font-chunky! font-extrabold text-ink text-[24px] md:text-[28px] leading-[1.12] tracking-[-0.01em] mb-2">{head}</h3>
        <p className="font-chunky text-ink/75 text-[18px] md:text-[20px] leading-[1.45]">{body}</p>
      </div>
    </div>
  );
}

/* ============================================================
   VALUE: the three problems, flipped
   ============================================================ */
function Value() {
  const wins = [
    { dot: "bg-ssm-orange", head: "Done this week.", body: "Small, fixed-price jobs. No long contract, no six-month project." },
    { dot: "bg-white", head: "Sounds like you.", body: "Your words and your customers' words, not marketing-speak." },
    { dot: "bg-ssm-sky", head: "Simple to keep up.", body: "Nothing you need a marketing team to run once I hand it back." },
  ];
  return (
    <section className="pb-14 md:pb-20">
      <div className={wrap}>
        <div className="bg-ssm-yellow text-ink rounded-[28px] px-6 py-10 md:px-12 md:py-14">
        <h2 className="font-chunky! font-black text-ink text-[32px] md:text-[48px] leading-[1.04] tracking-[-0.025em] mb-12 md:mb-14 text-center">
          There&apos;s a better way to market:
        </h2>
        <div className="grid md:grid-cols-3 gap-7 md:gap-10">
          {wins.map((w) => (
            <Point key={w.head} marker={<span className={`block w-7 h-7 rounded-full ${w.dot}`} aria-hidden="true" />} head={w.head} body={w.body} />
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BACKDROP: flat brand-color dots and shapes drifting slowly
   behind the whole page (Ed, Dec 2: "pantone dots moving behind things")
   ============================================================ */
function Backdrop() {
  // [shape, color, size px, left %, top %, animation, duration s, delay s]
  const shapes: [string, string, number, number, number, string, number, number][] = [
    ["dot", "#F25C2E", 378, 6, 14, "ssm-drift-a", 32, 0],
    ["dot", "#FFC93C", 243, 82, 8, "ssm-drift-b", 38, -12],
    ["dot", "#99D8F6", 486, 70, 46, "ssm-drift-c", 43, -20],
    ["tri", "#FFC93C", 297, 18, 62, "ssm-drift-b", 41, -30],
    ["dot", "#F25C2E", 162, 48, 30, "ssm-drift-c", 28, -8],
    ["sq", "#99D8F6", 243, 30, 88, "ssm-drift-a", 46, -40],
    ["dot", "#FFC93C", 351, 88, 78, "ssm-drift-a", 35, -25],
    ["tri", "#F25C2E", 216, 58, 92, "ssm-drift-c", 36, -15],
  ];
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      <style>{`
        .ssm-v3 { text-wrap: pretty; } .ssm-v3 :is(h1,h2,h3) { text-wrap: balance; }
        .ssm-shape { position: absolute; opacity: 0.12; will-change: transform; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate; }
        @keyframes ssm-drift-a { from { transform: translate(0, 0) rotate(0deg); } to { transform: translate(100px, 150px) rotate(40deg); } }
        @keyframes ssm-drift-b { from { transform: translate(0, 0) rotate(0deg); } to { transform: translate(-130px, 80px) rotate(-35deg); } }
        @keyframes ssm-drift-c { from { transform: translate(0, 0) rotate(0deg); } to { transform: translate(70px, -110px) rotate(25deg); } }
        @media (prefers-reduced-motion: reduce) { .ssm-shape { animation: none !important; } }
      `}</style>
      {shapes.map(([shape, color, size, left, top, anim, dur, delay], i) => (
        <svg
          key={i}
          className="ssm-shape"
          width={size}
          height={size}
          viewBox="0 0 100 100"
          style={{ left: `${left}%`, top: `${top}%`, animationName: anim, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
        >
          {shape === "dot" && <circle cx="50" cy="50" r="50" fill={color} />}
          {shape === "sq" && <rect x="8" y="8" width="84" height="84" rx="18" fill={color} />}
          {shape === "tri" && <path d="M50 8 Q55 8 58 13 L94 80 Q97 88 88 88 H12 Q3 88 6 80 L42 13 Q45 8 50 8 Z" fill={color} />}
        </svg>
      ))}
    </div>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function Home() {
  return (
    <div className="ssm-v3 relative isolate bg-ssm-cream text-ink">
      <Backdrop />
      <Nav />
      <Hero />
      <Stakes />
      <Value />
      <AboutSection />
      <LogosBar />
      <LogoStrip />
      <HowItWorks />
      <Offers />
      <Workshop />
      <CtaSection />
      <LongVersion />
      <Footer />
    </div>
  );
}
