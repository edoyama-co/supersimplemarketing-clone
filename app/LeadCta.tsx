"use client";

import { useState } from "react";

const FALLBACK_MAILTO =
  "mailto:ed@edodesign.co?subject=Where%20do%20I%20rank%20on%20Google%3F&body=Hi%20Ed%2C%20my%20business%20is%3A%20";

const DIALOG_ID = "rank-check-dialog";

export function LeadButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        const d = document.getElementById(DIALOG_ID) as HTMLDialogElement | null;
        d?.showModal();
      }}
      className={`inline-block cursor-pointer bg-green hover:bg-green-hover text-white font-heading font-bold text-[15px] md:text-[20px] px-5 py-4 rounded-[25px] transition-colors text-center ${className}`}
    >
      {children}
    </button>
  );
}

export function LeadForm({
  source,
  onDone,
}: {
  source?: string;
  onDone?: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (source) data.source = source;

    setStatus("sending");
    // The thank-you state must only appear after the backend confirms delivery.
    // A dead endpoint that thanks people anyway silently eats leads (see the
    // RPM review page, Apr-Aug 2026). Do not make this fire-and-forget.
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!result || result.ok !== true) throw new Error("not delivered");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full bg-[#e9ecef] rounded-[5px] px-4 py-3 font-body text-[15px] text-navy outline-none placeholder:text-[#8a959b]";
  const labelClass =
    "block text-left font-body text-[14px] text-navy font-bold mb-1";

  if (status === "sent") {
    return (
      <div className="text-center py-6">
        <h3 className="font-heading font-bold text-[24px] text-navy mb-3">
          Got it!
        </h3>
        <p className="font-body text-[17px] text-navy leading-[1.5] mb-6">
          Your map is on the way. We usually send it within one business day.
          Keep an eye out for an email from ed@edodesign.co.
        </p>
        {onDone && (
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              onDone();
            }}
            className="inline-block cursor-pointer bg-green hover:bg-green-hover text-white font-heading font-bold text-[16px] px-5 py-3 rounded-[25px] transition-colors"
          >
            Done
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
              <div className="mb-3">
                <label htmlFor="lead-name" className={labelClass}>
                  Your name
                </label>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  required
                  placeholder="First and last name"
                  className={inputClass}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="lead-business" className={labelClass}>
                  Business name
                </label>
                <input
                  id="lead-business"
                  name="business"
                  type="text"
                  required
                  placeholder="Business name and city"
                  className={inputClass}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="lead-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="lead-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Where we send your map"
                  className={inputClass}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="lead-phone" className={labelClass}>
                  Phone <span className="font-normal">(optional)</span>
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  placeholder="Phone number"
                  className={inputClass}
                />
              </div>
              <div className="mb-5">
                <label htmlFor="lead-website" className={labelClass}>
                  Website <span className="font-normal">(optional)</span>
                </label>
                <input
                  id="lead-website"
                  name="website"
                  type="text"
                  placeholder="yourbusiness.com"
                  className={inputClass}
                />
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="mb-4 rounded-[5px] border border-red bg-[#fff5f5] px-3 py-2 font-body text-[14px] text-red leading-[1.4] text-left"
                >
                  Sorry, that didn&apos;t send. Please try again, or email us
                  directly at{" "}
                  <a href={FALLBACK_MAILTO} className="underline">
                    ed@edodesign.co
                  </a>
                  . We do want to hear from you.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full cursor-pointer bg-green hover:bg-green-hover disabled:bg-[#8a9296] text-white font-heading font-bold text-[17px] px-5 py-3 rounded-[25px] transition-colors"
              >
                {status === "sending" ? "Sending..." : "Send me my map"}
              </button>
              <p className="mt-3 text-center font-body text-[12px] text-[#8a959b]">
                No spam, no obligation. We look, we send it, that&apos;s it.
              </p>
    </form>
  );
}

export function LeadDialog() {
  function close() {
    const d = document.getElementById(DIALOG_ID) as HTMLDialogElement | null;
    d?.close();
  }

  return (
    <dialog
      id={DIALOG_ID}
      className="m-auto w-[92vw] max-w-[480px] rounded-[10px] p-0 border-0"
      style={{ boxShadow: "2px 2px 15px rgba(0,0,0,0.3)" }}
    >
      <div className="relative p-6 md:p-8">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-4 text-[26px] leading-none text-navy hover:text-green cursor-pointer"
        >
          &times;
        </button>
        <h3 className="font-heading font-bold text-[22px] md:text-[26px] text-navy mb-2 pr-6">
          See where you rank on Google
        </h3>
        <p className="font-body text-[15px] text-navy leading-[1.4] mb-5">
          Tell us where to look and where to send it. Free, no call, no
          strings.
        </p>
        <LeadForm source="homepage" onDone={close} />
      </div>
    </dialog>
  );
}
