const highlights = [
  {
    title: "प्राकृतिक आयुर्वेदिक जड़ी-बूटियां",
    iconSrc: "/images/wellness-icon-leaf.png",
  },
  {
    title: "दैनिक उपयोग के लिए उपयुक्त",
    iconSrc: "/images/wellness-icon-calendar.png",
  },
  {
    title: "प्राकृतिक हर्बल सामग्री",
    iconSrc: "/images/wellness-icon-sprout.png",
  },
  {
    title: "आसान सेवन प्रक्रिया",
    iconSrc: "/images/wellness-icon-droplet.png",
  },
  {
    title: "पाचन की सामान्य देखभाल",
    iconSrc: "/images/wellness-icon-heart-pulse.png",
  },
  {
    title: "गुणवत्ता पर विशेष ध्यान",
    iconSrc: "/images/wellness-icon-shield.png",
  },
];

export default function WellnessSupportSection() {
  return (
    <section className="relative overflow-hidden bg-[#fdfaeb] px-3 py-14 text-[#381313] sm:px-4 md:py-24" id="wellness">
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-[#e9b957]/18 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-[#6b0e0f]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1160px]">
        <header className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6b0e0f]/25 bg-[#6b0e0f]/[0.06] px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-[#6b0e0f] uppercase">
            किडनी एवं पित्ताशय की सेहत के लिए
          </span>
          <h2 className="mt-5 text-[clamp(30px,5.5vw,48px)] leading-[1.2] font-extrabold tracking-tight text-[#6b0e0f]">
            आयुर्वेदिक{" "}
            <span className="bg-gradient-to-r from-[#6b0e0f] via-[#a32224] to-[#b87b22] bg-clip-text text-transparent">
              वेलनेस सपोर्ट
            </span>
          </h2>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#6b0e0f]/45 to-transparent" />
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#644744]">
            सामान्य स्वास्थ्य जानकारी के साथ आयुर्वेदिक वेलनेस का सरल और सुव्यवस्थित परिचय।
          </p>
        </header>

        <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
          {highlights.map((item, index) => (
            <li
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-[#6b0e0f]/15 bg-[#fffdf7] p-3.5 shadow-[0_8px_24px_-14px_#38070829] transition-all duration-300 hover:-translate-y-1 hover:border-[#6b0e0f]/40 hover:shadow-[0_20px_40px_-20px_rgba(107,14,15,0.22)] sm:p-6"
            >
              <span
                className="pointer-events-none absolute top-2 right-2.5 select-none font-display text-[54px] leading-none font-extrabold tracking-[-0.04em] text-[#6b0e0f]/[0.04] [-webkit-text-stroke:1.4px_rgba(107,14,15,0.2)] transition-all duration-300 group-hover:scale-105 group-hover:text-[#e9b957]/20 group-hover:[-webkit-text-stroke:1.6px_rgba(107,14,15,0.36)] sm:top-1/2 sm:right-4 sm:-translate-y-1/2 sm:text-[76px] sm:[-webkit-text-stroke:1.6px_rgba(107,14,15,0.2)]"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative z-[1] flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5 sm:pr-20">
                <span
                  className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#6b0e0f] to-[#480708] p-1.5 shadow-[0_8px_20px_-6px_rgba(107,14,15,0.45)] ring-1 ring-[#e9b957]/45 transition-transform duration-300 group-hover:scale-105 sm:size-16 sm:rounded-2xl sm:p-2"
                  aria-hidden="true"
                >
                  <img
                    src={item.iconSrc}
                    alt=""
                    className="size-full object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
                    loading="lazy"
                    decoding="async"
                  />
                </span>

                <div className="min-w-0 sm:pt-1">
                  <h3 className="text-[13.5px] leading-snug font-bold text-[#6b0e0f] sm:text-[17px]">
                    {item.title}
                  </h3>
                  <span className="mt-2 block h-0.5 w-7 rounded-full bg-[#e9b957] transition-all duration-300 group-hover:w-12 sm:mt-3 sm:w-8 sm:group-hover:w-14" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
