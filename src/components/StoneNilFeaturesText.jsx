const features = [
  {
    title: "Kidney Wellness",
    hindi: "किडनी की सामान्य देखभाल में सहयोग",
    image: "/images/feature-kidney-wellness.jpg",
    imageAlt: "खिड़की के पास नींबू और पुदीने के ताज़ा पानी के साथ किडनी वेलनेस की देखभाल",
  },
  {
    title: "Digestive Wellness",
    hindi: "पाचन संबंधी सामान्य देखभाल",
    image: "/images/feature-digestive-wellness.jpg",
    imageAlt: "ताज़ा अदरक, पुदीना, सौंफ और हर्बल चाय के साथ पाचन स्वास्थ्य देखभाल",
  },
  {
    title: "Ayurvedic Formula",
    hindi: "आयुर्वेदिक फॉर्मूला",
    image: "/images/feature-ayurvedic-formula.jpg",
    imageAlt: "तांबे के बर्तन और हर्बल चूर्ण के साथ पारंपरिक आयुर्वेदिक फॉर्मूला तैयारी",
  },
  {
    title: "Herbal Ingredients",
    hindi: "प्राकृतिक हर्बल सामग्री",
    image: "/images/feature-herbal-ingredients.jpg",
    imageAlt: "ताज़ी नीम, तुलसी की पत्तियां, हल्दी, आंवला और जड़ी-बूटियां",
  },
  {
    title: "Quality Focus",
    hindi: "गुणवत्ता पर विशेष ध्यान",
    image: "/images/feature-quality-focus.jpg",
    imageAlt: "प्रयोगशाला में हर्बल टैबलेट और गुणवत्ता मानकों की सूक्ष्म जांच",
  },
];

export default function StoneNilFeaturesText() {
  return (
    <section
      className="relative overflow-hidden bg-[#6b0e0f] px-4 py-16 text-[#fdfaeb] md:py-24"
      aria-label="Stone Nil की 5 खास विशेषताएं"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#8f181a_0%,transparent_55%),radial-gradient(ellipse_at_bottom_right,#430607_0%,transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fdfaeb 1px, transparent 1px), linear-gradient(90deg, #fdfaeb 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1160px]">
        <header className="text-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#f3d77d] uppercase">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#f3d77d]" aria-hidden="true" />
            Stone Nil की
            <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#f3d77d]" aria-hidden="true" />
          </span>
          <h2 className="mt-3 text-[clamp(30px,5vw,46px)] leading-[1.25] font-extrabold tracking-tight text-[#fdfaeb]">
            5 खास विशेषताएं
          </h2>
          <div
            className="mx-auto mt-5 h-px w-28 bg-gradient-to-r from-transparent via-[#e9b957] to-transparent"
            aria-hidden="true"
          />
        </header>

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {features.map((feature, index) => {
            const isLastOdd = index === features.length - 1;
            return (
              <li
                key={feature.title}
                className={`group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-[#fdfaeb]/18 bg-[#fdfaeb]/[0.08] p-4 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(253,250,235,0.16)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#e9b957]/60 hover:bg-[#fdfaeb]/[0.13] hover:shadow-[0_22px_40px_-16px_rgba(0,0,0,0.65)] sm:gap-4 md:p-5 ${
                  isLastOdd ? "md:col-span-2 md:mx-auto md:w-[calc(50%-10px)]" : ""
                }`}
              >
                <span
                  className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#f3d77d]/65 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <span
                  className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 select-none font-display text-[60px] leading-none font-extrabold tracking-[-0.04em] text-[#fdfaeb]/[0.04] [-webkit-text-stroke:1.5px_rgba(243,215,125,0.3)] transition-all duration-300 group-hover:scale-105 group-hover:text-[#f3d77d]/15 group-hover:[-webkit-text-stroke:1.7px_rgba(243,215,125,0.5)] sm:right-5 sm:text-[78px]"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative z-[1] w-24 shrink-0 overflow-hidden rounded-xl border border-[#e9b957]/60 bg-[#fdfaeb] p-1 shadow-[0_10px_22px_-10px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-[1.03] sm:w-32 md:w-36">
                  <img
                    src={feature.image}
                    alt={feature.imageAlt}
                    className="aspect-[4/3] w-full rounded-lg object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <span className="relative z-[1] min-w-0 flex-1 pr-14 sm:pr-22">
                  <strong className="block text-[15.5px] leading-snug font-bold tracking-tight text-[#fdfaeb] md:text-[17px]">
                    {feature.title}
                  </strong>
                  <span className="mt-1.5 block text-[13px] leading-snug font-semibold text-[#f3e1d6] md:text-sm">
                    {feature.hindi}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
