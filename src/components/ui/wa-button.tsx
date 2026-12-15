"use client";

import { track } from "@vercel/analytics";
import type { ReactNode } from "react";
import { waLink } from "@/lib/wa";
import { WhatsappIcon } from "./icons";
import { btnPrimary } from "./button-styles";

type WaButtonProps = {
  /** Label lokasi tombol untuk analytics, contoh "hero" atau "layanan:ganti-oli". */
  location: string;
  message?: string;
  children?: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function WaButton({
  location,
  message,
  children,
  className = btnPrimary,
  ariaLabel,
}: WaButtonProps) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => {
        track("wa_click", { location });
      }}
      className={className}
    >
      <WhatsappIcon className="size-5 shrink-0" />
      {children ?? "Chat WhatsApp"}
    </a>
  );
}
