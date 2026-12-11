import { css, cx } from "@styled-system/css";
import { placeholder } from "@/components/ui/placeholder";

type YouTubeEmbedProps = {
  id: string;
  title: string;
  autoplay?: boolean;
  loop?: boolean;
  className?: string;
};

const YouTubeEmbed = ({
  id,
  title,
  autoplay,
  loop,
  className,
}: YouTubeEmbedProps) => {
  const params = new URLSearchParams({ rel: "0" });
  if (autoplay) {
    params.set("autoplay", "1");
    params.set("mute", "1");
    params.set("playsinline", "1");
  }
  if (loop) {
    params.set("loop", "1");
    params.set("playlist", id);
  }

  return (
    <div
      className={cx(
        placeholder,
        css({
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 9",
          overflow: "hidden",
        }),
        className,
      )}
    >
      <iframe
        src={`https://www.youtube.com/embed/${id}?${params}`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className={css({
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          border: "none",
        })}
      />
    </div>
  );
};

export default YouTubeEmbed;
