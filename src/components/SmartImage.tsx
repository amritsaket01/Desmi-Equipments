"use client";

import { useState } from "react";
import NextImage, { type ImageProps } from "next/image";

/**
 * next/image with a designed fallback. If a file is missing or fails to
 * decode, a neutral industrial placeholder is shown instead of a broken-image
 * icon, an empty box or a collapsed section.
 */
export default function SmartImage({ alt, className, onError, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-mist to-glacier/60"
      >
        <svg
          viewBox="0 0 120 80"
          className="h-1/3 max-h-24 w-auto text-navy/25"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M8 70V38l22-14v14l22-14v14l22-14v14l22-14v14h8v32z" />
          <path d="M8 70h104" />
          <path d="M28 70V56h12v14M60 70V56h12v14" />
        </svg>
      </span>
    );
  }

  return (
    <NextImage
      alt={alt}
      className={className}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
      {...props}
    />
  );
}
