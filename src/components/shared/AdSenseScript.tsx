

"use client";

import { useEffect } from "react";

/**
 * AdSense script injected dynamically after hydration is complete.
 * This ensures it doesn't block critical rendering metrics (FCP, LCP, TBT)
 * on slow mobile devices and avoids Next.js Script console warning attributes.
 */
export default function AdSenseScript() {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      return;
    }
    const timer = setTimeout(() => {
      const script = document.createElement("script");
      script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2175549685919871";
      script.async = true;
      script.crossOrigin = "anonymous";
      document.body.appendChild(script);
    }, 2000); // 2-second delay protects mobile TBT and FCP
    return () => clearTimeout(timer);
  }, []);

  return null;
}
