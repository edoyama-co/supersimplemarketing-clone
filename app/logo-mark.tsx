"use client";

import Image from "next/image";
import { useState } from "react";

/*
  The S bubble logo. On hover the S squashes, stretches, and pops a bar out
  its top and bottom so it reads as a "$" (the message is the money).
  The bubble shakes from its tail, action lines flash, and on mouse-out the
  bar gets sucked back in. Layers: logo-bubble.png + logo-s-letter.png
  (split from logo-s.png; recomposite matches the original).
  S bounds in the 191x192 source: x 53-137, y 45-146 (center x ~49.7%).
*/
export function LogoMark({ className = "" }: { className?: string }) {
  const [s, setS] = useState<"" | "in" | "out">("");
  return (
    <span
      className={`ssm-logo relative inline-block shrink-0 ${className}`}
      data-s={s}
      onMouseEnter={() => setS("in")}
      onMouseLeave={() => setS((v) => (v ? "out" : v))}
      aria-hidden="true"
    >
      <span className="ssm-bubble absolute inset-0">
        <Image src="/images/v3/logo-bubble.png" alt="" width={191} height={192} className="w-full h-full" priority />
      </span>
      <span className="ssm-letter absolute inset-0">
        <i className="ssm-nub ssm-nub-top" />
        <i className="ssm-nub ssm-nub-bot" />
        <Image src="/images/v3/logo-s-letter.png" alt="" width={191} height={192} className="relative w-full h-full" priority />
      </span>
      <svg className="ssm-lines" viewBox="-40 -40 180 180" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
        <path pathLength={1} d="M22 2 L16 -6" />
        <path pathLength={1} d="M10 18 L0 14" />
        <path pathLength={1} d="M78 2 L84 -6" />
        <path pathLength={1} d="M90 18 L100 14" />
        <path pathLength={1} d="M96 52 L106 53" />
      </svg>
      <style>{`
        .ssm-logo{overflow:visible}
        .ssm-bubble{transform-origin:45% 60%}
        .ssm-letter{transform-origin:50% 62%}
        .ssm-nub{position:absolute;left:46%;width:7.6%;height:12%;background:#fff;border-radius:2px;transform:scaleY(0)}
        .ssm-nub-top{top:13.5%;transform-origin:50% 100%}
        .ssm-nub-bot{top:74.5%;transform-origin:50% 0%}
        .ssm-lines{position:absolute;inset:-40%;width:180%;height:180%;pointer-events:none;opacity:0}
        .ssm-lines path{stroke-dasharray:1;stroke-dashoffset:1}

        .ssm-logo[data-s=in] .ssm-letter{animation:ssmS-pop .72s both}
        .ssm-logo[data-s=in] .ssm-nub{animation:ssmNub-pop .72s both}
        .ssm-logo[data-s=in] .ssm-bubble{animation:ssmShake .72s both}
        .ssm-logo[data-s=in] .ssm-lines{animation:ssmLines .72s both}
        .ssm-logo[data-s=in] .ssm-lines path{animation:ssmDraw .72s both}
        .ssm-logo[data-s=out] .ssm-letter{animation:ssmS-suck .42s both}
        .ssm-logo[data-s=out] .ssm-nub{animation:ssmNub-suck .42s both}
        .ssm-logo[data-s=out] .ssm-bubble{animation:ssmNudge .42s both}

        @keyframes ssmS-pop{
          0%{transform:scale(1,1);animation-timing-function:cubic-bezier(.4,0,.6,1)}
          16%{transform:scale(1.12,.84);animation-timing-function:cubic-bezier(.3,0,.2,1)}
          38%{transform:scale(.9,1.16);animation-timing-function:cubic-bezier(.4,0,.6,1)}
          56%{transform:scale(1.05,.95)}
          74%{transform:scale(.985,1.02)}
          100%{transform:scale(1,1)}}
        @keyframes ssmNub-pop{
          0%,30%{transform:scaleY(0);animation-timing-function:cubic-bezier(.2,.9,.3,1)}
          50%{transform:scaleY(1.4);animation-timing-function:cubic-bezier(.4,0,.6,1)}
          66%{transform:scaleY(.82)}
          82%{transform:scaleY(1.07)}
          100%{transform:scaleY(1)}}
        @keyframes ssmShake{
          0%{transform:scale(1) rotate(0);animation-timing-function:cubic-bezier(.4,0,.6,1)}
          18%{transform:scale(.88) rotate(0);animation-timing-function:cubic-bezier(.3,0,.2,1)}
          40%{transform:scale(1.12) rotate(-6deg);animation-timing-function:cubic-bezier(.4,0,.6,1)}
          52%{transform:scale(.97) rotate(5deg)}
          64%{transform:scale(1.04) rotate(-3deg)}
          76%{transform:scale(.99) rotate(1.5deg)}
          88%{transform:scale(1.01) rotate(-.5deg)}
          100%{transform:scale(1) rotate(0)}}
        @keyframes ssmLines{0%,36%{opacity:0;transform:scale(.92)}42%{opacity:1}54%{opacity:1;transform:scale(1.05)}64%,100%{opacity:0;transform:scale(1.08)}}
        @keyframes ssmDraw{0%,36%{stroke-dashoffset:1}46%,100%{stroke-dashoffset:0}}
        @keyframes ssmNub-suck{
          0%{transform:scaleY(1);animation-timing-function:cubic-bezier(.4,0,.6,1)}
          28%{transform:scaleY(1.16);animation-timing-function:cubic-bezier(.6,0,.85,.3)}
          70%,100%{transform:scaleY(0)}}
        @keyframes ssmS-suck{
          0%,62%{transform:scale(1,1);animation-timing-function:cubic-bezier(.3,0,.2,1)}
          76%{transform:scale(1.07,.93)}
          90%{transform:scale(.98,1.02)}
          100%{transform:scale(1,1)}}
        @keyframes ssmNudge{0%,58%{transform:scale(1) rotate(0);animation-timing-function:cubic-bezier(.4,0,.6,1)}74%{transform:scale(.93) rotate(2deg);animation-timing-function:cubic-bezier(.3,0,.2,1)}88%{transform:scale(1.03) rotate(-.5deg)}100%{transform:scale(1) rotate(0)}}

        @media (prefers-reduced-motion:reduce){
          .ssm-logo[data-s] *{animation:none!important}
          .ssm-logo[data-s=in] .ssm-nub{transform:scaleY(1)}
        }
      `}</style>
    </span>
  );
}
