const features = [
  {
    title: "Kidney Wellness",
    hindi: "किडनी की सामान्य देखभाल के सहयोग",
    icon: "droplet",
  },
  {
    title: "Digestive Wellness",
    hindi: "पाचन संबंधी सामान्य देखभाल",
    icon: "heart-pulse",
  },
  {
    title: "Ayurvedic Formula",
    hindi: "आयुर्वेदिक फॉर्मूला",
    icon: "flask",
  },
  {
    title: "Herbal Ingredients",
    hindi: "प्राकृतिक हर्बल सामग्री",
    icon: "leaf",
  },
  {
    title: "Quality Focus",
    hindi: "गुणवत्ता पर विशेष ध्यान",
    icon: "shield",
  },
];

const iconPaths = {
  droplet: <path d="M12 2.7s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11z" />,
  "heart-pulse": (
    <>
      <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .9-4.5 2.5C10.5 3.9 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
      <path d="M3.5 12.5h3l1.5-2.5 2 5 1.5-2.5h1" />
    </>
  ),
  flask: (
    <>
      <path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5a1 1 0 0 0 .9 1.5h12.8a1 1 0 0 0 .9-1.5l-5.1-10.1a2 2 0 0 1-.2-.9V2" />
      <path d="M8.5 2h7" />
      <path d="M7 16h10" />
    </>
  ),
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
      <path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

export default function StoneNilFeaturesText() {
  return (
    <section className="relative flex min-h-full flex-col justify-center overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#f3f8df_0%,#fffdf6_55%,#f5efdc_100%)] p-6 shadow-[0_30px_60px_-30px_#35200c40,inset_0_1px_0_#ffffffb3] ring-1 ring-[#b8893e]/15 md:col-span-2 md:p-10">
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#d4af6a]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 size-60 rounded-full bg-green-soft/50 blur-3xl"
        aria-hidden="true"
      />

      <header className="relative text-center">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#8a6428] uppercase">
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#b8893e]" aria-hidden="true" />
          Stone Nil की
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#b8893e]" aria-hidden="true" />
        </span>
        <h2 className="mt-3 text-[clamp(30px,5vw,46px)] leading-[1.1] font-extrabold tracking-tight text-wine">
          5 खास विशेषताएं
        </h2>
        <div
          className="mx-auto mt-5 h-px w-28 bg-gradient-to-r from-transparent via-[#b8893e] to-transparent"
          aria-hidden="true"
        />
      </header>

      <ul className="relative mt-9 grid gap-3.5 md:gap-4">
        {features.map((feature, index) => (
          <li
            key={feature.title}
            className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#d3dfbd]/80 bg-white/70 p-4 pr-5 shadow-[0_6px_18px_-12px_#35200c40,inset_0_1px_0_#ffffffcc] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b8893e]/50 hover:bg-white/90 hover:shadow-[0_18px_34px_-18px_#35200c50] md:p-5 md:pr-6"
          >
            <span
              className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#b8893e]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />

            <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#2f6b47] via-[#1b5036] to-[#0f3324] text-[#e8cf9a] shadow-[0_10px_22px_-10px_#123e2a,inset_0_1px_0_#ffffff26] ring-1 ring-[#e8cf9a]/25 transition-transform duration-300 group-hover:scale-105">
              <Icon name={feature.icon} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-3">
                <strong className="text-[15px] leading-snug font-bold tracking-tight text-ink md:text-base">
                  {feature.title}
                </strong>
                <span className="font-mono text-[11px] tracking-widest text-[#8a6428]/70" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="mt-1 block text-[13.5px] leading-snug font-semibold text-muted md:text-sm">
                {feature.hindi}
              </span>
            </span>

            <span
              className="grid size-8 shrink-0 place-items-center rounded-full border border-[#b8893e]/30 text-[#8a6428] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-2 hidden md:grid"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}