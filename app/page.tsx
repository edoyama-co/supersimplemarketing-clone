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
  const offers = OFFERS.filter((o) => o.homepage);
  return (
    <section id="offers" className="pb-14 md:pb-20 scroll-mt-24">
      <div className={wrap}>
        <div className="mb-10 md:mb-12 max-w-[760px]">
          <h2 className="font-chunky! font-black text-ink text-[36px] sm:text-[40px] md:text-[60px] leading-[0.98] tracking-[-0.03em] mb-3">
            Start with one tune-up.
          </h2>
          <p className="font-chunky text-ink/80 text-[19px] md:text-[22px] leading-[1.4]">
            Small, fixed-price tune-ups. Each one puts your message where
            customers will see it.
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
   STAKES
   ============================================================ */
/* Faint whiteboard sketch behind the problem section: a page wireframe,
   a phone, a speech bubble, a question mark, arrows. Pure CSS motion. */
function Whiteboard() {
  const paths: [string, number][] = [
    // page wireframe, top right
    ["M905 40 H1150 Q1160 40 1160 50 V185 Q1160 195 1150 195 H905 Q895 195 895 185 V50 Q895 40 905 40 Z", 0],
    ["M895 68 H1160", 0.4],
    ["M915 95 H1060 M915 118 H1120 M915 141 H1010", 0.8],
    ["M915 160 H995 V180 H915 Z", 1.2],
    // circled question mark
    ["M775 38 a30 30 0 1 0 0.1 0", 1.6],
    ["M763 47 q2 -13 13 -13 q13 0 12 12 q-1 8 -11 12 v8 M777 78 v1", 2],
    // speech bubble, bottom left
    ["M60 330 q0 -40 60 -40 h70 q60 0 60 40 q0 40 -60 40 h-60 l-35 26 l8 -28 q-43 -4 -43 -38 z", 2.4],
    // arrow from bubble to the phone
    ["M270 345 C 480 420, 760 410, 1010 330", 3],
    ["M990 318 L1012 330 L992 347", 3.6],
    // phone wireframe, bottom right
    ["M1040 250 h70 q10 0 10 10 v120 q0 10 -10 10 h-70 q-10 0 -10 -10 v-120 q0 -10 10 -10 z M1062 270 h26", 3.9],
    // underline squiggle under the heading area
    ["M60 140 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0", 4.4],
  ];
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <style>{`
        .wb-line { stroke-dasharray: 1; stroke-dashoffset: 1; animation: wb-draw 10s ease-in-out infinite; }
        @keyframes wb-draw {
          0% { stroke-dashoffset: 1; opacity: 1; }
          30% { stroke-dashoffset: 0; opacity: 1; }
          85% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .wb-line { animation: none; stroke-dashoffset: 0; } }
      `}</style>
      <g fill="none" stroke="#111" strokeOpacity="0.13" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {paths.map(([d, delay]) => (
          <path key={d} d={d} pathLength={1} className="wb-line" style={{ animationDelay: `${delay}s` }} />
        ))}
      </g>
    </svg>
  );
}

function Stakes() {
  const gaps = [
    {
      head: "You don't know what to say.",
      body: "You have plenty of ideas. You just don't know where to start.",
    },
    {
      head: "You don't know where to say it.",
      body: "Website, Instagram, Google, email. It all feels technical and a little overwhelming.",
    },
    {
      head: "You don't know who to say it to.",
      body: "So you talk to everyone, and it lands with no one.",
    },
  ];
  return (
    <section className="pb-14 md:pb-20">
      <div className={wrap}>
        <div className="relative overflow-hidden bg-white text-ink rounded-[28px] px-6 py-9 md:px-12 md:py-12 border-[3px] border-ink">
          <Whiteboard />
          <div className="relative">
          <h2 className="font-chunky! font-black text-[30px] md:text-[46px] leading-[1.02] tracking-[-0.025em] mb-8 max-w-[860px]">
            If you&apos;re not marketing your business, it comes down to one
            thing:
          </h2>
          <ul className="grid md:grid-cols-3 gap-6 md:gap-8 mb-8">
            {gaps.map((g) => (
              <li key={g.head} className="font-chunky">
                <p className="font-extrabold text-[20px] md:text-[22px] leading-[1.2] mb-2">
                  <span className="text-ssm-orange mr-2" aria-hidden="true">✕</span>
                  {g.head}
                </p>
                <p className="text-ink/75 text-[17px] md:text-[18px] leading-[1.45]">{g.body}</p>
              </li>
            ))}
          </ul>
          <p className="font-chunky font-extrabold text-[22px] md:text-[26px] text-ssm-orange">
            That&apos;s a message problem, and it&apos;s the easiest part to fix.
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
          Simple marketing for small businesses in Gardena and the South Bay
        </h2>
        <p className="font-chunky text-ink/85 text-[18px] md:text-[20px] leading-[1.6]">
          At Super Simple Marketing, I help small business owners, especially the ones
          running it solo with a few good subcontractors, become the business
          people in town recommend. To get there, customers need to
          understand what you do in a few seconds. The problem is that you
          don&apos;t know what to say, where to say it, or who to say it to. So
          it all falls flat, and you feel like you&apos;re working hard for
          nothing. I believe
          marketing should be simple enough to actually get done. I&apos;ve run
          my own business solo for about five years, and I do this work every
          month for a district of about 60 churches in Ohio, a Torrance
          newsletter with over 300 readers, and a home dog groomer who reached
          Google&apos;s top 3. Here&apos;s how it works: fix your message, put
          it to work with one tune-up, then keep going if it fits. Book a free
          15-minute call, or come to the live workshop first. Either way, you
          can stop guessing at your marketing and start getting calls.
        </p>
      </div>
    </section>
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
      <Stakes />
      <Offers />
      <AboutSection />
      <LogosBar />
      <HowItWorks />
      <Workshop />
      <CtaSection />
      <LongVersion />
      <Footer />
    </div>
  );
}
