import { useState } from "react";
import type React from "react";
import { cx } from "@styled-system/css";
import { placeholder } from "./placeholder";

type FallbackImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  alt: string;
};

const FallbackImage = ({
  src,
  alt,
  className,
  ...props
}: FallbackImageProps) => {
  const [failedSrc, setFailedSrc] = useState<string | undefined>();

  if (!src || failedSrc === src) {
    return (
      <div role="img" aria-label={alt} className={cx(placeholder, className)} />
    );
  }

  return (
    <img
      {...props}
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
};

export default FallbackImage;
