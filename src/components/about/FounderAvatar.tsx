"use client";

import React, { useState } from "react";
import Image from "next/image";

const FOUNDER_IMAGE_URL =
  "https://res.cloudinary.com/damfcrt68/image/upload/v1797595729/MessageLab_Onwer_Logo_ay9dlr.jpg";

export function FounderAvatar() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs ring-2 ring-white shrink-0">
      {!hasError ? (
        <Image
          src={FOUNDER_IMAGE_URL}
          alt="Md. Tanvir Rahman"
          fill
          sizes="72px"
          className="object-cover object-center"
          onError={() => setHasError(true)}
          priority={false}
        />
      ) : (
        <div
          aria-label="Md. Tanvir Rahman"
          className="w-full h-full bg-slate-900 text-white flex items-center justify-center text-base font-bold tracking-tight"
        >
          TR
        </div>
      )}
    </div>
  );
}
