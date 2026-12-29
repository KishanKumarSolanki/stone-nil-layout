const highlights = [
  {
    title: "प्राकृतिक आयुर्वेदिक जड़ी-बूटियां",
    icon: "leaf",
  },
  {
    title: "दैनिक उपयोग के लिए उपयुक्त",
    icon: "calendar",
  },
  {
    title: "प्राकृतिक हर्बल सामग्री",
    icon: "sprout",
  },
  {
    title: "आसान सेवन प्रक्रिया",
    icon: "droplet",
  },
  {
    title: "पाचन की सामान्य देखभाल",
    icon: "heart-pulse",
  },
  {
    title: "गुणवत्ता पर विशेष ध्यान",
    icon: "shield",
  },
];

const iconPaths = {
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
      <path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </>
  ),
  sprout: (
    <>
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </>
  ),
  droplet: <path d="M12 2.7s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11z" />,
  "heart-pulse": (
    <>
      <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .9-4.5 2.5C10.5 3.9 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
      <path d="M3.5 12.5h3l1.5-2.5 2 5 1.5-2.5h1" />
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
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 sm:size-7"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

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

              <div className="relative z-[1] flex flex-col items-start gap-3 sm:flex-row sm:gap-5 sm:pr-20">
                <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#6b0e0f] to-[#480708] text-[#fdfaeb] shadow-[0_8px_20px_-6px_rgba(107,14,15,0.45)] ring-1 ring-[#e9b957]/40 transition-transform duration-300 group-hover:scale-105 sm:size-16 sm:rounded-2xl">
                  <Icon name={item.icon} />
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
