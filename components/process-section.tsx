const steps = [
  [
    "Share your brief",
    "Tell us about your products, content needs and deadline.",
  ],
  [
    "Agree the direction",
    "Review the creative approach, quote and schedule.",
  ],
  [
    "Shoot & edit",
    "Photography or filming, followed by editing and retouching.",
  ],
  [
    "Receive your content",
    "Download your finished files through an online gallery.",
  ],
];
export default function ProcessSection() {
  return (
    <section id="process" className="section-space bg-[#ebeae3]">
      <div className="site-wrap">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4 text-[#66675f]">05 / How it works</p>
            <h2 className="section-title">
              From brief to delivery.
            </h2>
          </div>
          <p className="copy max-w-sm">
            Typical delivery is 1–2 weeks, depending on the agreed scope.
          </p>
        </div>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, description], index) => (
            <li key={title} className="border-t border-[#c9c9bf] pt-5">
              <span className="eyebrow text-[#66675f]">0{index + 1}</span>
              <h3 className="mt-3 text-lg tracking-[-.025em]">{title}</h3>
              <p className="copy mt-3 text-sm">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
