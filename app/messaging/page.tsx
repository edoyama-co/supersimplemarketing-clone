import type { Metadata } from "next";
import Image from "next/image";
import { wrap, OrangeButton, Nav, Footer } from "../v3-ui";
import PromoCodeLinks from "./PromoCodeLinks";

/* Workshop ticket page, Dec 21 2026. Rebuilt in the SSM v3 look (Dec 9);
   it used to be a standalone static copy of the edoyama.com page. */

const STRIPE_URL = "https://buy.stripe.com/00weVcejOa4adKtawgfUQ1r";
const PHOTO = "/images/v3/ed-lobby-flash.webp";

const TITLE = "Messaging That Makes Money | Dec 21 Workshop | Super Simple Marketing";
const DESCRIPTION =
  "99% of social media problems are message problems. A live, in-person workshop in Gardena: walk out with a clear message you can actually post. Mon, Dec 21, 6:00 PM. $67.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: "Messaging That Makes Money · Dec 21 workshop in Gardena",
    description:
      "Walk out with a clear message you can actually post. In person at The Lab, Gardena. $67.",
    type: "website",
    url: "https://supersimplemarketing.net/messaging",
    images: [
      {
        url: `https://supersimplemarketing.net${PHOTO}`,
        width: 1600,
        height: 1200,
        alt: "Ed Oyama laughing in a lobby",
      },
    ],
  },
};

const h2 =
  "font-chunky! font-black text-ink text-[32px] md:text-[48px] leading-[1.02] tracking-[-0.025em]";
const body = "font-chunky text-ink/85 text-[18px] md:text-[21px] leading-[1.5]";

function BuyButton({ className = "" }: { className?: string }) {
  return (
    <OrangeButton href={STRIPE_URL} className={className}>
      Get my ticket, $67
    </OrangeButton>
  );
}

/* ============================================================
   HERO: buy button stays above the fold on a phone
   ============================================================ */
