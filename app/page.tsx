import Image from "next/image";
import Link from "next/link";
import { LeadButton, LeadDialog } from "./LeadCta";

const BOOKING_URL = "https://tidycal.com/edoyama/quick-connect";
const WORKSHOP_URL = "https://edoyama.com/next10";

/* Same look as the original green pill, but opens the booking page. */
function GreenButton({
  children = "Book a free 15-minute call",
  className = "",
  href = BOOKING_URL,
}: {
  children?: React.ReactNode;
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block bg-green hover:bg-green-hover text-white font-heading font-bold text-[15px] md:text-[20px] px-5 py-4 rounded-[25px] transition-colors text-center ${className}`}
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
            height={100}
            className="h-[50px] md:h-[80px] w-auto"
            priority
          />
        </Link>
        <div className="flex items-center gap-4 md:gap-8">
          {[
            ["#offers", "Offers"],
            ["#about", "About"],
            ["#contact", "Contact"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="hidden md:inline text-navy hover:text-green font-heading font-bold text-[16px] transition-colors"
            >
              {label}
            </Link>
          ))}
          <GreenButton className="text-[14px]! md:text-[16px]! px-4! py-3!">
            Book a free call
          </GreenButton>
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
    <section
      className="relative bg-white pt-5 pb-[70px] md:pt-[60px] md:pb-[110px]"
      style={{
        backgroundImage: "url(/images/bg-hero.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-[54.4%] order-2 md:order-1">
            <div className="md:hidden mb-6">
              <Image
                src="/images/ed-headshot.jpeg"
                alt="Ed Oyama"
                width={500}
                height={500}
                className="rounded-lg w-full max-w-[450px] mx-auto"
                style={{ boxShadow: "2px 2px 9px 0 #707070" }}
              />
            </div>
            <h1
              className="font-heading font-bold text-[36px] md:text-[55px] text-white leading-[1.2] mb-4"
              style={{ textShadow: "2px 2px 2px #787878" }}
            >
              Marketing You&apos;ll Actually Get Done.
            </h1>
            <h2 className="font-body font-bold text-[23px] md:text-[29px] text-navy leading-[1.3] mb-6">
              I help small businesses, churches and nonprofits pick their next
              marketing move, then I help make it happen.
            </h2>
            <GreenButton />
          </div>
          <div className="hidden md:block md:w-[45.6%] order-1 md:order-2">
            <Image
              src="/images/ed-headshot.jpeg"
              alt="Ed Oyama"
              width={500}
              height={500}
              className="rounded-lg w-full"
              style={{ boxShadow: "2px 2px 9px 0 #707070" }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SERVICE PILLS (overlaps the hero, like the original)
   ============================================================ */
function ServicePills() {
  const pills = [
    "CONTENT IN AN HOUR",
    "WEBSITE TUNE-UPS",
    "SOCIAL TUNE-UPS",
    "GOOGLE + REVIEWS",
  ];
  return (
    <section className="-mt-[50px] relative z-10">
      <div className="max-w-[1170px] mx-auto px-6">
        <div
          className="bg-white rounded-[10px] grid grid-cols-2 md:grid-cols-4"
          style={{ boxShadow: "2px 2px 2px 0 #707070" }}
        >
          {pills.map((pill) => (
            <Link
              key={pill}
              href="#offers"
              className="py-5 px-3 text-center font-heading font-bold text-[14px] md:text-[17px] text-navy hover:text-green transition-colors"
            >
              {pill}
            </Link>
          ))}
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
    <section className="pt-[50px]">
      <div className="max-w-[1170px] mx-auto px-6">
        <div
          className="bg-cream rounded-[20px] px-6 py-7 md:px-10 md:py-8 flex flex-col md:flex-row md:items-center gap-6"
          style={{ boxShadow: "2px 2px 2px 0 #707070" }}
        >
          <div className="flex-1">
            <p className="font-body text-orange text-[13px] md:text-[16px] uppercase tracking-[2px] mb-1">
              <strong>Live workshop · Mon, Dec 21 · 6:30 PM · Gardena</strong>
            </p>
            <h2 className="font-heading font-bold text-[26px] md:text-[34px] text-black leading-[1.2] mb-2">
              Messaging That <em className="text-red not-italic">Makes Money</em>
            </h2>
            <p className="font-body text-[17px] md:text-[20px] text-navy leading-[1.4]">
              You don&apos;t have a marketing problem. You have a messaging
              problem. In 90 minutes at The LAB, you&apos;ll work out who your
              best customers are and what to say to them. $97.
            </p>
          </div>
          <GreenButton href={WORKSHOP_URL} className="self-start md:self-center">
            Save my seat
          </GreenButton>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PROBLEM
   ============================================================ */
function ProblemSection() {
  const problems = [
    {
      title: "A tired website:",
      desc: "Old hours, old photos, and a first line that doesn't say what you do.",
    },
    {
      title: "Quiet socials:",
      desc: "The last post was months ago, so people wonder if you're still open.",
    },
    {
      title: "Stories stuck in your head:",
      desc: "You know your stuff cold. It just never makes it onto video.",
    },
  ];
  return (
    <section className="py-[60px] md:pt-[70px] md:pb-[80px]">
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="font-heading font-bold text-[36px] md:text-[53px] text-black leading-[1.2] mb-4">
            Is Your Marketing <em className="text-red not-italic">Always Next Week?</em>
          </h2>
          <p className="font-body text-[23px] md:text-[36px] text-navy leading-[1.2]">
            <strong>
              You know what you should be doing.
              <br />
              <em className="text-navy">There&apos;s just no time to do it.</em>
            </strong>
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {problems.map((p) => (
            <div key={p.title} className="flex items-start gap-3 px-5 py-5">
              <span className="text-red text-[20px] mt-1 shrink-0">&#10004;</span>
              <p className="font-body text-[21px] md:text-[23px] text-navy leading-[1.25]">
                <strong>{p.title}</strong> {p.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <GreenButton />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   OFFERS: front-door tune-ups
   ============================================================ */
function Offers() {
  const offers = [
    {
      heading: "Content in an Hour",
      price: "$250",
      body: "One hour on camera at The LAB in Gardena, with me asking the questions. You leave with 5 to 10 short videos, two longer ones, and the full recording.",
    },
    {
      heading: "Website Tune-Up",
      price: "$149",
      body: "An oil change and a detail for your website. I check it on a phone, fix what's stale (hours, photos, broken links, the first line people read) and send you a short list of what's next.",
    },
    {
      heading: "Social Tune-Up",
      price: "$99",
      body: "Same idea for Instagram, Facebook or LinkedIn. Your bio, photo, banner and link get freshened up, plus a pinned post that says what you do and three post ideas for this week.",
    },
    {
      heading: "Google + Reviews",
      price: "$99 setup, then $29/mo",
      body: "Your Google listing tuned up, a review link and QR code your happy customers can use in 20 seconds, and one email a month showing where you rank.",
    },
  ];
  return (
    <section
      id="offers"
      className="relative py-[80px] md:py-[120px] scroll-mt-24"
      style={{
        backgroundImage: "url(/images/bg-solutions.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0" style={{ backgroundColor: "rgba(255,255,255,0.9)" }} />
      <div className="relative max-w-[1170px] mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-heading text-[28px] md:text-[48px] text-black leading-[1.2] mb-2">
            <strong>Start Small. Start With a Tune-Up.</strong>
          </h2>
          <p className="font-heading font-bold text-red text-[24px] md:text-[40px]">
            <em>Here&apos;s What I Do.</em>
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {offers.map((o) => (
            <div key={o.heading} className="px-2">
              <h3 className="font-heading font-bold text-[24px] text-navy leading-[1.3] text-center mb-1">
                {o.heading}
              </h3>
              <p className="font-body text-orange text-[16px] md:text-[18px] uppercase tracking-[1px] text-center mb-4">
                <strong>{o.price}</strong>
              </p>
              <p className="font-body text-[17px] md:text-[18px] text-navy leading-[1.5]">
                {o.body}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center flex flex-col md:flex-row items-center justify-center gap-4">
          <GreenButton>Book a tune-up on a quick call</GreenButton>
          <LeadButton className="bg-white! text-navy! border-2 border-green hover:bg-cream!">
            Free: see where you rank on Google
          </LeadButton>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ABOUT + PROOF
   ============================================================ */
function AboutSection() {
  return (
    <section id="about" className="py-[80px] scroll-mt-24">
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2 text-center">
            <Image
              src="/images/ed-speaking.jpeg"
              alt="Ed Oyama teaching a marketing workshop"
              width={500}
              height={375}
              className="rounded-lg mx-auto mb-4"
              style={{ boxShadow: "2px 2px 2px 0 #707070" }}
            />
            <p className="font-body text-[20px] md:text-[24px] text-navy font-medium">
              <strong>Ed Oyama,</strong>
            </p>
            <p className="font-body text-[18px] md:text-[21px] text-navy font-medium italic">
              Marketing Coach, Gardena, California
            </p>
            <p className="font-body text-[15px] md:text-[17px] text-navy italic mt-2">
              Certified Business Made Simple Coach
              <br />
              Small Business Flight Plan Certified Coach
            </p>
          </div>
          <div className="md:w-1/2">
            <h2 className="font-heading text-[30px] md:text-[45px] text-black leading-[1.2] mb-6">
              <strong>Does it actually work?</strong>
            </h2>
            <p className="font-body text-[19px] md:text-[22px] text-navy leading-[1.35] font-medium mb-5">
              <strong>I run my own newsletter, What&apos;s New Torrance.</strong>{" "}
              I started it this fall. It has over 300 readers, plus a Santa
              Float map families use to find the sleigh.
            </p>
            <p className="font-body text-[19px] md:text-[22px] text-navy leading-[1.35] font-medium mb-5">
              <strong>I serve about 60 churches in Ohio</strong> with websites,
              Google and video, so a newcomer can see what Sunday looks like
              before they walk in.
            </p>
            <p className="font-body text-[19px] md:text-[22px] text-navy leading-[1.35] font-medium mb-5">
              <strong>A home dog groomer</strong>{" "}in Rancho Santa Margarita went
              to the top 3 on Google in under two months, and she&apos;s still
              there.
            </p>
            <p className="font-body text-[17px] md:text-[19px] text-navy leading-[1.45] mb-6">
              My business coaching lives at{" "}
              <Link href="https://edoyama.com" className="underline hover:text-green">
                edoyama.com
              </Link>
              . This site is where I do the marketing work with you.
            </p>
            <GreenButton />
          </div>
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
    <section className="bg-cream py-6">
      <div className="max-w-[1170px] mx-auto px-6">
        <p className="font-heading font-bold text-[18px] md:text-[23px] text-navy text-center mb-6">
          A FEW OF THE BUSINESSES AND ORGANIZATIONS I&apos;VE WORKED WITH:
        </p>
        <div
          className="bg-white rounded-[20px] flex flex-wrap items-center justify-center gap-6 md:gap-8 px-6 py-4"
          style={{ boxShadow: "2px 2px 2px 0 #707070" }}
        >
          {clients.map((c) => (
            <Image
              key={c.src}
              src={c.src}
              alt={c.alt}
              width={150}
              height={125}
              className="h-[56px] md:h-[100px] w-auto object-contain"
            />
          ))}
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
      step: "Step 1.",
      heading: "A Free 15-Minute Call",
      desc: "Tell me what you've tried and where it's stuck. I'll ask a few questions. No pitch.",
    },
    {
      step: "Step 2.",
      heading: "Start With a Tune-Up",
      desc: "One small, fixed-price job. You see how I work, and I learn your business.",
    },
    {
      step: "Step 3.",
      heading: "Keep Going, If It Fits",
      desc: "I take on a handful of ongoing clients: weekly content, website and Google care, or marketing coaching. If we're a fit, we talk about what's next.",
    },
  ];
  return (
    <section
      className="relative py-[80px] md:py-[120px]"
      style={{
        backgroundImage: "url(/images/bg-hero.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0" style={{ backgroundColor: "rgba(255,255,255,0.9)" }} />
      <div className="relative max-w-[1170px] mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="font-heading text-[32px] md:text-[48px] text-black leading-[1.2] mb-2">
            <strong>How does it work?</strong>
          </h2>
          <p className="font-body text-[21px] md:text-[23px] text-navy">
            Start small. Go further only if it&apos;s working.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {steps.map((s) => (
            <div key={s.step} className="px-5">
              <p className="font-body text-orange text-[14px] md:text-[18px] uppercase tracking-[2px] text-center mb-1">
                <strong>{s.step}</strong>
              </p>
              <h3 className="font-heading font-bold text-[24px] md:text-[25px] text-navy text-center leading-[1.3] mb-4">
                {s.heading}
              </h3>
              <p className="font-body text-[17px] md:text-[20px] text-navy leading-[1.5]">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <GreenButton />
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
    <section id="contact" className="py-[70px] md:pt-[100px] pb-[60px] scroll-mt-24">
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-10 md:gap-14">
          <div className="md:w-1/2">
            <h2 className="font-heading text-[30px] md:text-[38px] text-black leading-[1.2] mb-5">
              <strong>
                Churches and <em className="text-red not-italic">Nonprofits</em>
              </strong>
            </h2>
            <p className="font-body text-[18px] md:text-[21px] text-navy leading-[1.5] mb-4">
              I&apos;ll tell you what the work normally costs. Then you pay
              what you want. If I have room, I&apos;ll take the job.
            </p>
            <p className="font-body text-[18px] md:text-[21px] text-navy leading-[1.5]">
              Someone coming back to church after years away will google you
              first. I help make sure what they find feels like a welcome.
            </p>
          </div>
          <div
            className="md:w-1/2 bg-cream rounded-[20px] p-7 md:p-9"
            style={{ boxShadow: "2px 2px 2px 0 #707070" }}
          >
            <h2 className="font-heading text-[30px] md:text-[38px] text-black leading-[1.2] mb-5">
              <strong>What Would You Fix First?</strong>
            </h2>
            <p className="font-body text-[18px] md:text-[21px] text-navy leading-[1.5] mb-6">
              Tell me on a free 15-minute call. If I&apos;m not the right fit,
              I&apos;ll point you to someone who is.
            </p>
            <GreenButton />
            <p className="font-body text-[15px] md:text-[16px] text-navy mt-6">
              Need a brand-new website or app? That&apos;s my studio,{" "}
              <Link href="https://edodesign.co" className="underline hover:text-green">
                Edo Design Co.
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER (same layout as the original)
   ============================================================ */
function FooterLinks() {
  return (
    <section className="bg-cream py-5">
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start gap-8">
          <div className="md:w-[35%]">
            <Image src="/images/logo.png" alt="Super Simple Marketing" width={200} height={100} className="mb-4" />
            <p className="font-body text-[14px] text-navy font-medium leading-[1.3]">
              Super Simple Marketing is Ed Oyama&apos;s marketing coaching and
              content work for small businesses, churches and nonprofits, based
              in Gardena, California.
            </p>
          </div>
          <div className="md:w-[31%] pl-0 md:pl-10">
            <p className="font-body text-[20px] leading-[1.5]"><Link href="#offers" className="text-black hover:underline">Offers</Link></p>
            <p className="font-body text-[20px] leading-[1.5]"><Link href="#about" className="text-black hover:underline">About</Link></p>
            <p className="font-body text-[20px] leading-[1.5]"><Link href="#contact" className="text-black hover:underline">Contact</Link></p>
          </div>
          <div className="md:w-[33%] pl-0 md:pl-10">
            <p className="font-body text-[20px] leading-[1.5]"><Link href="/terms" className="text-black hover:underline">Terms of Service</Link></p>
            <p className="font-body text-[20px] leading-[1.5]"><Link href="/privacy" className="text-black hover:underline">Privacy Policy</Link></p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CopyrightFooter() {
  const socials = [
    { icon: "/images/social-fb.png", url: "https://www.facebook.com/supersimplemarketing.net", alt: "Facebook" },
    { icon: "/images/social-yt.png", url: "https://www.youtube.com/@itsedoyama", alt: "YouTube" },
    { icon: "/images/social-li.png", url: "https://www.linkedin.com/in/edoyama/", alt: "LinkedIn" },
  ];
  return (
    <footer className="bg-black py-4">
      <div className="max-w-[1170px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-footer text-[12px] text-center md:text-left">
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
    <>
      <Nav />
      <Hero />
      <ServicePills />
      <Workshop />
      <ProblemSection />
      <Offers />
      <AboutSection />
      <LogosBar />
      <HowItWorks />
      <CtaSection />
      <FooterLinks />
      <CopyrightFooter />
      <LeadDialog />
    </>
  );
}
