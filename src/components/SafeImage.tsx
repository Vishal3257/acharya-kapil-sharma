"use client";
import { useState } from "react";

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export default function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel = "|| श्री बगलामुखी माता ||",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#5D1013] via-[#3d0609] to-[#260204] text-[#F3C653] p-4 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-2xl sm:text-3xl font-extrabold leading-none">ॐ</span>
        <span className="mt-2 text-xs sm:text-sm font-bold tracking-wide">
          {fallbackLabel}
        </span>
        <span className="mt-1 text-[11px] text-[#f5e7cb] line-clamp-1">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}