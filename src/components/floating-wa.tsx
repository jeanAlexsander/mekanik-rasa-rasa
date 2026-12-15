"use client";

import { track } from "@vercel/analytics";
import { waLink } from "@/lib/wa";
import { WhatsappIcon } from "@/components/ui/icons";

export function FloatingWa() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        track("wa_click", { location: "floating" });
      }}
      aria-label="Chat WhatsApp M2R Garage"
      className="floating-wa fixed bottom-5 right-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-magenta text-ink shadow-lg shadow-magenta/20 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta sm:bottom-7 sm:right-7 sm:size-16"
    >
      <WhatsappIcon className="size-7 sm:size-8" />
    </a>
  );
}
