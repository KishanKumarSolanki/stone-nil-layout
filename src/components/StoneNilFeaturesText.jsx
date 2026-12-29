const features = [
  {
    id: "kidney",
    title: "Kidney Wellness",
    hindi: "किडनी की सामान्य देखभाल में सहयोग",
  },
  {
    id: "digestive",
    title: "Digestive Wellness",
    hindi: "पाचन संबंधी सामान्य देखभाल",
  },
  {
    id: "formula",
    title: "Ayurvedic Formula",
    hindi: "आयुर्वेदिक फॉर्मूला",
  },
  {
    id: "herbal",
    title: "Herbal Ingredients",
    hindi: "प्राकृतिक हर्बल सामग्री",
  },
  {
    id: "quality",
    title: "Quality Focus",
    hindi: "गुणवत्ता पर विशेष ध्यान",
  },
];

function FeatureIcon3D({ id }) {
  switch (id) {
    case "kidney":
      return (
        <svg viewBox="0 0 36 36" className="size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(72,7,8,0.38)]" aria-hidden="true">
          <defs>
            <radialGradient id="drop3d" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ff9a8b" />
              <stop offset="32%" stopColor="#a61c1e" />
              <stop offset="78%" stopColor="#6b0e0f" />
              <stop offset="100%" stopColor="#3b0506" />
            </radialGradient>
            <linearGradient id="dropRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff8dc" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#e9b957" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <ellipse cx="18" cy="31.5" rx="7" ry="1.8" fill="#480708" stroke="none" opacity="0.25" />
          <path
            d="M18 4.2C18 4.2 8.5 14.4 8.5 21.4a9.5 9.5 0 0 0 19 0C27.5 14.4 18 4.2 18 4.2Z"
            fill="url(#drop3d)"
            stroke="url(#dropRim)"
            strokeWidth="1.2"
          />
          <path
            d="M13.3 18.6c-.7 2.2-.3 4.8 1.2 6.6"
            fill="none"
            stroke="#fff7e2"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
          <circle cx="14.5" cy="14.5" r="1.4" fill="#fff7e2" stroke="none" opacity="0.9" />
        </svg>
      );

    case "digestive":
      return (
        <svg viewBox="0 0 36 36" className="size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(72,7,8,0.38)]" aria-hidden="true">
          <defs>
            <radialGradient id="heart3d" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#ff9f8e" />
              <stop offset="35%" stopColor="#a81d1f" />
              <stop offset="80%" stopColor="#6b0e0f" />
              <stop offset="100%" stopColor="#3c0506" />
            </radialGradient>
          </defs>
          <ellipse cx="18" cy="31.5" rx="8" ry="1.8" fill="#480708" stroke="none" opacity="0.25" />
          <path
            d="M18 30.2s-11.5-6.9-11.5-15a6.5 6.5 0 0 1 11.5-4.1A6.5 6.5 0 0 1 29.5 15.2c0 8.1-11.5 15-11.5 15Z"
            fill="url(#heart3d)"
            stroke="#fce8b8"
            strokeOpacity="0.6"
            strokeWidth="1.1"
          />
          <path
            d="M9.8 13.5a3.7 3.7 0 0 1 4.6-2.4"
            fill="none"
            stroke="#fff7e2"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M9.5 18.2h4l2-3.7 3 7.2 2.2-3.5h5.8"
            fill="none"
            stroke="#fdfaeb"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "formula":
      return (
        <svg viewBox="0 0 36 36" className="size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(72,7,8,0.38)]" aria-hidden="true">
          <defs>
            <linearGradient id="glass3d" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#f3e1b4" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#c99c4c" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="potion3d" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c9292b" />
              <stop offset="55%" stopColor="#6b0e0f" />
              <stop offset="100%" stopColor="#3c0506" />
            </linearGradient>
          </defs>
          <ellipse cx="18" cy="32" rx="9" ry="1.8" fill="#480708" stroke="none" opacity="0.25" />
          <path
            d="M14.2 5.5v7.8l-6.4 13a2.6 2.6 0 0 0 2.3 3.7h15.8a2.6 2.6 0 0 0 2.3-3.7l-6.4-13V5.5Z"
            fill="url(#glass3d)"
            stroke="#6b0e0f"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M10.4 20.5h15.2l2.1 4.4a1.6 1.6 0 0 1-1.4 2.3H9.7a1.6 1.6 0 0 1-1.4-2.3Z"
            fill="url(#potion3d)"
            stroke="none"
          />
          <rect x="12.5" y="4" width="11" height="2.6" rx="1.3" fill="#6b0e0f" stroke="#fdfaeb" strokeWidth="0.8" />
          <ellipse cx="18" cy="20.5" rx="7.2" ry="1.5" fill="#e96e61" stroke="none" opacity="0.85" />
          <circle cx="15" cy="23.8" r="1.2" fill="#fdfaeb" stroke="none" opacity="0.85" />
          <circle cx="20.5" cy="24.5" r="0.9" fill="#fdfaeb" stroke="none" opacity="0.75" />
          <path d="M13 15.5l-2.5 5.2" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
        </svg>
      );

    case "herbal":
      return (
        <svg viewBox="0 0 36 36" className="size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(72,7,8,0.38)]" aria-hidden="true">
          <defs>
            <linearGradient id="leafLight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d9534f" />
              <stop offset="48%" stopColor="#8f181a" />
              <stop offset="100%" stopColor="#6b0e0f" />
            </linearGradient>
            <linearGradient id="leafDark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6b0e0f" />
              <stop offset="100%" stopColor="#3c0506" />
            </linearGradient>
          </defs>
          <ellipse cx="18" cy="31.5" rx="8" ry="1.7" fill="#480708" stroke="none" opacity="0.22" />
          <path
            d="M28.5 6.5C17 6.5 8.5 13 8.5 25c12 0 20-7 20-18.5Z"
            fill="url(#leafLight)"
            stroke="#fdfaeb"
            strokeOpacity="0.65"
            strokeWidth="1.1"
          />
          <path
            d="M8.5 25c12 0 20-7 20-18.5-4.5 7.5-11.2 13.5-20 18.5Z"
            fill="url(#leafDark)"
            stroke="none"
            opacity="0.72"
          />
          <path
            d="M6.5 29.5c3.5-4.2 10.5-11 20.5-20.5"
            fill="none"
            stroke="#fdfaeb"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M14.5 20.5l-.5-4.2M19 16.5l-.5-3.8M17.5 18l4 .4"
            fill="none"
            stroke="#f5db95"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      );

    case "quality":
    default:
      return (
        <svg viewBox="0 0 36 36" className="size-8 [stroke:none] drop-shadow-[0_4px_4px_rgba(72,7,8,0.38)]" aria-hidden="true">
          <defs>
            <linearGradient id="shieldRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff7d6" />
              <stop offset="50%" stopColor="#e9b957" />
              <stop offset="100%" stopColor="#a17122" />
            </linearGradient>
            <radialGradient id="shieldBody" cx="35%" cy="28%" r="75%">
              <stop offset="0%" stopColor="#b02123" />
              <stop offset="55%" stopColor="#6b0e0f" />
              <stop offset="100%" stopColor="#3b0506" />
            </radialGradient>
          </defs>
          <ellipse cx="18" cy="32" rx="7.5" ry="1.7" fill="#480708" stroke="none" opacity="0.25" />
          <path
            d="M18 4.2 28.8 8.3v8.1c0 6.8-4.5 11.9-10.8 14.4C11.7 28.3 7.2 23.2 7.2 16.4V8.3L18 4.2Z"
            fill="url(#shieldRim)"
            stroke="none"
          />
          <path
            d="M18 6.4 26.6 9.8v6.6c0 5.5-3.6 9.7-8.6 11.8-5-2.1-8.6-6.3-8.6-11.8V9.8L18 6.4Z"
            fill="url(#shieldBody)"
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
  }
}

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
          <h2 className="mt-3 text-[clamp(30px,5vw,46px)] leading-[1.15] font-extrabold tracking-tight text-[#fdfaeb]">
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
                className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#fdfaeb]/18 bg-[#fdfaeb]/[0.08] p-5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(253,250,235,0.16)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#e9b957]/60 hover:bg-[#fdfaeb]/[0.13] hover:shadow-[0_22px_40px_-16px_rgba(0,0,0,0.65)] md:gap-5 md:p-6 ${
                  isLastOdd ? "md:col-span-2 md:mx-auto md:w-[calc(50%-10px)]" : ""
                }`}
              >
                <span
                  className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#f3d77d]/65 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <span
                  className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 select-none font-display text-[64px] leading-none font-extrabold tracking-[-0.04em] text-[#fdfaeb]/[0.04] [-webkit-text-stroke:1.5px_rgba(243,215,125,0.3)] transition-all duration-300 group-hover:scale-105 group-hover:text-[#f3d77d]/15 group-hover:[-webkit-text-stroke:1.7px_rgba(243,215,125,0.5)] sm:right-5 sm:text-[84px]"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* 3D sculpted icon pedestal */}
                <span className="relative z-[1] grid size-16 shrink-0 place-items-center rounded-2xl border border-[#fff7dc]/90 bg-gradient-to-b from-[#fdfaeb] via-[#f6e4b1] to-[#dfb561] shadow-[0_6px_0_#9b6f26,0_14px_22px_-6px_rgba(0,0,0,0.6),inset_0_2px_2px_rgba(255,255,255,0.95),inset_0_-3px_5px_rgba(166,118,38,0.4)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:[transform:perspective(420px)_rotateX(8deg)_rotateY(-8deg)_scale(1.06)]">
                  <span
                    className="pointer-events-none absolute inset-x-1.5 top-1 h-5 rounded-t-xl bg-gradient-to-b from-white/70 to-transparent"
                    aria-hidden="true"
                  />
                  <FeatureIcon3D id={feature.id} />
                </span>

                <span className="relative z-[1] min-w-0 flex-1 pr-20 sm:pr-24">
                  <strong className="block text-[16px] leading-snug font-bold tracking-tight text-[#fdfaeb] md:text-[17px]">
                    {feature.title}
                  </strong>
                  <span className="mt-1.5 block text-[13.5px] leading-snug font-semibold text-[#f3e1d6] md:text-sm">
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