function Hero() {
  return (
    <section className="pt-6 pb-14 md:pt-16 md:pb-24">
      <div className={`${wrap} grid md:grid-cols-[1.05fr_1fr] gap-10 md:gap-14 items-center`}>
        <div>
          <p className="font-chunky! font-bold text-ink/75 text-[13px] md:text-[16px] uppercase tracking-[0.12em] mb-3">
            Live workshop · Mon, Dec 21 · Gardena
          </p>
          <h1 className="font-chunky! font-black text-ink text-[38px] sm:text-[52px] lg:text-[68px] leading-[0.98] tracking-[-0.035em] mb-4 md:mb-6">
            99% of social media problems are message problems.
          </h1>
          <p className="font-chunky! font-medium text-ink/85 text-[18px] md:text-[23px] leading-[1.35] mb-5 md:mb-7 max-w-[540px]">
            <strong className="font-extrabold text-ink">Messaging That Makes Money</strong>{" "}
            is one evening, in person. Walk out with a clear message you can
            actually post.
          </p>
          <ul className="flex flex-wrap gap-2 mb-5 md:mb-8">
            {["6:00 to 7:30 PM", "The Lab, Gardena", "$67"].map((f) => (
              <li
                key={f}
                className="bg-white rounded-full px-3 py-1 md:px-4 md:py-[6px] font-chunky! font-bold text-ink text-[14px] md:text-[16px]"
              >
                {f}
              </li>
            ))}
          </ul>
          <BuyButton className="w-full sm:w-auto" />
          <p className="font-chunky text-ink/65 text-[14px] md:text-[15px] mt-3">
            In person only. Not recorded. Doors at 5:45.
          </p>
        </div>

        <div className="relative mx-3 md:mx-0">
          <div
            className="absolute inset-0 bg-ssm-orange rounded-[28px] rotate-[4deg] translate-x-3 translate-y-4 md:translate-x-6 md:translate-y-6"
            aria-hidden="true"
          />
          <Image
            src={PHOTO}
            alt="Ed Oyama laughing in a lobby"
            width={1600}
            height={1200}
            sizes="(min-width: 768px) 560px, 100vw"
            className="relative rounded-[24px] w-full h-auto object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   THE PROBLEM (dark block, like "Sound familiar?" on the homepage)
   ============================================================ */
function Problem() {
  return (
    <section className="pb-14 md:pb-20">
      <div className={wrap}>
        <div className="bg-navy text-white rounded-[28px] px-6 py-10 md:px-12 md:py-14">
          <h2 className="font-chunky! font-black text-[30px] md:text-[46px] leading-[1.04] tracking-[-0.025em] mb-6 max-w-[22ch]">
            Can&apos;t sell your services on social media?
          </h2>
          <div className="space-y-4 max-w-[640px]">
            <p className="font-chunky text-white/85 text-[18px] md:text-[21px] leading-[1.5]">
              Maybe you post and get little or no return. Maybe posting feels
              uncomfortable, like you&apos;re selling yourself to people you
              know.
            </p>
            <p className="font-chunky text-white/85 text-[18px] md:text-[21px] leading-[1.5]">
              Either way, more posting rarely fixes it. The fix starts one step
              earlier, with what you say.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   THE CORE BELIEF
   ============================================================ */
function Repeat() {
  return (
    <section className="pb-14 md:pb-20">
      <div className={`${wrap} max-w-[860px]!`}>
        <h2 className={`${h2} mb-6`}>People can&apos;t buy what they can&apos;t repeat.</h2>
        <div className="space-y-4">
          <p className={body}>
            Someone asks a friend, &ldquo;Do you know anybody who does
            this?&rdquo; Your name comes up. Then your friend tries to
            explain what you do, it comes out fuzzy, and the referral stops
            right there.
          </p>
          <p className={body}>
            If people can&apos;t say what you do in a sentence, they can&apos;t
            buy it and they can&apos;t refer it. A clear message fixes that,
            online and in person.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   WHAT YOU WALK OUT WITH (yellow block, like "Now imagine this")
   ============================================================ */
function Outcomes() {
  const items = [
    {
      dot: "bg-ssm-orange",
      head: "Who it's for",
      body: "The customers you most want more of, named and written down.",
    },
    {
      dot: "bg-white",
      head: "What you say",
      body: "One plain sentence about what you do that a friend could say back.",
    },
    {
      dot: "bg-ssm-sky",
      head: "Ready to post",
      body: "Your message in your own words, ready for a post, your bio or your homepage.",
    },
  ];
  return (
    <section className="pb-14 md:pb-20">
      <div className={wrap}>
        <div className="bg-ssm-yellow text-ink rounded-[28px] px-6 py-10 md:px-12 md:py-14">
          <h2 className={`${h2} mb-10 md:mb-12`}>What you walk out with</h2>
          <div className="grid md:grid-cols-3 gap-7 md:gap-10 mb-10">
            {items.map((i) => (
              <div key={i.head} className="flex gap-4 items-start">
                <div className="w-8 shrink-0 flex justify-center pt-1">
                  <span className={`block w-7 h-7 rounded-full ${i.dot}`} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-chunky! font-extrabold text-ink text-[24px] md:text-[28px] leading-[1.12] tracking-[-0.01em] mb-2">
                    {i.head}
                  </h3>
                  <p className="font-chunky text-ink/80 text-[18px] md:text-[20px] leading-[1.45]">
                    {i.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="font-chunky font-bold text-ink/80 text-[17px] md:text-[19px] leading-[1.45] max-w-[640px]">
            This workshop is about your message. If you came for posting
            tactics or algorithm tricks, this one isn&apos;t for you.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   WHO IT'S FOR
   ============================================================ */
function WhoFor() {
  return (
    <section className="pb-14 md:pb-20">
      <div className={`${wrap} max-w-[860px]!`}>
        <h2 className={`${h2} mb-6`}>Who this is for</h2>
        <div className="space-y-4">
          <p className={body}>
            Small business owners who are great at what they do and have no
            interest in becoming content creators. Contractors, tax preparers,
            salon owners, coaches, attorneys, family restaurants. If most of
            your customers come by word of mouth and you&apos;d like more of
            them, this is for you.
          </p>
          <p className={body}>
            Once your message is clear, you can post it yourself or hand it off.
            Handing it off is what Super Simple Marketing does, and I&apos;ll
            tell you how that works at the end, briefly.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TICKET
   ============================================================ */
function Ticket() {
  const rows: [string, React.ReactNode][] = [
    ["When", <>Monday, December 21, 2026<br />6:00 to 7:30 PM. Doors at 5:45.</>],
    ["Where", <>The Lab<br />15916 Crenshaw Blvd, Gardena</>],
    ["Format", "In person. Not recorded."],
  ];
  return (
    <section id="ticket" className="pb-14 md:pb-20 scroll-mt-24">
      <div className={wrap}>
        <div className="bg-ssm-orange text-white rounded-[28px] px-6 py-9 md:px-12 md:py-12 grid md:grid-cols-[1.3fr_0.7fr] gap-8 md:gap-10 md:items-center">
          <div>
            <h2 className="font-chunky! font-black text-[30px] md:text-[44px] leading-[1] tracking-[-0.025em] mb-6">
              Messaging That Makes Money
            </h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 font-chunky text-[17px] md:text-[19px] leading-[1.4]">
              {rows.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-extrabold">{k}</dt>
                  <dd className="text-white/95">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="md:text-center">
            <p className="font-chunky! font-black text-[56px] md:text-[72px] leading-[1] tracking-[-0.03em]">
              $67
            </p>
            <p className="font-chunky text-white/90 text-[16px] mb-5">one seat</p>
            <a
              href={STRIPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto bg-ssm-cream hover:bg-white text-ink font-chunky! font-extrabold text-[17px] md:text-[20px] px-7 py-4 rounded-full transition-colors text-center"
            >
              Get my ticket
            </a>
            <p className="font-chunky text-white/85 text-[14px] mt-3">
              You&apos;ll get a confirmation email with the details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   QUESTIONS
   ============================================================ */
function Questions() {
  const qs = [
    {
      q: "Who's teaching?",
      a: "Me, Ed Oyama. Around here I'm the social media guy. I run Super Simple Marketing in Gardena and have posted nearly 500 videos of my own.",
    },
    {
      q: "Will there be a pitch?",
      a: "A short one at the end. If you'd like to hand your marketing off, I'll tell you how that works. The workshop stands on its own either way.",
    },
    {
      q: "Can I get a recording?",
      a: "No. It's a room, not a webinar, and that's part of why it works.",
    },
    {
      q: "Can I bring my business partner?",
      a: "Yes. Each person needs their own ticket.",
    },
  ];
  return (
    <section className="pb-16 md:pb-24">
      <div className={`${wrap} max-w-[860px]!`}>
        <h2 className={`${h2} mb-6`}>Questions</h2>
        <div className="space-y-3">
          {qs.map(({ q, a }) => (
            <details key={q} className="group bg-white rounded-[20px] px-5 py-4 md:px-7 md:py-5">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-chunky! font-extrabold text-ink text-[19px] md:text-[22px]">
                {q}
                <span className="text-ssm-orange text-[26px] leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="font-chunky text-ink/80 text-[17px] md:text-[19px] leading-[1.5] mt-3">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10">
          <BuyButton className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}

export default function MessagingPage() {
  return (
    <div className="ssm-v3 bg-ssm-cream text-ink min-h-screen">
      <style>{`.ssm-v3 { text-wrap: pretty; } .ssm-v3 :is(h1,h2,h3) { text-wrap: balance; }`}</style>
      <Nav />
      <Hero />
      <Problem />
      <Repeat />
      <Outcomes />
      <WhoFor />
      <Ticket />
      <Questions />
      <Footer />
      <PromoCodeLinks />
    </div>
  );
}
