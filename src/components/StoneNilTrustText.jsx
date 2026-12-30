const reasons = [
  {
    title: "आयुर्वेदिक हर्बल फॉर्मूलेशन",
    image: "/images/trust-formulation.jpg",
    imageAlt: "लकड़ी की खरल में ताज़ी आयुर्वेदिक जड़ी-बूटियां और हर्बल सामग्री",
  },
  {
    title: "चयनित प्राकृतिक हर्बल सामग्री",
    image: "/images/trust-ingredients.jpg",
    imageAlt: "चयनित प्राकृतिक हर्बल जड़ें, बीज और औषधीय पत्तियां",
  },
  {
    title: "Lab Tested Product",
    image: "/images/trust-lab-tested.jpg",
    imageAlt: "आधुनिक प्रयोगशाला में हर्बल अर्क और नमूने की गुणवत्ता जांच",
  },
  {
    title: "गुणवत्ता पर विशेष ध्यान",
    image: "/images/trust-quality.jpg",
    imageAlt: "स्वच्छ वातावरण में हर्बल टैबलेट और बोतलों की गुणवत्ता जांच",
  },
  {
    title: "पारदर्शी उत्पाद जानकारी",
    image: "/images/trust-transparent-info.jpg",
    imageAlt: "आवर्धक लेंस के साथ उत्पाद लेबल और सामग्री विवरण का अध्ययन",
  },
  {
    title: "ग्राहक सहायता उपलब्ध",
    image: "/images/trust-support.jpg",
    imageAlt: "हेडसेट पहने ग्राहक सहायता प्रतिनिधि मार्गदर्शन देते हुए",
  },
];

export default function StoneNilTrustText() {
  return (
    <section
      className="relative overflow-hidden bg-[#fdfaeb] px-3 py-14 text-[#381313] sm:px-4 md:py-24"
      aria-label="Stone Nil पर भरोसा क्यों करें — मुख्य जानकारी"
    >
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 size-64 rounded-full bg-[#e9b957]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1160px]">
        <header className="text-center">
          <p className="text-[clamp(18px,3vw,24px)] font-bold tracking-wide text-[#8c1d1f]">
            Stone Nil पर
          </p>
          <h2 className="mt-2 text-[clamp(32px,5.5vw,48px)] leading-[1.25] font-extrabold tracking-tight text-[#6b0e0f]">
            भरोसा क्यों करें?
          </h2>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#6b0e0f]/45 to-transparent" />
        </header>

        <ul className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          {reasons.map((reason, index) => (
            <li
              key={reason.title}
              className="group relative overflow-hidden rounded-2xl border border-[#6b0e0f]/15 bg-[#fffdf7] p-3.5 shadow-[0_8px_22px_-12px_#38070826] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#176d35]/40 hover:shadow-[0_18px_32px_-16px_rgba(12,51,34,0.22)] sm:p-4 sm:pr-5"
            >
              <span
                className="pointer-events-none absolute top-2 right-3 select-none font-display text-[54px] leading-none font-extrabold tracking-[-0.04em] text-[#6b0e0f]/[0.04] [-webkit-text-stroke:1.4px_rgba(107,14,15,0.2)] transition-all duration-300 group-hover:scale-105 group-hover:text-[#e9b957]/20 group-hover:[-webkit-text-stroke:1.6px_rgba(107,14,15,0.34)] sm:top-1/2 sm:right-5 sm:-translate-y-1/2 sm:text-[74px] sm:[-webkit-text-stroke:1.6px_rgba(107,14,15,0.2)]"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative z-[1] flex items-center gap-3.5 pr-12 sm:gap-4 sm:pr-20">
                <div className="relative w-24 shrink-0 overflow-hidden rounded-xl border border-[#6b0e0f]/20 bg-[#f7eed6] p-1 shadow-[0_8px_18px_-10px_rgba(56,7,8,0.35)] ring-1 ring-[#e9b957]/45 sm:w-32 md:w-36">
                  <img
                    src={reason.image}
                    alt={reason.imageAlt}
                    className="aspect-[4/3] w-full rounded-lg object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <strong className="block text-[14px] leading-snug font-bold text-[#381313] sm:text-[16.5px]">
                    {reason.title}
                  </strong>
                  <span
                    className="mt-2 block h-0.5 w-8 rounded-full bg-[#e9b957] transition-all duration-300 group-hover:w-14"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs leading-relaxed text-[#644744]">
          यह केवल सामान्य उत्पाद जानकारी है; किसी भी चिकित्सीय दावे का प्रमाण नहीं।
        </p>
      </div>
    </section>
  );
}
