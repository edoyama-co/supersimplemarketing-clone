"use client";

import { useEffect } from "react";

// Pass a discount code from the page URL through to Stripe checkout.
// supersimplemarketing.net/messaging?code=BNI makes every buy.stripe.com link on the page
// open with the code already applied (Stripe Payment Links read ?prefilled_promo_code=).
// The code must exist as an active promotion code in Stripe; unknown codes are simply ignored there.
export default function PromoCodeLinks() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("code") ?? params.get("prefilled_promo_code") ?? "";
    const code = raw.trim().toUpperCase();
    if (!/^[A-Z0-9_-]{2,40}$/.test(code)) return;
    document.querySelectorAll<HTMLAnchorElement>('a[href^="https://buy.stripe.com/"]').forEach((a) => {
      const url = new URL(a.href);
      url.searchParams.set("prefilled_promo_code", code);
      a.href = url.toString();
    });
  }, []);
  return null;
}
