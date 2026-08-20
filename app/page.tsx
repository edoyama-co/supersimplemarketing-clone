import Image from "next/image";
import Link from "next/link";
import { LeadButton, LeadDialog } from "./LeadCta";

const BOOKING_URL = "https://tidycal.com/edoyama/15-minute-meeting";

const GreenButton = LeadButton;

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
            className="h-[60px] md:h-[100px] w-auto"
            priority
          />
        </Link>

        <div className="flex items-center gap-4 md:gap-8">
          <Link
            href="#about"
            className="hidden md:inline text-navy hover:text-green font-heading font-bold text-[16px] transition-colors"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="hidden md:inline text-navy hover:text-green font-heading font-bold text-[16px] transition-colors"
          >
            Contact
          </Link>
          <GreenButton className="text-[15px]!">
            See where you rank on Google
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
      className="relative bg-white py-5 md:py-[60px]"
      style={{
        backgroundImage: "url(/images/bg-hero.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Left content */}
          <div className="md:w-[54.4%] order-2 md:order-1">
            {/* Mobile image */}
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
              className="font-heading font-bold text-[33px] md:text-[55px] text-white leading-[1.3] mb-4"
              style={{ textShadow: "2px 2px 2px #787878" }}
            >
              Get Calls From Google.
            </h1>
            <h2 className="font-body font-bold text-[25px] md:text-[30px] text-navy leading-[1.3] mb-6">
              Google is the #1 website in the world. We make sure it sends
              customers to you, not your competition.
            </h2>
            <GreenButton>See where you rank on Google</GreenButton>
          </div>

          {/* Right image (desktop) */}
          <div className="hidden md:block md:w-[45.6%] order-1 md:order-2">
            <Image
              src="/images/ed-headshot.jpeg"
              alt="Ed Oyama"
              width={500}
              height={500}
              className="rounded-lg w-full"
              style={{ boxShadow: "2px 2px 9px 0 #707070" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SERVICE PILLS
   ============================================================ */
function ServicePills() {
  const pills = [
    "LOCAL SEO",
    "REVIEW MAGNETS",
    "GOOGLE BUSINESS PROFILE",
  ];

  return (
    <section className="-mt-[50px] relative z-10">
      <div className="max-w-[1170px] mx-auto px-6">
        <div
          className="bg-white rounded-[10px] flex flex-col md:flex-row"
          style={{ boxShadow: "2px 2px 2px 0 #707070" }}
        >
          {pills.map((pill) => (
            <div
              key={pill}
              className="flex-1 py-5 px-4 text-center font-heading font-bold text-[17px] text-navy"
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PROBLEM SECTION
   ============================================================ */
function ProblemSection() {
  const problems = [
    {
      title: "Missed calls:",
      desc: "People search for what you do every single day, and they call whoever Google shows them first.",
    },
    {
      title: "A stale listing:",
      desc: "Few reviews, old photos, no activity. Google quietly stops showing you.",
    },
    {
      title: "Hidden losses:",
      desc: "Worst of all, you never see the customers you never got.",
    },
  ];

  return (
    <section className="py-10 md:pt-[40px] pb-[80px]">
      <div className="max-w-[1170px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="font-heading font-bold text-[40px] md:text-[53px] text-black leading-[1.2] mb-4">
            Is Your Business{" "}
            <em className="text-red not-italic">Invisible on Google?</em>
          </h2>
          <p className="font-body text-[25px] md:text-[41px] text-navy leading-[1.1]">
            <strong>
              No one googles &ldquo;plumber near me&rdquo; for fun.
              <br />
              <em className="text-navy">Those are customers ready to book.</em>
            </strong>
          </p>
        </div>

        {/* Bullet points */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {problems.map((p) => (
            <div key={p.title} className="flex items-start gap-3 px-5 py-5">
              <span className="text-red text-[20px] mt-1 shrink-0">&#10004;</span>
              <p className="font-body text-[23px] md:text-[25px] text-navy leading-[1.2]">
                <strong>{p.title}</strong> {p.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <GreenButton>See where you rank on Google</GreenButton>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SOLUTIONS SECTION
   ============================================================ */
function SolutionsSection() {
  const solutions = [
    {
      heading: "Reviews on Autopilot",
      body: "Your own review link and QR code make leaving a review a 20 second favor for your happy customers. Fresh reviews are the single biggest signal Google looks for, and your customers already want to give them.",
    },
    {
      heading: "A Listing That Works",
      body: "We tune up your Google Business Profile: the right categories, current photos, a fresh post every month, and a reply to every review within a day. Google rewards businesses that look alive, because most don't.",
    },
    {
      heading: "Proof Every Month",
      body: "Once a month you get one simple email: a map of where you rank across your city, the reviews that came in, and the calls and clicks your listing produced. You see it working, or we see what to fix.",
    },
  ];

  return (
    <section
      className="relative py-[80px] md:py-[140px]"
      style={{
        backgroundImage: "url(/images/bg-solutions.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
      />
      <div className="relative max-w-[1170px] mx-auto px-6">
        {/* Big heading */}
        <div className="text-center mb-12 rounded-t-[20px]">
          <h2 className="font-heading text-[25px] md:text-[48px] text-black leading-[1.2] mb-2">
            <strong>If You&apos;re Not Getting Calls From Google,</strong>
            <br />
            <strong>It Can Be a Quick and Easy Fix.</strong>
          </h2>
          <p className="font-heading font-bold text-red text-[25px] md:text-[48px]">
            <em>Here&apos;s What We Do.</em>
          </p>
        </div>

        {/* Three columns */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {solutions.map((s) => (
            <div key={s.heading} className="px-5">
              <h3 className="font-heading font-bold text-[25px] text-navy leading-[1.3] text-center mb-4">
                {s.heading}
              </h3>
              <p className="font-body text-[16px] md:text-[20px] text-navy leading-[1.5]">
                {s.body}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center rounded-b-[25px] pb-[40px]">
          <GreenButton>See where you rank on Google</GreenButton>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ABOUT / CASE STUDY SECTION
   ============================================================ */
function AboutSection() {
  return (
    <section id="about" className="py-[80px] md:py-[80px]">
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left: Ed photo + title */}
          <div className="md:w-1/2 text-center">
            <Image
              src="/images/ed-speaking.jpeg"
              alt="Ed Oyama speaking"
              width={500}
              height={500}
              className="rounded-lg mx-auto mb-4"
              style={{ boxShadow: "2px 2px 2px 0 #707070" }}
            />
            <p className="font-body text-[20px] md:text-[24px] text-navy font-medium">
              <strong>Ed Oyama,</strong>
            </p>
            <p className="font-body text-[20px] md:text-[24px] text-navy font-medium italic">
              Marketing Consultant and Keynote Speaker
            </p>
            <p className="font-body text-[20px] md:text-[24px] text-navy font-medium italic">
              Gardena, California
            </p>
          </div>

          {/* Right: case study */}
          <div className="md:w-1/2">
            <h2 className="font-heading text-[28px] md:text-[45px] text-black leading-[1.2] mb-6">
              <strong>Does it actually work?</strong>
            </h2>
            <p className="font-body text-[20px] md:text-[24px] text-navy leading-[1.3] font-medium mb-6">
              <strong>We did this for a home dog groomer</strong>{" "}
              in Rancho Santa Margarita. She went to the top 3 on Google in under two
              months. Months later, with zero extra effort on her part,
              she&apos;s still there, and the calls still come.
            </p>
            <p className="font-body text-[20px] md:text-[24px] text-navy leading-[1.3] font-medium mb-6">
              I run a small business too. I ignored this stuff for years because
              it sounded like a whole project. It isn&apos;t. It&apos;s a
              handful of things done right, and then kept right.
            </p>
            <div className="mt-8">
              <GreenButton>See where you rank on Google</GreenButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   LOGOS BAR (Desktop only)
   ============================================================ */
function LogosBar() {
  const clients = [
    { src: "/images/client-1.png", alt: "Client logo" },
    { src: "/images/client-2.jpeg", alt: "Client logo" },
    { src: "/images/client-3.png", alt: "Client logo" },
    { src: "/images/client-4.png", alt: "Client logo" },
    { src: "/images/client-5.jpeg", alt: "Client logo" },
  ];

  return (
    <section className="hidden md:block bg-cream py-5">
      <div className="max-w-[1170px] mx-auto px-6">
        <p className="font-heading font-bold text-[23px] text-navy text-center mb-6">
          A FEW OF THE BUSINESSES AND ORGANIZATIONS WE&apos;VE WORKED WITH:
        </p>
        <div
          className="bg-white rounded-[20px] flex flex-wrap items-center justify-center gap-8 px-6 py-4"
          style={{ boxShadow: "2px 2px 2px 0 #707070" }}
        >
          {clients.map((c, i) => (
            <Image
              key={i}
              src={c.src}
              alt={c.alt}
              width={150}
              height={125}
              className="h-[80px] md:h-[100px] w-auto object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   HOW IT WORKS
   ============================================================ */
function HowItWorks() {
  const steps = [
    {
      step: "Step 1.",
      heading: "See Where You Rank",
      desc: "Send us your business name. We'll send back a simple map of where you show up on Google across your city, free. No call required, no strings.",
    },
    {
      step: "Step 2.",
      heading: "We Fix Your Google",
      desc: "Listing tuned up, review link and QR code set up. You approve it. That's your whole job.",
    },
    {
      step: "Step 3.",
      heading: "The Calls Come",
      desc: "Your happy customers do the rest, one 20 second review at a time. Every month you get one email showing where you rank and what came in.",
    },
  ];

  return (
    <section
      className="relative py-[80px] md:py-[140px]"
      style={{
        backgroundImage: "url(/images/bg-hero.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
      />
      <div className="relative max-w-[1170px] mx-auto px-6">
        <div className="text-center mb-8 rounded-t-[25px]">
          <h2 className="font-heading text-[32px] md:text-[48px] text-black leading-[1.2] mb-2">
            <strong>How does it work?</strong>
          </h2>
          <p className="font-body text-[23px] text-navy">
            Three simple steps, and only one of them involves you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {steps.map((s) => (
            <div key={s.step} className="px-5">
              <p className="font-body text-orange text-[12px] md:text-[18px] uppercase tracking-[2px] text-center mb-1">
                <strong>{s.step}</strong>
              </p>
              <h3 className="font-heading font-bold text-[25px] md:text-[25px] text-navy text-center leading-[1.3] mb-4">
                {s.heading}
              </h3>
              <p className="font-body text-[16px] md:text-[20px] text-navy leading-[1.5]">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center rounded-b-[25px] pb-[40px]">
          <GreenButton>See where you rank on Google</GreenButton>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CTA SECTION
   ============================================================ */
function CtaSection() {
  return (
    <section id="contact" className="py-[60px] md:pt-[100px] pb-[40px]">
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left: image */}
          <div className="md:w-1/2">
            <Image
              src="/images/ed-cta.jpeg"
              alt="Ed Oyama"
              width={600}
              height={600}
              className="rounded-lg w-full"
              style={{ boxShadow: "2px 2px 2px 0 #707070" }}
            />
          </div>

          {/* Right: copy */}
          <div className="md:w-1/2">
            <h2 className="font-heading text-[32px] md:text-[38px] text-black leading-[1.2] mb-6">
              <strong>
                Stop Losing Customers You Never Knew You Had.
              </strong>
            </h2>
            <p className="font-body text-[18px] md:text-[21px] text-navy leading-[1.5] mb-4">
              Simple, honest pricing: $99 to set everything up, then $29 a
              month to keep your reviews coming, your listing fresh, and your
              monthly proof email landing. The cheapest comparable tool out
              there is $75 a month, and it doesn&apos;t come with a human.
            </p>
            <p className="font-body text-[18px] md:text-[21px] text-navy leading-[1.5] mb-8">
              Start with a free look at where you rank. If it shows
              you&apos;re already winning Google, we&apos;ll tell you that and
              shake your hand. If it doesn&apos;t, you&apos;ll know exactly
              what it&apos;s costing you.
            </p>
            <div className="text-center md:text-left flex flex-col md:flex-row items-center gap-4">
              <GreenButton>See where you rank on Google</GreenButton>
              <Link
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading font-bold text-[16px] text-navy hover:text-green underline transition-colors"
              >
                or book a quick 15 minute call
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER LINKS
   ============================================================ */
function FooterLinks() {
  return (
    <section className="bg-cream py-5">
      <div className="max-w-[1170px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start gap-8">
          {/* Logo + blurb */}
          <div className="md:w-[35%]">
            <Image
              src="/images/logo.png"
              alt="Super Simple Marketing"
              width={200}
              height={100}
              className="mb-4"
            />
            <p className="font-body text-[14px] text-navy font-medium leading-[1.3]">
              Super Simple Marketing helps local businesses get found on
              Google, the #1 website in the world, so the customers already
              searching for them become the customers who call.
            </p>
          </div>

          {/* Nav links */}
          <div className="md:w-[31%] pl-0 md:pl-10">
            <p className="font-body text-[20px] text-navy leading-[1.5]">
              <Link href="#about" className="text-black hover:underline">
                About
              </Link>
            </p>
            <p className="font-body text-[20px] text-navy leading-[1.5]">
              <Link href="#contact" className="text-black hover:underline">
                Contact
              </Link>
            </p>
          </div>

          {/* Legal links */}
          <div className="md:w-[33%] pl-0 md:pl-10">
            <p className="font-body text-[20px] text-navy leading-[1.5]">
              <Link href="/terms" className="text-black hover:underline">
                Terms of Service
              </Link>
            </p>
            <p className="font-body text-[20px] text-navy leading-[1.5]">
              <Link href="/privacy" className="text-black hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   COPYRIGHT FOOTER
   ============================================================ */
function CopyrightFooter() {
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
      <ProblemSection />
      <SolutionsSection />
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
