const highlights = [
  {
    id: "kidney",
    label: (
      <>
        पथरी की
        <br />
        बुनियादी समझ
      </>
    ),
  },
  {
    id: "droplet",
    label: (
      <>
        संभावित
        <br />
        लक्षण पहचानें
      </>
    ),
  },
  {
    id: "report",
    label: (
      <>
        लेबल व रिपोर्ट
        <br />
        साक्षरता
      </>
    ),
  },
  {
    id: "shield",
    label: (
      <>
        डॉक्टर से
        <br />
        कब मिलें
      </>
    ),
  },
];

function HeroHighlightIcon3D({ id }) {
  switch (id) {
    case "kidney":
      return (
        <svg viewBox="0 0 36 36" className="size-7 [stroke:none] drop-shadow-[0_3px_3px_rgba(72,7,8,0.35)] md:size-8" aria-hidden="true">
          <defs>
            <radialGradient id="heroKidneyGrad" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#f26b6b" />
              <stop offset="40%" stopColor="#a61c1e" />
              <stop offset="85%" stopColor="#6b0e0f" />
              <stop offset="100%" stopColor="#3c0506" />
            </radialGradient>
          </defs>
          <path
            d="M14.2 6.8C9.2 5.2 4.5 9.3 4.5 16.5c0 6.5 4.1 10.6 8.3 9.7 3.1-.7 4-3.7 2.5-6.6-1-1.9-2.2-2.7-1.9-4.5.3-1.7 1.7-2.7 3-2.3"
            fill="url(#heroKidneyGrad)"
            stroke="#fff4d8"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          <path
            d="M21.8 6.8c5-1.6 9.7 2.5 9.7 9.7 0 6.5-4.1 10.6-8.3 9.7-3.1-.7-4-3.7-2.5-6.6 1-1.9 2.2-2.7 1.9-4.5-.3-1.7-1.7-2.7-3-2.3"
            fill="url(#heroKidneyGrad)"
            stroke="#fff4d8"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          <path d="M14.8 18.8c.5 4.6 1.5 7.5 1.8 11.4M21.2 18.8c-.5 4.6-1.5 7.5-1.8 11.4" fill="none" stroke="#8a1416" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M8.5 11.5a4.5 4.5 0 0 0-1.4 4.8M27.5 11.5a4.5 4.5 0 0 1 1.4 4.8" fill="none" stroke="#fff7e2" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case "droplet":
      return (
        <svg viewBox="0 0 36 36" className="size-7 [stroke:none] drop-shadow-[0_3px_3px_rgba(72,7,8,0.35)] md:size-8" aria-hidden="true">
          <defs>
            <radialGradient id="heroDropGrad" cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#ff9486" />
              <stop offset="38%" stopColor="#b01d20" />
              <stop offset="82%" stopColor="#6b0e0f" />
              <stop offset="100%" stopColor="#3c0506" />
            </radialGradient>
          </defs>
          <path
            d="M18 4.2S8.6 14.3 8.6 21.3a9.4 9.4 0 0 0 18.8 0C27.4 14.3 18 4.2 18 4.2Z"
            fill="url(#heroDropGrad)"
            stroke="#fff4d8"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          <path d="M13.3 18.5c-.7 2.2-.3 4.8 1.2 6.5" fill="none" stroke="#fff7e2" strokeWidth="1.9" strokeLinecap="round" opacity="0.85" />
          <circle cx="14.5" cy="14.5" r="1.3" fill="#fff7e2" stroke="none" opacity="0.9" />
        </svg>
      );

    case "report":
      return (
        <svg viewBox="0 0 36 36" className="size-7 [stroke:none] drop-shadow-[0_3px_3px_rgba(72,7,8,0.35)] md:size-8" aria-hidden="true">
          <defs>
            <linearGradient id="heroDocGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#b82224" />
              <stop offset="60%" stopColor="#6b0e0f" />
              <stop offset="100%" stopColor="#420607" />
            </linearGradient>
          </defs>
          <path
            d="M9 5.5h12.5l6.5 6.5v17.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2Z"
            fill="url(#heroDocGrad)"
            stroke="#f5d47a"
            strokeWidth="1"
          />
          <path d="M21.5 5.5v6.5H28Z" fill="#e9b957" stroke="none" />
          <rect x="11.2" y="13.5" width="12.5" height="2" rx="1" fill="#fdfaeb" stroke="none" opacity="0.9" />
          <rect x="11.2" y="18" width="12.5" height="2" rx="1" fill="#fdfaeb" stroke="none" opacity="0.85" />
          <rect x="11.2" y="22.5" width="8.5" height="2" rx="1" fill="#f3d77d" stroke="none" />
          <circle cx="23.5" cy="24.5" r="2.6" fill="#e9b957" stroke="#420607" strokeWidth="0.7" />
        </svg>
      );

    case "shield":
    default:
      return (
        <svg viewBox="0 0 36 36" className="size-7 [stroke:none] drop-shadow-[0_3px_3px_rgba(72,7,8,0.35)] md:size-8" aria-hidden="true">
          <defs>
            <linearGradient id="heroShieldRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff7d6" />
              <stop offset="50%" stopColor="#e9b957" />
              <stop offset="100%" stopColor="#a17122" />
            </linearGradient>
            <radialGradient id="heroShieldBody" cx="35%" cy="28%" r="75%">
              <stop offset="0%" stopColor="#c42528" />
              <stop offset="58%" stopColor="#6b0e0f" />
              <stop offset="100%" stopColor="#3b0506" />
            </radialGradient>
          </defs>
          <path d="M18 4.2 28.8 8.3v8.1c0 6.8-4.5 11.9-10.8 14.4C11.7 28.3 7.2 23.2 7.2 16.4V8.3L18 4.2Z" fill="url(#heroShieldRim)" stroke="none" />
          <path d="M18 6.4 26.6 9.8v6.6c0 5.5-3.6 9.7-8.6 11.8-5-2.1-8.6-6.3-8.6-11.8V9.8L18 6.4Z" fill="url(#heroShieldBody)" stroke="none" />
          <path d="m13.5 17.5 3.1 3.1 6-6.2" fill="none" stroke="#fdfaeb" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

const tickerItems = ["स्वास्थ्य जागरूकता", "दस्तावेज़ व लेबल साक्षरता", "सुरक्षित व संतुलित जानकारी"];

export default function Hero({ onOpenModal }) {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(117deg,#21100d_0%,#501310_58%,#310d0d_100%)] text-white">
      {/* Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_30%,#d5914348,transparent_42%),radial-gradient(ellipse_at_4%_92%,#55723b40,transparent_40%),radial-gradient(ellipse_at_50%_40%,#7c352050,transparent_58%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-[280px] -right-[120px] size-[560px] rounded-full border border-[#e5c87924] md:-right-[60px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[92%] max-w-[1160px] py-10 md:py-14 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-8">
          {/* Copy */}
          <div className="mx-auto max-w-[620px] text-center lg:mx-0 lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#e2c46f]/40 bg-[#f4df91]/10 px-3.5 py-1.5 text-[12px] font-semibold text-[#f3dc9a] backdrop-blur-sm md:text-[13px]">
              <span className="size-1.5 rounded-full bg-[#80c95f] shadow-[0_0_8px_#80c95f]" aria-hidden="true" />
              आज से करें अपनी सेहत की बेहतर देखभाल · स्वास्थ्य शिक्षा
            </p>

            <h2 className="mt-6 text-[clamp(32px,8.5vw,40px)] leading-[1.35] font-extrabold tracking-[-0.02em] lg:text-[clamp(40px,4.4vw,56px)] lg:leading-[1.32]">
              किडनी और पित्ताशय
              <br />
              <span className="text-[#fff8ea]">की पथरी को</span>
              <em className="block bg-gradient-to-r from-[#ffe9a0] via-[#e6c57a] to-[#c9973f] bg-clip-text pb-1 text-transparent not-italic">
                सही जानकारी से समझें।
              </em>
            </h2>

            <p className="mx-auto mt-5 max-w-[560px] text-[14px] leading-[1.75] text-[#eadccd] md:text-[15.5px] md:leading-[1.85] lg:mx-0">
              इस गाइड में किडनी व पित्ताशय की पथरी, संभावित लक्षण, देखभाल और उत्पाद लेबल व लैब रिपोर्ट पढ़ने की बातें सरल रूप में जानें।
            </p>

            <div className="mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => onOpenModal?.("किडनी स्टोन संबंधी सामान्य जानकारी")}
                className="group inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-[#f2d474]/80 bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#dc6413] px-7 text-[14.5px] font-extrabold text-[#42170d] shadow-[0_12px_30px_-8px_#f6b73588,inset_0_1px_0_#fff6c0] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-8px_#f6b735aa] active:translate-y-0"
              >
                जानकारी प्राप्त करें
                <span className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          {/* Visual stage */}
          <div className="relative mx-auto h-[430px] w-full max-w-[520px] sm:h-[440px] lg:h-[470px]">
            {/* Soft floor glow */}
            <div
              className="pointer-events-none absolute inset-x-[10%] bottom-[2%] h-[18%] rounded-[50%] bg-[#e0954a]/25 blur-2xl"
              aria-hidden="true"
            />
            {/* Halo behind product */}
            <div
              className="pointer-events-none absolute inset-[6%_10%] rounded-full bg-[radial-gradient(ellipse,#e0954a38,#6a2a1a22_52%,transparent_72%)] blur-xl"
              aria-hidden="true"
            />

            <img
              className="pointer-events-none absolute -top-[2%] left-1/2 z-[1] w-[96%] max-w-[440px] -translate-x-1/2 select-none object-contain opacity-75 drop-shadow-[0_0_24px_#ff9f4d30]"
              src="/images/hero-kidney-illustration.webp"
              alt=""
              aria-hidden="true"
              decoding="async"
            />

            <img
              className="absolute bottom-0 left-1/2 z-[2] h-[88%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_24px_28px_#08040399] sm:h-[86%] lg:h-[86%]"
              src="/images/stone-nil-bottle.webp"
              alt="लेबल-पठन शिक्षा के लिए प्रयुक्त संदर्भ उत्पाद पैक"
            />

            {/* Seal anchored to bottle shoulder */}
            <div className="absolute top-[5%] left-[3%] z-[3] grid size-[88px] -rotate-3 content-center justify-items-center rounded-full border-2 border-[#e2c46f] bg-gradient-to-br from-[#236949] via-[#175137] to-[#0c2d1f] px-2 text-center text-[#f7df94] shadow-[0_0_0_3px_#1b110e,0_0_0_4px_#d8b75566,0_14px_26px_-8px_#000,inset_0_2px_4px_rgba(255,255,255,0.2)] sm:left-[6%] sm:size-[104px] md:size-[118px] lg:left-[5%]">
              <span
                className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#f3d77d]/40"
                aria-hidden="true"
              />
              <svg viewBox="0 0 24 24" className="relative size-4 text-[#ffe89e] sm:size-5" aria-hidden="true">
                <path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="relative mt-1 block text-[12px] leading-[1.3] font-extrabold tracking-tight text-[#fff5d2] sm:text-[13.5px] md:text-[15px]">
                स्वास्थ्य
                <br />
                शिक्षा
              </span>
            </div>
          </div>
        </div>

        {/* Highlights: full-width row */}
        <ul
          className="mt-10 grid grid-cols-2 gap-2.5 md:mt-12 md:gap-3 lg:grid-cols-4 lg:gap-4"
          aria-label="मुख्य शिक्षा बिंदु"
        >
          {highlights.map((item) => (
            <li
              key={item.id}
              className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 text-left text-[12px] leading-[1.4] font-semibold text-[#f4ead7] shadow-[0_8px_20px_-12px_#000] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e2c46f]/50 hover:bg-white/[0.11] md:gap-4 md:p-4 md:text-[13px] lg:p-5"
            >
              <span
                className="relative grid size-12 shrink-0 place-items-center rounded-xl border border-[#fff7dc]/90 bg-gradient-to-b from-[#fdfaeb] via-[#f7e7bb] to-[#e4bd6b] shadow-[0_4px_0_#9b6f26,0_10px_18px_-6px_rgba(0,0,0,0.55),inset_0_1.5px_1px_rgba(255,255,255,0.95)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:[transform:perspective(360px)_rotateX(8deg)_rotateY(-8deg)_scale(1.06)] md:size-13"
                aria-hidden="true"
              >
                <span
                  className="pointer-events-none absolute inset-x-1 top-0.5 h-3.5 rounded-t-lg bg-gradient-to-b from-white/70 to-transparent"
                  aria-hidden="true"
                />
                <HeroHighlightIcon3D id={item.id} />
              </span>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Ticker */}
      <div className="relative border-t border-white/10 bg-black/15 backdrop-blur-sm">
        <div className="mx-auto flex min-h-[48px] w-[92%] max-w-[1160px] items-center gap-3 overflow-x-auto whitespace-nowrap text-[11px] tracking-[0.02em] text-[#e0d1c5] [scrollbar-width:none] md:min-h-[56px] md:justify-center md:gap-6 md:text-[12.5px] [&::-webkit-scrollbar]:hidden">
          {tickerItems.map((text, index) => (
            <span key={text} className="flex shrink-0 items-center gap-3 md:gap-6">
              {index > 0 && (
                <i className="size-1 shrink-0 rounded-full bg-[#dfc47e] shadow-[0_0_6px_#dfc47e]" aria-hidden="true" />
              )}
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
