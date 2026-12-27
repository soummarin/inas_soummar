import { useEffect, useRef } from "react";

type Props = { slug: string; title: string; caption: string };

/** Silent, looping recording. It plays only while visible, and never on its own with reduced motion. */
export function DemoVideo({ slug, title, caption }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="mt-12">
      <video
        ref={ref}
        src={`/demos/${slug}.mp4`}
        poster={`/demos/${slug}.webp`}
        aria-label={`Demo of ${title}`}
        muted
        loop
        playsInline
        controls
        preload="none"
        className="mx-auto h-auto max-h-[75vh] w-full rounded-xl border border-border bg-secondary object-contain"
      />
      <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
