const highlights = [
  {
    label: (
      <>
        पथरी की
        <br />
        बुनियादी समझ
      </>
    ),
    iconSrc: "/images/hero-icon-kidney.png",
  },
  {
    label: (
      <>
        संभावित
        <br />
        लक्षण पहचानें
      </>
    ),
    iconSrc: "/images/hero-icon-droplet.png",
  },
  {
    label: (
      <>
        लेबल व रिपोर्ट
        <br />
        साक्षरता
      </>
    ),
    iconSrc: "/images/hero-icon-report.png",
  },
  {
    label: (
      <>
        डॉक्टर से
        <br />
        कब मिलें
      </>
    ),
    iconSrc: "/images/hero-icon-doctor-shield.png",
  },
];

const tickerItems = ["स्वास्थ्य जागरूकता", "दस्तावेज़ व लेबल साक्षरता", "सुरक्षित व संतुलित जानकारी"];

export default function Hero() {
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

            <h1 className="mt-6 text-[clamp(32px,8.5vw,40px)] leading-[1.35] font-extrabold tracking-[-0.02em] lg:text-[clamp(40px,4.4vw,56px)] lg:leading-[1.32]">
              किडनी और पित्ताशय
              <br />
              <span className="text-[#fff8ea]">की पथरी को</span>
              <em className="block bg-gradient-to-r from-[#ffe9a0] via-[#e6c57a] to-[#c9973f] bg-clip-text pb-1 text-transparent not-italic">
                सही जानकारी से समझें।
              </em>
            </h1>

            <p className="mx-auto mt-5 max-w-[560px] text-[14px] leading-[1.75] text-[#eadccd] md:text-[15.5px] md:leading-[1.85] lg:mx-0">
              इस गाइड में किडनी व पित्ताशय की पथरी, संभावित लक्षण, देखभाल और उत्पाद लेबल व लैब रिपोर्ट पढ़ने की बातें सरल रूप में जानें।
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-center lg:justify-start lg:gap-7">
              <a
                href="#care"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border border-[#f2d474]/80 bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#dc6413] px-7 text-[14.5px] font-extrabold text-[#42170d] shadow-[0_12px_30px_-8px_#f6b73588,inset_0_1px_0_#fff6c0] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-8px_#f6b735aa] active:translate-y-0"
              >
                लक्षण व जानकारी पढ़ें
                <span className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true">↓</span>
              </a>
              <a
                href="#features"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 text-[14px] font-bold text-[#f5e7d5] transition-colors hover:text-[#ffe9a0]"
              >
                <span className="underline decoration-[#e2c46f]/50 underline-offset-[6px] group-hover:decoration-[#ffe9a0]">
                  लेबल पढ़ना सीखें
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Visual stage */}
          <div className="relative mx-auto h-[320px] w-full max-w-[520px] sm:h-[380px] lg:h-[440px]">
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
              className="pointer-events-none absolute top-[4%] right-[-4%] w-[min(62%,300px)] select-none object-contain opacity-[0.42] drop-shadow-[0_0_24px_#ff9f4d30] md:opacity-[0.5]"
              src="/images/hero-kidney-illustration.png"
              alt=""
              aria-hidden="true"
              decoding="async"
            />

            <img
              className="absolute bottom-0 left-1/2 z-[1] h-full w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_24px_28px_#08040399]"
              src="/images/stone-nil-bottle.png"
              alt="लेबल-पठन शिक्षा के लिए प्रयुक्त संदर्भ उत्पाद पैक"
            />

            {/* Seal anchored to bottle shoulder */}
            <div className="absolute top-[6%] left-[12%] z-[2] grid size-[72px] rotate-[-10deg] content-center rounded-full border border-[#e2c46f] bg-gradient-to-br from-[#1f5c40] to-[#0f3324] text-center text-[#f3d77d] shadow-[0_0_0_3px_#1b110e,0_0_0_4px_#d8b75566,0_12px_24px_-8px_#000] md:size-[92px] lg:left-[10%]">
              <span className="text-base leading-none md:text-lg" aria-hidden="true">✳</span>
              <small className="mt-1 text-[9px] leading-[1.3] font-bold md:text-[10.5px]">
                शैक्षिक
                <br />
                अध्ययन
              </small>
            </div>
          </div>
        </div>

        {/* Highlights: full-width row */}
        <ul
          className="mt-10 grid grid-cols-2 gap-2.5 md:mt-12 md:gap-3 lg:grid-cols-4 lg:gap-4"
          aria-label="मुख्य शिक्षा बिंदु"
        >
          {highlights.map((item, index) => (
            <li
              key={index}
              className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 text-left text-[12px] leading-[1.4] font-semibold text-[#f4ead7] shadow-[0_8px_20px_-12px_#000] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e2c46f]/40 hover:bg-white/[0.1] md:gap-4 md:p-4 md:text-[13px] lg:p-5"
            >
              <span
                className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#ffe9a0]/20 to-[#c9973f]/10 p-1.5 ring-1 ring-[#e2c46f]/40 transition-transform duration-300 group-hover:scale-105 md:size-12"
                aria-hidden="true"
              >
                <img
                  src={item.iconSrc}
                  alt=""
                  className="size-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
                  decoding="async"
                />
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
