"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

const FALLBACK_IMAGE = "/images/placeholder.svg";

interface ProductImageProps extends Omit<ImageProps, "src" | "onError"> {
  src?: string | null;
}

export function ProductImage({ src, alt, ...props }: ProductImageProps) {
  const normalizedSrc = src && src.trim().length > 0 ? src : FALLBACK_IMAGE;
  const [imgSrc, setImgSrc] = useState(normalizedSrc);
  const [prevPropSrc, setPrevPropSrc] = useState(normalizedSrc);

  if (normalizedSrc !== prevPropSrc) {
    setPrevPropSrc(normalizedSrc);
    setImgSrc(normalizedSrc);
  }

  const isBlobOrData =
    imgSrc.startsWith("blob:") || imgSrc.startsWith("data:");

  const isLocalPath = imgSrc.startsWith("/") && !imgSrc.endsWith(".svg");

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      unoptimized={isBlobOrData || isLocalPath || imgSrc.endsWith(".svg")}
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) {
          setImgSrc(FALLBACK_IMAGE);
        }
      }}
    />
  );
}
