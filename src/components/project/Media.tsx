import { useState } from "react";
import { css, cx } from "@styled-system/css";
import { placeholder } from "@/components/ui/placeholder";

type MediaProps = {
  src: string;
  alt: string;
  ratio: string;
  video?: boolean;
  loop?: boolean;
  className?: string;
};

const fill = css({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

const Media = ({ src, alt, ratio, video, loop, className }: MediaProps) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      role={failed ? "img" : undefined}
      aria-label={failed ? alt : undefined}
      className={cx(
        placeholder,
        css({ position: "relative", width: "100%", overflow: "hidden" }),
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      {!failed &&
        (video ? (
          <video
            src={src}
            aria-label={alt}
            controls
            playsInline
            loop={loop}
            muted={loop}
            autoPlay={loop}
            preload="metadata"
            className={fill}
            onError={() => setFailed(true)}
          />
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className={fill}
            onError={() => setFailed(true)}
          />
        ))}
    </div>
  );
};

export default Media;
