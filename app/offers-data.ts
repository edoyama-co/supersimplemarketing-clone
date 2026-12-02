/* One list of tune-ups for the homepage and /services.
   `homepage: false` keeps an offer on the full menu only (Ed, Dec 2: "lead with less"). */

export type Offer = {
  heading: string;
  price: string;
  body: string;
  bg: string;
  img: string;
  alt: string;
  w: number;
  h: number;
  pos: string;
  homepage: boolean;
};

export const OFFERS: Offer[] = [
  {
    heading: "Content in an Hour",
    price: "$250",
    body: "One hour on camera at The LAB in Gardena, with me asking the questions. You say your message ten different ways and leave with 5 to 10 short videos, two longer ones, and the full recording.",
    bg: "bg-ssm-orange",
    img: "/images/v3/ed-studio.webp",
    alt: "Ed at his desk with a camera light",
    w: 480,
    h: 640,
    pos: "object-center",
    homepage: true,
  },
  {
    heading: "Website Tune-Up",
    price: "$149",
    body: "I put your message on your homepage, in the order that gets people to call: what you offer, why it matters, and one clear button. I check it on a phone and fix what's stale (hours, photos, broken links).",
    bg: "bg-ssm-yellow",
    img: "/images/v3/ed-mezzanine-casual-lean.webp",
    alt: "Ed leaning on a mezzanine railing",
    w: 1200,
    h: 900,
    pos: "object-center",
    homepage: true,
  },
  {
    heading: "Social Tune-Up",
    price: "$99",
    body: "Your bio, photo, banner and pinned post say your message in one line, on Instagram, Facebook or LinkedIn. Plus three post ideas for this week.",
    bg: "bg-ssm-sky",
    img: "/images/v3/ed-meshworkshop.webp",
    alt: "Ed taking a selfie with a workshop crowd",
    w: 2048,
    h: 1536,
    pos: "object-left",
    homepage: true,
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
    homepage: false,
  },
];
