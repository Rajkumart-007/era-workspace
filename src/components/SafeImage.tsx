"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { FALLBACK_IMAGE, WARM_BLUR_DATA_URL } from "@/data/imageAssets";

type SafeImageProps = Omit<ImageProps, "src"> & {
  src: string;
  fallbackSrc?: string;
};

export default function SafeImage({
  src,
  fallbackSrc = FALLBACK_IMAGE,
  alt,
  placeholder = "blur",
  blurDataURL = WARM_BLUR_DATA_URL,
  ...rest
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      {...rest}
      src={imgSrc}
      alt={alt}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
    />
  );
}
