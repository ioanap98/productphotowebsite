import Link from "next/link";
const services = [
  [
    "Product photography",
    "Hero shots, e-commerce imagery and macro details.",
  ],
  [
    "Short-form video",
    "Product films for Reels, TikTok and paid social.",
  ],
  [
    "Stop-motion",
    "Playful product animations for launches and social feeds.",
  ],
  [
    "Creative campaigns",
    "A coordinated collection of photographs and films for your launch.",
  ],
];
export default function ServicesSection() {
  return (
    <section id="services" className="section-space bg-[#ebeae3]">
      <div className="site-wrap grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
        <div>
          <p className="eyebrow mb-4 text-[#66675f]">02 / What we create</p>
          <h2 className="section-title">
            From first impression
            <br />
            to every detail.
          </h2>
          <p className="copy mt-6 max-w-sm">
            Choose a single service or combine stills and motion.
          </p>
          <Link href="/#contact" className="text-link mt-6">
            Discuss your shoot <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div>
          {services.map(([title, description], index) => (
            <article
              key={title}
              className="grid grid-cols-[28px_1fr] gap-4 border-t border-[#c9c9bf] py-7 first:pt-0 first:border-t-0"
            >
              <span className="pt-1 text-xs text-[#66675f]">0{index + 1}</span>
              <div>
                <h3 className="text-xl tracking-[-.025em] sm:text-2xl">
                  {title}
                </h3>
                <p className="copy mt-3">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
