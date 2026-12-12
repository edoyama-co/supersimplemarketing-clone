"use client";

/* Download button for the free message sheet. Fires a GA4 "freebie_download"
   event (G-8PJ8L3SC35, loaded in page.tsx) before the browser opens the PDF. */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const PDF_URL = "/message/score-your-message.pdf";

export function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={PDF_URL}
      onClick={() =>
        window.gtag?.("event", "freebie_download", {
          freebie: "score-your-message",
          file_name: "score-your-message.pdf",
          transport_type: "beacon",
        })
      }
      className={`inline-block bg-ssm-orange hover:bg-ssm-orange-hover text-white font-chunky! font-extrabold text-[18px] md:text-[21px] px-8 py-4 md:py-5 rounded-full transition-colors text-center ${className}`}
    >
      Download the sheet (PDF)
    </a>
  );
}
