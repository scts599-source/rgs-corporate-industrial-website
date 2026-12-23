import { useEffect, useState } from "react";
import type { ImgSrc } from "../data/rgsData";

interface Props {
  image: ImgSrc;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}

/** Image that swaps to a verified fallback URL if the primary fails to load. */
export default function SmartImage({ image, alt, className = "", loading = "lazy" }: Props) {
  const [src, setSrc] = useState(image.src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(image.src);
    setFailed(false);
  }, [image.src, image.fallback]);

  return (
    <img
      src={failed ? undefined : src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={`bg-steel ${className}`}
      onError={() => {
        if (src !== image.fallback) setSrc(image.fallback);
        else setFailed(true);
      }}
    />
  );
}
