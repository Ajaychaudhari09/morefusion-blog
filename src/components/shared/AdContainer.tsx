"use client";

import React, { useEffect } from "react";

interface AdContainerProps {
  slot: string;
  /** Height reservation to prevent Cumulative Layout Shift (CLS). Default: 280px */
  height?: string;
  className?: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  label?: string;
}

/**
 * AdSense ad unit with CLS prevention.
 * - Always reserves space via minHeight before the ad loads.
 * - The outer div uses `contain: layout style` to isolate layout impact.
 * - Accessible: has aria-label and role="complementary".
 */
export default function AdContainer({
  slot,
  height = "280px",
  className = "",
  format = "auto",
  label = "Advertisement",
}: AdContainerProps) {
  useEffect(() => {
    try {
      // @ts-expect-error — adsbygoogle is injected by AdSense script
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Silently fail in local dev — AdSense script may not be loaded
    }
  }, [slot]);

  return (
    <aside
      role="complementary"
      aria-label={label}
      style={{
        minHeight: height,
        contain: "layout style",
      }}
      className={`ad-slot-reserved w-full flex flex-col items-center justify-center bg-slate-50/50 rounded-2xl border border-slate-100 my-8 overflow-hidden relative ${className}`}
    >
      <span
        className="absolute top-2 right-4 text-[9px] font-black uppercase tracking-widest text-slate-400 z-10 pointer-events-none select-none"
        aria-hidden="true"
      >
        Advertisement
      </span>
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%", height }}
        data-ad-client="ca-pub-2175549685919871"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
