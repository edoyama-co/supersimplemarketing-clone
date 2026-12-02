import Image from "next/image";
import Link from "next/link";
import { LeadButton, LeadDialog } from "./LeadCta";

const BOOKING_URL = "https://tidycal.com/edoyama/quick-connect";

function CallButton({
  children = "Book a free 15-minute call",
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block bg-green hover:bg-green-hover text-white font-heading font-bold text-[16px] md:text-[19px] px-6 py-4 rounded-[25px] transition-colors text-center ${className}`}
    >
      {children}
    </Link>
  );
}

/* ============================================================
   NAV
   ============================================================ */
function Nav() {
  const links = [
    { href: "#work", label: "Work" },
    { href: "#packages", label: "Offers" },
    { href: "#about", label: "About" },
  ];
  return (
    <nav
      className="bg-white sticky top-0 z-50"
      style={{ boxShadow: "0 5px 15px rgba(0,0,0,0.07)" }}
    >
      <div className="max-w-[1170px] mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="Super Simple Marketing"
            width={200}
            height={56}
            className="h-[44px] md:h-[60px] w-auto"
            priority
          />
        </Link>
        <div className="flex items-center gap-4 md:gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hidden md:inline text-navy hover:text-green font-heading font-bold text-[16px] transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <CallButton className="text-[14px]! md:text-[16px]! px-4! py-3!">
            Book a call
          </CallButton>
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
    <section className="bg-light-blue py-10 md:py-[80px]">
      <div className="max-w-[1170px] mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-[58%]">
          <p className="font-heading font-bold text-orange text-[13px] md:text-[15px] uppercase tracking-[2px] mb-4">
            Marketing coach + content · Gardena, CA
          </p>
          <h1 className="font-heading font-extrabold text-[38px] md:text-[58px] text-navy leading-[1.1] mb-6">
            Marketing you&apos;ll actually get done.
          </h1>
          <p className="font-body text-[19px] md:text-[23px] text-navy leading-[1.45] mb-8">
            I&apos;m Ed Oyama. I help small businesses, churches and
            nonprofits figure out their next marketing move, then I help make
            it happen: the video, the newsletter, the Google listing, the page.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <CallButton />
            <Link
              href="#work"
              className="font-heading font-bold text-[16px] text-navy hover:text-green underline"
            >
              See what I&apos;m working on
            </Link>
          </div>
        </div>
        <div className="md:w-[42%] w-full max-w-[420px]">
          <Image
            src="/images/ed-headshot.jpeg"
            alt="Ed Oyama"
            width={500}
            height={500}
            className="rounded-[14px] w-full"
            style={{ boxShadow: "0 10px 30px rgba(21,39,65,0.18)" }}
            priority
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   WORKSHOP (Dec 21)
   ============================================================ */
const WORKSHOP_URL = "https://edoyama.com/next10";

function Workshop() {
  return (
    <section className="bg-orange">
      <div className="max-w-[1170px] mx-auto px-6 py-8 md:py-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
        <div className="flex-1">
          <p className="font-heading font-bold text-white/85 text-[13px] uppercase tracking-[2px] mb-2">
            Live workshop · Mon, Dec 21 · 6:30 PM · Gardena
          </p>
          <h2 className="font-heading font-extrabold text-white text-[26px] md:text-[34px] leading-[1.15] mb-2">
            Messaging That Makes Money
          </h2>
          <p className="font-body text-white text-[17px] md:text-[19px] leading-[1.5]">
            You don&apos;t have a marketing problem. You have a messaging
            problem. In 90 minutes at The LAB, you&apos;ll work out who your
            best customers are and what to say to them. $97.
          </p>
        </div>
        <Link
          href={WORKSHOP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block self-start md:self-center bg-white hover:bg-cream text-navy font-heading font-bold text-[16px] md:text-[18px] px-6 py-4 rounded-[25px] transition-colors text-center"
        >
          Save my seat
        </Link>
      </div>
    </section>
  );
}

/* ============================================================
   WORK RUNNING RIGHT NOW
   ============================================================ */
function Work() {
  const items = [
    {
      tag: "Newsletter",
      title: "What's New Torrance",
      body: "A Torrance-only newsletter I started this fall. Over 300 readers so far, plus a Santa Float map so families can find the sleigh on their street.",
    },
    {
      tag: "Churches",
      title: "A district of about 60 churches in Ohio",
      body: "Websites, Google listings and video, so a newcomer can see what Sunday looks like before they ever walk in.",
    },
    {
      tag: "Video",
      title: "Content in an hour, for local pros",
      body: "An hour on camera with me asking the questions turns into 5 to 10 short videos and two longer ones for YouTube and their site.",
    },
    {
      tag: "Google",
      title: "A home dog groomer, top 3",
      body: "She went to the top 3 on Google in Rancho Santa Margarita in under two months. Months later she's still there, and the calls still come.",
    },
  ];
  return (
    <section id="work" className="py-[70px] md:py-[100px] scroll-mt-20">
      <div className="max-w-[1170px] mx-auto px-6">
        <h2 className="font-heading font-bold text-[32px] md:text-[44px] text-navy leading-[1.2] mb-3">
          Work running right now
        </h2>
        <p className="font-body text-[19px] md:text-[21px] text-navy mb-10 max-w-[720px]">
          Everything I offer is something I&apos;m already doing, for real
          people, this month.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-[14px] border border-[#e3e8ee] p-7 bg-white"
            >
              <p className="font-heading font-bold text-green text-[13px] uppercase tracking-[2px] mb-2">
                {it.tag}
              </p>
              <h3 className="font-heading font-bold text-[22px] md:text-[24px] text-navy leading-[1.25] mb-3">
                {it.title}
              </h3>
              <p className="font-body text-[17px] md:text-[18px] text-navy leading-[1.55]">
                {it.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   HOW I WORK
   ============================================================ */
function HowIWork() {
  const steps = [
    {
      n: "1",
      heading: "A free 15-minute call",
      desc: "Tell me what you've tried and where it's stuck. I'll ask a few questions. No pitch.",
    },
    {
      n: "2",
      heading: "Pick one thing",
      desc: "We choose the move that matters most right now and set the rest aside for later.",
    },
    {
      n: "3",
      heading: "Do it, with you or for you",
      desc: "Sometimes I coach you through it. Sometimes I just make the thing. Either way, you own it.",
    },
  ];
  return (
    <section className="bg-navy py-[70px] md:py-[100px]">
      <div className="max-w-[1170px] mx-auto px-6">
        <h2 className="font-heading font-bold text-[32px] md:text-[44px] text-white leading-[1.2] mb-10">
          Strategy first. Then I help you do it.
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {steps.map((s) => (
            <div key={s.n}>
              <p className="font-heading font-extrabold text-green text-[44px] leading-none mb-3">
                {s.n}
              </p>
              <h3 className="font-heading font-bold text-[22px] text-white mb-2">
                {s.heading}
              </h3>
              <p className="font-body text-[17px] md:text-[18px] text-[#d6dde6] leading-[1.55]">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
        <CallButton />
      </div>
    </section>
  );
}

/* ============================================================
   PACKAGES
   ============================================================ */
function Packages() {
  const doors = [
    {
      name: "Content in an Hour",
      price: "$250",
      body: "One hour on camera at The LAB in Gardena, with me asking the questions. You leave with 5 to 10 short videos, two longer ones, and the full recording.",
      cta: "call" as const,
    },
    {
      name: "Website Tune-Up",
      price: "$149",
      body: "An oil change and a detail for your website. I check it on a phone, fix what's stale (hours, photos, broken links, the first line people read) and send you a short list of what's next.",
      cta: "call" as const,
    },
    {
      name: "Social Tune-Up",
      price: "$99",
      body: "Same idea for Instagram, Facebook or LinkedIn. Your bio, photo, banner and link get freshened up, plus a pinned post that says what you do and three post ideas for this week.",
      cta: "call" as const,
    },
    {
      name: "Google + Reviews",
      price: "$99 setup, then $29/mo",
      body: "Your Google listing tuned up, a review link and QR code, and one email a month showing where you rank.",
      cta: "rank" as const,
    },
  ];
  const deeper = [
    {
      name: "Content, every week",
      body: "I make and post your videos, newsletter or social posts on a steady rhythm, the way I run What's New Torrance.",
    },
    {
      name: "Website + Google care",
      body: "I keep your site, Google listing and reviews fresh every month, so you never need another tune-up.",
    },
    {
      name: "Marketing coaching",
      body: "A regular call to decide what's next and keep it moving, for owners who'd rather do the work themselves.",
    },
  ];
  return (
    <section id="packages" className="py-[70px] md:py-[100px] scroll-mt-20">
      <div className="max-w-[1170px] mx-auto px-6">
        <h2 className="font-heading font-bold text-[32px] md:text-[44px] text-navy leading-[1.2] mb-3">
          Start with a tune-up
        </h2>
        <p className="font-body text-[19px] md:text-[21px] text-navy mb-10 max-w-[760px]">
          Small jobs at fixed prices. Pick one, see how we work together, and
          go from there.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {doors.map((p) => (
            <div
              key={p.name}
              className="rounded-[14px] bg-white p-6 flex flex-col"
              style={{ boxShadow: "0 4px 18px rgba(21,39,65,0.10)" }}
            >
              <h3 className="font-heading font-bold text-[21px] text-navy mb-1">
                {p.name}
              </h3>
              <p className="font-heading font-bold text-orange text-[18px] mb-4">
                {p.price}
              </p>
              <p className="font-body text-[16px] md:text-[17px] text-navy leading-[1.55] mb-6 flex-1">
                {p.body}
              </p>
              {p.cta === "rank" ? (
                <LeadButton className="text-[15px]! md:text-[15px]! py-3!">
                  Free: see where you rank
                </LeadButton>
              ) : (
                <Link
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading font-bold text-[15px] text-green hover:text-green-hover underline"
                >
                  Book it on a quick call
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="rounded-[14px] bg-light-blue p-7 md:p-10">
          <h3 className="font-heading font-bold text-[24px] md:text-[30px] text-navy leading-[1.2] mb-2">
            Ongoing work, for a few clients at a time
          </h3>
          <p className="font-body text-[17px] md:text-[19px] text-navy mb-8">
            I only take on a handful of ongoing clients, so most start with a tune-up first. If it&apos;s a good fit for both of us, we talk about what&apos;s next.
          </p>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {deeper.map((d) => (
              <div key={d.name}>
                <h4 className="font-heading font-bold text-[19px] text-navy mb-2">
                  {d.name}
                </h4>
                <p className="font-body text-[16px] md:text-[17px] text-navy leading-[1.55]">
                  {d.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CHURCHES + NONPROFITS
   ============================================================ */
function Churches() {
  return (
    <section className="bg-cream py-[60px] md:py-[80px]">
      <div className="max-w-[860px] mx-auto px-6 text-center">
        <h2 className="font-heading font-bold text-[30px] md:text-[40px] text-navy leading-[1.2] mb-5">
          Churches and nonprofits
        </h2>
        <p className="font-body text-[19px] md:text-[21px] text-navy leading-[1.55] mb-4">
          I&apos;ll tell you what the work normally costs. Then you pay what
          you want. If I have room, I&apos;ll take the job.
        </p>
        <p className="font-body text-[19px] md:text-[21px] text-navy leading-[1.55] mb-8">
          Someone coming back to church after years away will google you first.
          I help make sure what they find feels like a welcome.
        </p>
        <CallButton>Book a call for your church</CallButton>
      </div>
    </section>
  );
}

/* ============================================================
   ABOUT
   ============================================================ */
function About() {
  const logos = [
    { src: "/images/client-1.png", alt: "Kiwanis International" },
    { src: "/images/client-2.jpeg", alt: "Palos Verdes Peninsula Chamber of Commerce" },
    { src: "/images/client-3.png", alt: "Bravecore" },
    { src: "/images/client-4.png", alt: "Asian Business Association Inland Empire" },
    { src: "/images/client-5.jpeg", alt: "Palos Verdes Peninsula Association of Realtors" },
  ];
  return (
    <section id="about" className="py-[70px] md:py-[100px] scroll-mt-20">
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-10 mb-14">
          <div className="md:w-1/2">
            <Image
              src="/images/ed-speaking.jpeg"
              alt="Ed teaching a marketing workshop"
              width={600}
              height={450}
              className="rounded-[14px] w-full"
              style={{ boxShadow: "0 10px 30px rgba(21,39,65,0.15)" }}
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="font-heading font-bold text-[32px] md:text-[44px] text-navy leading-[1.2] mb-5">
              Hi, I&apos;m Ed.
            </h2>
            <p className="font-body text-[18px] md:text-[20px] text-navy leading-[1.55] mb-4">
              I&apos;ve run my own small business out of Gardena for about five
              years. Before that I lived eleven years in Kyrgyzstan and China,
              where I learned marketing the hard way: no budget, a new
              language, and a town that had never heard of us.
            </p>
            <p className="font-body text-[18px] md:text-[20px] text-navy leading-[1.55] mb-4">
              I keep things simple because simple is what gets done. I&apos;d
              rather help you ship one good thing this month than hand you a
              plan you&apos;ll never open.
            </p>
            <p className="font-body text-[16px] md:text-[17px] text-navy leading-[1.55] italic">
              I&apos;m a Certified Business Made Simple Coach and Small
              Business Flight Plan Certified Coach. My business coaching lives
              at{" "}
              <Link href="https://edoyama.com" className="underline hover:text-green">
                edoyama.com
              </Link>
              .
            </p>
          </div>
        </div>
        <p className="font-heading font-bold text-[15px] text-navy uppercase tracking-[2px] text-center mb-6">
          A few of the groups I&apos;ve worked with
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {logos.map((c) => (
            <Image
              key={c.src}
              src={c.src}
              alt={c.alt}
              width={150}
              height={125}
              className="h-[60px] md:h-[80px] w-auto object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CLOSING CTA
   ============================================================ */
function Closing() {
  return (
    <section id="contact" className="bg-light-blue py-[70px] md:py-[100px]">
      <div className="max-w-[760px] mx-auto px-6 text-center">
        <h2 className="font-heading font-bold text-[32px] md:text-[44px] text-navy leading-[1.2] mb-5">
          What would you fix first?
        </h2>
        <p className="font-body text-[19px] md:text-[21px] text-navy leading-[1.55] mb-8">
          Tell me on a free 15-minute call. If I&apos;m not the right fit,
          I&apos;ll point you to someone who is.
        </p>
        <CallButton />
        <p className="font-body text-[16px] text-navy mt-8">
          Need a custom website or app? That&apos;s my studio,{" "}
          <Link
            href="https://edodesign.co"
            className="underline hover:text-green"
          >
            Edo Design Co.
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const socials = [
    {
      icon: "/images/social-fb.png",
      url: "https://www.facebook.com/supersimplemarketing.net",
      alt: "Facebook",
    },
    {
      icon: "/images/social-yt.png",
      url: "https://www.youtube.com/@itsedoyama",
      alt: "YouTube",
    },
    {
      icon: "/images/social-li.png",
      url: "https://www.linkedin.com/in/edoyama/",
      alt: "LinkedIn",
    },
  ];
  return (
    <>
      <section className="bg-cream py-8">
        <div className="max-w-[1170px] mx-auto px-6 flex flex-col md:flex-row gap-8 md:items-start justify-between">
          <div className="md:w-[45%]">
            <Image
              src="/images/logo.png"
              alt="Super Simple Marketing"
              width={180}
              height={50}
              className="mb-4 h-[50px] w-auto"
            />
            <p className="font-body text-[15px] text-navy leading-[1.5]">
              Super Simple Marketing is Ed Oyama&apos;s marketing coaching and
              content work, based in Gardena, California.
            </p>
          </div>
          <div className="flex gap-12 font-body text-[17px]">
            <div className="flex flex-col gap-1">
              <Link href="#work" className="text-black hover:underline">Work</Link>
              <Link href="#packages" className="text-black hover:underline">Offers</Link>
              <Link href="#about" className="text-black hover:underline">About</Link>
            </div>
            <div className="flex flex-col gap-1">
              <Link href="/terms" className="text-black hover:underline">Terms of Service</Link>
              <Link href="/privacy" className="text-black hover:underline">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-black py-4">
        <div className="max-w-[1170px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-footer text-[12px] text-center md:text-left">
            Copyright 2026 | Super Simple Marketing | All Rights Reserved
          </p>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <Link
                key={s.alt}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.alt}
              >
                <Image
                  src={s.icon}
                  alt={s.alt}
                  width={30}
                  height={30}
                  className="h-[30px] w-auto"
                />
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Workshop />
      <Work />
      <HowIWork />
      <Packages />
      <Churches />
      <About />
      <Closing />
      <Footer />
      <LeadDialog />
    </>
  );
}
