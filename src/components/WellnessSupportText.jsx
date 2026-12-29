const benefits = [
  {
    text: "प्राकृतिक आयुर्वेदिक जड़ी-बूटियां",
    iconSrc: "/images/wellness-icon-leaf.webp",
  },
  {
    text: "दैनिक उपयोग के लिए उपयुक्त",
    iconSrc: "/images/wellness-icon-sun.webp",
  },
  {
    text: "प्राकृतिक हर्बल सामग्री",
    iconSrc: "/images/wellness-icon-sprout.webp",
  },
  {
    text: "आसान सेवन प्रक्रिया",
    iconSrc: "/images/wellness-icon-pill.webp",
  },
  {
    text: "पाचन की सामान्य देखभाल",
    iconSrc: "/images/wellness-icon-heart-pulse.webp",
  },
  {
    text: "गुणवत्ता पर विशेष ध्यान",
    iconSrc: "/images/wellness-icon-award.webp",
  },
];

export default function WellnessSupportText() {
  return (
    <section className="relative flex min-h-full flex-col justify-center overflow-hidden rounded-2xl bg-[linear-gradient(145deg,#f4f8e8_0%,#fffaf0_60%,#f6f1e2_100%)] p-6 shadow-[0_20px_50px_-20px_#35200c33] md:p-9">
      <div
        className="pointer-events-none absolute -top-20 -left-20 size-64 rounded-full bg-green-soft/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 -bottom-20 size-64 rounded-full bg-[#d4af6a]/15 blur-3xl"
        aria-hidden="true"
      />

      <header className="relative text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#b8893e]/40 bg-[#d4af6a]/10 px-4 py-1.5 text-xs font-bold tracking-wide text-green-dark">
          किडनी एवं पिताशय की सेहत के लिए
        </span>
        <h2 className="mt-4 text-[clamp(26px,4.5vw,38px)] leading-[1.3] font-extrabold tracking-tight text-wine">
          आयुर्वेदिक वेलनेस सपोर्ट
        </h2>
        <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#b8893e] to-transparent" aria-hidden="true" />
      </header>

      <ul className="relative mt-8 grid gap-3 sm:grid-cols-2 lg:gap-4">
        {benefits.map((benefit) => (
          <li
            key={benefit.text}
            className="group relative flex min-h-[76px] items-center gap-4 overflow-hidden rounded-2xl border border-[#d6e2ca] bg-white/80 p-4 pr-5 shadow-[0_4px_14px_-10px_#35200c33] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b8893e]/50 hover:shadow-[0_14px_28px_-16px_#35200c40]"
          >
            <span
              className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2f6b47] to-[#123e2a] p-1.5 shadow-[0_8px_18px_-8px_#123e2a] ring-1 ring-[#e8cf9a]/35 transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <img
                src={benefit.iconSrc}
                alt=""
                className="size-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
                decoding="async"
              />
            </span>

            <span className="min-w-0 flex-1 text-[15px] leading-snug font-bold text-ink">
              {benefit.text}
            </span>

            <span
              className="absolute top-3 right-3 grid size-5 place-items-center rounded-full bg-[#d4af6a]/20 text-[#8a6428]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="size-3">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
