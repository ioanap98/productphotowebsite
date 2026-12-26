"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { PortfolioMedia } from "@/lib/portfolio";

const categories = [
  "All work",
  "Beauty & skincare",
  "Wellness & supplements",
  "Food",
  "Videos",
  "Stop motion",
];
export function PortfolioVideo({ image, square }: { image: Pick<PortfolioMedia, "src" | "poster" | "alt">; square: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Safari needs the muted property set before an explicit playback request.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    let visible = false;
    const play = () => {
      if (visible && video.paused && !document.hidden) {
        void video.play().then(() => {
          video.controls = false;
        }).catch((error: DOMException) => {
          // Keep clips usable if a browser explicitly blocks automatic playback.
          if (error.name === "NotAllowedError") video.controls = true;
        });
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else video.pause();
    });
    observer.observe(video);
    video.addEventListener("canplay", play);
    const onVisibilityChange = () => {
      if (document.hidden) video.pause();
      else play();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    document.addEventListener("pointerdown", play);
    play();

    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", play);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("pointerdown", play);
      video.pause();
    };
  }, [image.src]);

  return (
    <video
      ref={videoRef}
      src={image.src}
      poster={image.poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={image.alt}
      className={`block w-full bg-[var(--paper)] ${square ? "h-full object-contain" : "h-auto"}`}
    />
  );
}

export default function PortfolioGallery({
  images,
  eagerImages = true,
}: {
  images: PortfolioMedia[];
  eagerImages?: boolean;
}) {
  const [category, setCategory] = useState("All work");
  const [shuffledImages, setShuffledImages] = useState(images);

  useEffect(() => {
    // Shuffle after hydration so the server and initial browser render agree.
    const frame = requestAnimationFrame(() => {
      const shuffled = [...images];
      for (let index = shuffled.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
      }
      setShuffledImages(shuffled);
    });
    return () => cancelAnimationFrame(frame);
  }, [images]);

  const filtered =
    category === "All work"
      ? shuffledImages
      : shuffledImages.filter((image) => image.category === category);
  return (
    <>
      <div
        role="group"
        aria-label="Filter portfolio"
        className="mb-6 flex gap-2 overflow-x-auto overscroll-x-contain pb-2 sm:mb-8 sm:flex-wrap"
      >
        {categories
          .filter(
            (name) =>
              name === "All work" ||
              images.some((image) => image.category === name),
          )
          .map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={`min-h-11 shrink-0 whitespace-nowrap border px-4 py-2 text-xs transition-colors ${category === name ? "border-[#242522] bg-[#242522] text-white" : "border-[#d8d7d0] hover:border-[#242522]"}`}
            >
              {name}
            </button>
          ))}
      </div>
      <div className="grid items-start gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((image, index) => (
          <div
            key={image.filename}
            className={`relative overflow-hidden bg-[var(--paper)] ${image.kind === "image" || category === "All work" ? "aspect-square" : ""}`}
          >
            {image.kind === "video" ? (
              <PortfolioVideo image={image} square={category === "All work"} />
            ) : (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                loading={eagerImages && index < 2 ? "eager" : "lazy"}
                className="object-contain"
              />
            )}
          </div>
        ))}
      </div>
    </>
  );
}
