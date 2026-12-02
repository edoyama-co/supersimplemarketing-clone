import Image from "next/image";
import Link from "next/link";

/* Shared pieces for the v3 look (homepage + /services). */

export const BOOKING_URL = "https://tidycal.com/edoyama/quick-connect";
export const WORKSHOP_URL = "https://edoyama.com/next10";
export const wrap = "max-w-[1200px] mx-auto px-5 md:px-8";

export function OrangeButton({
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

export function OutlineButton({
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
export function Nav() {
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
            ["/#offers", "Offers"],
            ["/#about", "About"],
            ["/#contact", "Contact"],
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
   FOOTER
   ============================================================ */
export function Footer() {
  const socials = [
    { icon: "/images/social-fb.png", url: "https://www.facebook.com/supersimplemarketing.net", alt: "Facebook" },
    { icon: "/images/social-yt.png", url: "https://www.youtube.com/@itsedoyama", alt: "YouTube" },
    { icon: "/images/social-li.png", url: "https://www.linkedin.com/in/edoyama/", alt: "LinkedIn" },
  ];
  const links = [
    ["/#offers", "Offers"],
    ["/services", "Everything I do"],
    ["/#about", "About"],
    ["/#contact", "Contact"],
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

