import { getImageProps } from "next/image";
export default function AboutSection() {
  const { props: poster } = getImageProps({
    src: "/portfolio/0A.png",
    alt: "",
    width: 320,
    height: 240,
  });
  return (
    <section id="about" className="section-space">
      <div className="site-wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="relative bg-[#e9e6e0]">
          <video
            controls
            playsInline
            preload="none"
            poster={poster.src}
            aria-label="Behind the scenes at Epitome Creatives"
            className="aspect-[4/3] w-full object-cover"
          >
            <source src="/IMG_4867.mp4" type="video/mp4" />
            <p>
              <a href="/IMG_4867.mp4">Watch the studio video</a>
            </p>
          </video>
          <p className="px-4 py-3 text-xs text-[#66675f]">
            Lighting, styling and the shoot in progress
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4 text-[#66675f]">04 / The studio</p>
          <h2 className="section-title">The creative behind the camera.</h2>
          <p className="copy mt-6">
            I’m Ioana, the photographer and creative behind Epitome Creatives, an
            independent UK studio specialising in product photography, video
            and stop motion for beauty, wellness and food brands. My work
            combines considered lighting, styling and composition to highlight
            each product’s character, texture and detail.
          </p>
          <p className="copy mt-4">
            With a background in engineering and a longstanding interest in
            photography, I bring both technical precision and creative
            curiosity to each project. From the initial concept to the final
            edit, I focus on producing a consistent collection of imagery
            that reflects the brand and its intended use.
          </p>
        </div>
      </div>
    </section>
  );
}
