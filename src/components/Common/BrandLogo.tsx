import Image from "next/image";
import React from "react";

export function BrandNMark({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/images/logo/native-mark.png"
      alt="Native Technology"
      width={356}
      height={256}
      className={`object-contain ${className}`}
      priority
    />
  );
}

export function BrandNBadge({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-[#02666d] p-1.5 shadow-xs ${className}`}
      aria-hidden="true"
    >
      <Image
        src="/images/logo/native-mark.png"
        alt=""
        width={356}
        height={256}
        className="h-full w-full object-contain brightness-0 invert"
      />
    </span>
  );
}

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <Image
        src="/images/logo/native-mark.png"
        alt="Native Technology mark"
        width={356}
        height={256}
        className={`w-auto object-contain ${compact ? "h-7" : "h-8"}`}
        priority
      />
      <Image
        src="/images/logo/native-wordmark.png"
        alt="Native Technology"
        width={497}
        height={160}
        className={`w-auto object-contain ${compact ? "h-5" : "h-[22px]"}`}
        priority
      />
    </span>
  );
}
