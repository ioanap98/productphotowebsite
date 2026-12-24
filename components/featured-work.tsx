import fs from "node:fs/promises";
import path from "node:path";
import Image from "next/image";
import sharp from "sharp";
import { PortfolioVideo } from "./portfolio-gallery";
import featuredVideos from "@/.generated/featured-videos.json";

const mediaDirectory = path.join(process.cwd(), "public/featured/hapipatch");

function mediaUrl(filename: string) {
  return `/featured/hapipatch/${encodeURIComponent(filename)}`;
}

export default async function FeaturedWork() {
  const entries = await fs.readdir(mediaDirectory, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  const filenames = entries
    .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const images = await Promise.all(
    filenames.filter((name) => /\.(png|jpe?g|webp|avif)$/i.test(name)).map(async (filename) => {
      const metadata = await sharp(path.join(mediaDirectory, filename)).rotate().metadata();
      const rotated = metadata.orientation && metadata.orientation >= 5;
      return {
        filename,
        width: (rotated ? metadata.height : metadata.width) || 1200,
        height: (rotated ? metadata.width : metadata.height) || 1200,
      };
    }),
  );
  const videoFiles = filenames.filter((name) => /\.mp4$/i.test(name));
  const stopMotion = videoFiles.find((name) => name === "HapiPatch_Stop-motion.mp4") || videoFiles[0];
  const portraitVideo = featuredVideos.find((video) => video.filename === stopMotion);
  const gallery = filenames.filter((name) => images.some((image) => image.filename === name) || (videoFiles.includes(name) && name !== stopMotion)).map((filename) => {
      const image = images.find((item) => item.filename === filename);
      if (image) return { kind: "image" as const, ...image };
      const video = featuredVideos.find((item) => item.filename === filename);
      return { kind: "video" as const, filename, src: video?.src || mediaUrl(filename), poster: video?.poster };
    });
  if (!images.length && !stopMotion) return null;

  return (
    <section id="featured-work" className="section-space bg-[#eee7f4]">
      <div className="site-wrap">
        <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow mb-4 text-[#66675f]">03 / Featured work</p>
            <h2 className="section-title">hapi patch</h2>
          </div>
          <p className="copy max-w-md md:justify-self-end">
            Highlighting the Glow Up patches, the full hapi patch collection
            and a macro view of the Glow Up patch. Photography and stop motion
            bring the product, range and detail together.
          </p>
        </div>
        <div className={`grid items-start gap-5 ${stopMotion && images.length ? "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)]" : ""}`}>
          {stopMotion && (
            <div className="mx-auto aspect-[9/16] w-full max-w-[280px] overflow-hidden bg-[var(--paper)] sm:max-w-sm lg:max-w-md lg:sticky lg:top-24">
              <PortfolioVideo
                image={{ src: portraitVideo?.src || mediaUrl(stopMotion), poster: portraitVideo?.poster, alt: "HapiPatch portrait stop-motion product animation" }}
                square
              />
            </div>
          )}
          {images.length > 0 && (
            <div className="grid grid-cols-2 items-start gap-3 sm:gap-5">
              {gallery.map((image, index) => image.kind === "video" ? (
                <div key={image.filename} className="aspect-square overflow-hidden bg-[var(--paper)]">
                  <PortfolioVideo image={{ src: image.src, poster: image.poster, alt: "HapiPatch Glow Up square stop-motion animation" }} square />
                </div>
              ) : (
                <Image
                  key={image.filename}
                  src={mediaUrl(image.filename)}
                  alt={/macro/i.test(image.filename) ? "Close-up of the HapiPatch patch texture" : `HapiPatch product photography, composition ${index + 1}`}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 1023px) 50vw, 30vw"
                  className="block h-auto w-full"
                />
              ))}
            </div>
          )}
        </div>
        <a href="#contact" className="text-link mt-10">Create a visual story for your brand <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
