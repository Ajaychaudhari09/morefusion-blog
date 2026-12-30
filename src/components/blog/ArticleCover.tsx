"use client";

import { useState } from "react";
import Image from "next/image";

export default function ArticleCover({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState<string>();
  if (failed === src) return <div className="reading-image" role="img" aria-label="Cover image unavailable" style={{background:"#e5eff9"}} />;

  return <div className="reading-image">
    <Image src={src} alt={alt} fill preload sizes="(max-width: 1100px) 100vw, 1080px"
      unoptimized={src.startsWith("http")} onError={() => setFailed(src)} />
  </div>;
}
