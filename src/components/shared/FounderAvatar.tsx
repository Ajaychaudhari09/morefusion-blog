"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface FounderAvatarProps {
  className?: string;
  sizeClassName?: string;
  priority?: boolean;
}

export default function FounderAvatar({
  className,
  sizeClassName = "w-40 h-40 md:w-52 md:h-52",
  priority = false,
}: FounderAvatarProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={cn(
        "relative shrink-0 rounded-[2.5rem] overflow-hidden border-4 border-slate-100 dark:border-slate-800 shadow-xl bg-slate-100 dark:bg-slate-900 aspect-square transition-all duration-300",
        sizeClassName,
        className
      )}
    >
      {!imgError ? (
        <Image
          src="/assets/founder.jpg"
          alt="Ajay Chaudhari - Founder & Lead Engineer of MoreFusion"
          fill
          priority={priority}
          sizes="(max-width: 768px) 160px, 208px"
          className="object-cover transition-transform duration-500 hover:scale-105"
          onError={() => setImgError(true)}
        />
      ) : (
        /* Neutral Branded Monogram Fallback */
        <div className="w-full h-full flex flex-col items-center justify-center bg-linear-to-br from-slate-900 via-primary/80 to-slate-950 text-white p-4 text-center select-none">
          <span className="text-3xl sm:text-4xl font-black tracking-wider text-white drop-shadow-md">
            AC
          </span>
          <span className="text-[10px] font-black uppercase tracking-widest text-white/80 mt-1">
            Ajay Chaudhari
          </span>
        </div>
      )}
    </div>
  );
}

