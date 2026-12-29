const reasons = [
  {
    id: "flask",
    title: "आयुर्वेदिक हर्बल फॉर्मूलेशन",
  },
  {
    id: "leaf",
    title: "चयनित प्राकृतिक हर्बल सामग्री",
  },
  {
    id: "microscope",
    title: "Lab Tested Product",
  },
  {
    id: "shield",
    title: "गुणवत्ता पर विशेष ध्यान",
  },
  {
    id: "file-text",
    title: "पारदर्शी उत्पाद जानकारी",
  },
  {
    id: "headset",
    title: "ग्राहक सहायता उपलब्ध",
  },
];

function TrustIcon3D({ id }) {
  switch (id) {
    case "flask":
      return (
        <svg viewBox="0 0 36 36" className="size-6 sm:size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(6,31,15,0.45)]" aria-hidden="true">
          <defs>
            <linearGradient id="trustGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#e5f4ea" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#9cd1ae" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="trustElixir" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffe89e" />
              <stop offset="55%" stopColor="#e6b041" />
              <stop offset="100%" stopColor="#a87018" />
            </linearGradient>
          </defs>
          <ellipse cx="18" cy="31.8" rx="9" ry="1.8" fill="#06210f" stroke="none" opacity="0.35" />
          <path
            d="M14.2 5.5v7.8l-6.4 13a2.6 2.6 0 0 0 2.3 3.7h15.8a2.6 2.6 0 0 0 2.3-3.7l-6.4-13V5.5Z"
            fill="url(#trustGlass)"
            stroke="#fdfaeb"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M10.4 20.5h15.2l2.1 4.4a1.6 1.6 0 0 1-1.4 2.3H9.7a1.6 1.6 0 0 1-1.4-2.3Z"
            fill="url(#trustElixir)"
            stroke="none"
          />
          <rect x="12.5" y="4" width="11" height="2.6" rx="1.3" fill="#f3d77d" stroke="#0b3b1c" strokeWidth="0.6" />
          <ellipse cx="18" cy="20.5" rx="7.2" ry="1.5" fill="#fff3c4" stroke="none" opacity="0.9" />
          <circle cx="15" cy="24" r="1.1" fill="#fffdf5" stroke="none" opacity="0.9" />
          <circle cx="20.5" cy="24.5" r="0.85" fill="#fffdf5" stroke="none" opacity="0.8" />
          <path d="M13 15.5l-2.5 5.2" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        </svg>
      );

    case "leaf":
      return (
        <svg viewBox="0 0 36 36" className="size-6 sm:size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(6,31,15,0.45)]" aria-hidden="true">
          <defs>
            <linearGradient id="trustLeafLight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#d9f5df" />
              <stop offset="100%" stopColor="#77c990" />
            </linearGradient>
            <linearGradient id="trustLeafDark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5db97b" />
              <stop offset="100%" stopColor="#1c6e3a" />
            </linearGradient>
          </defs>
          <ellipse cx="18" cy="31.5" rx="8" ry="1.7" fill="#06210f" stroke="none" opacity="0.32" />
          <path
            d="M28.5 6.5C17 6.5 8.5 13 8.5 25c12 0 20-7 20-18.5Z"
            fill="url(#trustLeafLight)"
            stroke="#ffffff"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <path
            d="M8.5 25c12 0 20-7 20-18.5-4.5 7.5-11.2 13.5-20 18.5Z"
            fill="url(#trustLeafDark)"
            stroke="none"
            opacity="0.58"
          />
          <path
            d="M6.5 29.5c3.5-4.2 10.5-11 20.5-20.5"
            fill="none"
            stroke="#0e4a23"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M14.5 20.5l-.5-4.2M19 16.5l-.5-3.8M17.5 18l4 .4"
            fill="none"
            stroke="#176d35"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.8"
          />
        </svg>
      );

    case "microscope":
      return (
        <svg viewBox="0 0 36 36" className="size-6 sm:size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(6,31,15,0.45)]" aria-hidden="true">
          <defs>
            <linearGradient id="scopeBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#e5f4ea" />
              <stop offset="100%" stopColor="#93cca6" />
            </linearGradient>
            <linearGradient id="scopeGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff3c4" />
              <stop offset="60%" stopColor="#e9b957" />
              <stop offset="100%" stopColor="#a87018" />
            </linearGradient>
          </defs>
          <ellipse cx="18" cy="31.8" rx="10" ry="1.8" fill="#06210f" stroke="none" opacity="0.35" />
          <path
            d="M21 11.5a9.5 9.5 0 0 1 0 17.5"
            fill="none"
            stroke="url(#scopeBody)"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <rect x="6.5" y="27.5" width="23" height="3.2" rx="1.6" fill="url(#scopeGold)" stroke="none" />
          <rect x="10.5" y="21.5" width="9.5" height="2.4" rx="1.2" fill="#fdfaeb" stroke="#0d4721" strokeWidth="0.6" />
          <rect
            x="13.5"
            y="6.2"
            width="6.5"
            height="11.5"
            rx="1.8"
            transform="rotate(-14 16.7 12)"
            fill="url(#scopeBody)"
            stroke="#ffffff"
            strokeWidth="0.8"
          />
          <rect
            x="12.5"
            y="4"
            width="5"
            height="3"
            rx="1"
            transform="rotate(-14 15 5.5)"
            fill="url(#scopeGold)"
            stroke="none"
          />
          <circle cx="24" cy="20" r="2.2" fill="url(#scopeGold)" stroke="#0d4721" strokeWidth="0.6" />
        </svg>
      );

    case "shield":
      return (
        <svg viewBox="0 0 36 36" className="size-6 sm:size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(6,31,15,0.45)]" aria-hidden="true">
          <defs>
            <linearGradient id="trustShieldRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#f3d77d" />
              <stop offset="100%" stopColor="#b07c24" />
            </linearGradient>
            <radialGradient id="trustShieldBody" cx="35%" cy="28%" r="75%">
              <stop offset="0%" stopColor="#42b368" />
              <stop offset="55%" stopColor="#176d35" />
              <stop offset="100%" stopColor="#093819" />
            </radialGradient>
          </defs>
          <ellipse cx="18" cy="32" rx="7.5" ry="1.7" fill="#06210f" stroke="none" opacity="0.35" />
          <path
            d="M18 4.2 28.8 8.3v8.1c0 6.8-4.5 11.9-10.8 14.4C11.7 28.3 7.2 23.2 7.2 16.4V8.3L18 4.2Z"
            fill="url(#trustShieldRim)"
            stroke="none"
          />
          <path
            d="M18 6.4 26.6 9.8v6.6c0 5.5-3.6 9.7-8.6 11.8-5-2.1-8.6-6.3-8.6-11.8V9.8L18 6.4Z"
            fill="url(#trustShieldBody)"
            stroke="none"
          />
          <path
            d="m13.5 17.5 3.1 3.1 6-6.2"
            fill="none"
            stroke="#fdfaeb"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "file-text":
      return (
        <svg viewBox="0 0 36 36" className="size-6 sm:size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(6,31,15,0.45)]" aria-hidden="true">
          <defs>
            <linearGradient id="trustDoc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#f7f4e2" />
              <stop offset="100%" stopColor="#cde6d3" />
            </linearGradient>
          </defs>
          <ellipse cx="18" cy="31.8" rx="9" ry="1.7" fill="#06210f" stroke="none" opacity="0.32" />
          <path
            d="M9 5.5h12.5l6.5 6.5v17.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2Z"
            fill="url(#trustDoc)"
            stroke="#ffffff"
            strokeWidth="0.9"
          />
          <path d="M21.5 5.5v6.5H28Z" fill="#e9b957" stroke="none" />
          <rect x="11" y="11" width="6.5" height="2" rx="1" fill="#176d35" stroke="none" />
          <rect x="11" y="16" width="13" height="2" rx="1" fill="#176d35" stroke="none" opacity="0.85" />
          <rect x="11" y="21" width="13" height="2" rx="1" fill="#176d35" stroke="none" opacity="0.85" />
          <rect x="11" y="26" width="9" height="2" rx="1" fill="#e9b957" stroke="none" />
        </svg>
      );

    case "headset":
    default:
      return (
        <svg viewBox="0 0 36 36" className="size-6 sm:size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(6,31,15,0.45)]" aria-hidden="true">
          <defs>
            <linearGradient id="headBand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#e5f4ea" />
              <stop offset="100%" stopColor="#8cc89f" />
            </linearGradient>
            <linearGradient id="headCup" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff3c4" />
              <stop offset="55%" stopColor="#e9b957" />
              <stop offset="100%" stopColor="#a87018" />
            </linearGradient>
          </defs>
          <ellipse cx="18" cy="31.5" rx="9" ry="1.7" fill="#06210f" stroke="none" opacity="0.32" />
          <path
            d="M7.5 19v-2.2a10.5 10.5 0 0 1 21 0V19"
            fill="none"
            stroke="url(#headBand)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <rect x="5.5" y="17.5" width="5.2" height="9.5" rx="2.4" fill="url(#headCup)" stroke="#ffffff" strokeWidth="0.7" />
          <rect x="25.3" y="17.5" width="5.2" height="9.5" rx="2.4" fill="url(#headCup)" stroke="#ffffff" strokeWidth="0.7" />
          <path
            d="M27.5 27c0 2.8-2.5 4.2-6 4.2H18"
            fill="none"
            stroke="#fdfaeb"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="17.2" cy="31.2" r="1.6" fill="#f3d77d" stroke="#0d4721" strokeWidth="0.6" />
        </svg>
      );
  }
}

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
          <h2 className="mt-2 text-[clamp(32px,5.5vw,48px)] leading-[1.15] font-extrabold tracking-tight text-[#6b0e0f]">
            भरोसा क्यों करें?
          </h2>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#6b0e0f]/45 to-transparent" />
        </header>

        <ul className="mt-10 grid grid-cols-2 gap-2.5 sm:gap-4">
          {reasons.map((reason, index) => (
            <li
              key={reason.title}
              className="group relative overflow-hidden rounded-2xl border border-[#6b0e0f]/15 bg-[#fffdf7] p-3.5 shadow-[0_8px_22px_-12px_#38070826] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#176d35]/40 hover:shadow-[0_18px_32px_-16px_rgba(12,51,34,0.22)] sm:p-5 sm:pr-6"
            >
              <span
                className="pointer-events-none absolute top-2 right-2.5 select-none font-display text-[54px] leading-none font-extrabold tracking-[-0.04em] text-[#6b0e0f]/[0.04] [-webkit-text-stroke:1.4px_rgba(107,14,15,0.2)] transition-all duration-300 group-hover:scale-105 group-hover:text-[#e9b957]/20 group-hover:[-webkit-text-stroke:1.6px_rgba(107,14,15,0.34)] sm:top-1/2 sm:right-5 sm:-translate-y-1/2 sm:text-[78px] sm:[-webkit-text-stroke:1.6px_rgba(107,14,15,0.2)]"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative z-[1] flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5 sm:pr-24">
                {/* 3D Green Icon Pedestal */}
                <span className="relative grid size-12 shrink-0 place-items-center rounded-xl border border-[#72cf92]/60 bg-gradient-to-b from-[#2f8c4e] via-[#176f36] to-[#0f4a24] shadow-[0_5px_0_#082f16,0_12px_18px_-6px_rgba(12,51,34,0.45),inset_0_2px_2px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(6,31,15,0.5)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:[transform:perspective(420px)_rotateX(8deg)_rotateY(-8deg)_scale(1.06)] sm:size-16 sm:rounded-2xl sm:shadow-[0_6px_0_#082f16,0_14px_22px_-6px_rgba(12,51,34,0.45),inset_0_2px_2px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(6,31,15,0.5)]">
                  <span
                    className="pointer-events-none absolute inset-x-1.5 top-1 h-4 rounded-t-lg bg-gradient-to-b from-white/35 to-transparent sm:h-5 sm:rounded-t-xl"
                    aria-hidden="true"
                  />
                  <TrustIcon3D id={reason.id} />
                </span>

                <strong className="min-w-0 flex-1 text-[13.5px] leading-snug font-bold text-[#381313] sm:text-[16.5px]">
                  {reason.title}
                </strong>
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
