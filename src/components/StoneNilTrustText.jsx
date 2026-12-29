const reasons = [
  {
    title: "आयुर्वेदिक हर्बल फॉर्मूलेशन",
    icon: "flask",
  },
  {
    title: "चयनित प्राकृतिक हर्बल सामग्री",
    icon: "leaf",
  },
  {
    title: "Lab Tested Product",
    icon: "microscope",
  },
  {
    title: "गुणवत्ता पर विशेष ध्यान",
    icon: "shield",
  },
  {
    title: "पारदर्शी उत्पाद जानकारी",
    icon: "file-text",
  },
  {
    title: "ग्राहक सहायता उपलब्ध",
    icon: "headset",
  },
];

const iconPaths = {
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
  microscope: (
    <>
      <path d="M6 18h8" />
      <path d="M3 22h18" />
      <path d="M14 22a7 7 0 1 0 0-14h-1" />
      <path d="M9 14h2" />
      <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
      <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  "file-text": (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h8M8 9h2" />
    </>
  ),
  headset: (
    <>
      <path d="M3 14v-2a9 9 0 0 1 18 0v2" />
      <path d="M21 19a2 2 0 0 1-2 2h-1v-6h3z" />
      <path d="M3 19a2 2 0 0 0 2 2h1v-6H3z" />
      <path d="M18 21h-5" />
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
      className="size-6"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

export default function StoneNilTrustText() {
  return (
    <section className="relative flex min-h-full flex-col justify-center overflow-hidden rounded-2xl bg-[linear-gradient(145deg,#eef6e6,#fffaf0)] p-6 shadow-[0_20px_50px_-20px_#35200c33] md:col-span-2 md:p-9">
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 size-64 rounded-full bg-[#d4af6a]/15 blur-3xl"
        aria-hidden="true"
      />

      <header className="relative text-center">
        <p className="text-[clamp(20px,3.5vw,26px)] font-bold tracking-wide text-green-dark">
          Stone Nil पर
        </p>
        <h2 className="mt-2 text-[clamp(32px,5.5vw,48px)] leading-[1.1] font-extrabold tracking-tight text-wine">
          भरोसा क्यों करें?
        </h2>
        <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#b8893e] to-transparent" />
      </header>

      <ul className="relative mt-8 grid gap-3 md:grid-cols-2">
        {reasons.map((reason, index) => (
          <li
            key={reason.title}
            className="group flex items-center gap-4 rounded-2xl border border-[#d3dfbd] bg-white/80 p-3.5 pr-5 shadow-[0_4px_14px_-8px_#35200c26] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b8893e]/50 hover:shadow-[0_14px_28px_-16px_#35200c40]"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2f6b47] to-[#123e2a] text-[#e8cf9a] shadow-[0_8px_18px_-8px_#123e2a] ring-1 ring-white/30 transition-transform duration-300 group-hover:scale-105">
              <Icon name={reason.icon} />
            </span>

            <span className="flex min-w-0 flex-1 items-baseline justify-between gap-3">
              <strong className="text-[15px] leading-snug font-bold text-ink">
                {reason.title}
              </strong>
              <span className="font-mono text-xs tracking-widest text-muted/60" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <p className="relative mt-6 text-center text-xs leading-relaxed text-muted">
        यह केवल सामान्य उत्पाद जानकारी है; किसी भी चिकित्सा दावा का प्रमाण नहीं।
      </p>
    </section>
  );
}