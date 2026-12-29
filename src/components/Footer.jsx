const quickLinks = [
  ["#wellness", "वेलनेस सपोर्ट"],
  ["#symptoms", "लक्षण पहचानें"],
  ["#understand", "पथरी समझें"],
  ["#care", "दैनिक देखभाल"],
  ["#features", "लेबल शिक्षा"],
  ["#report", "लैब रिपोर्ट"],
  ["#videos", "वीडियो साक्षरता"],
  ["#faq", "सामान्य सवाल"],
];

export default function Footer({ onOpenModal }) {
  return (
    <footer className="relative overflow-hidden bg-[#6b0e0f] text-[#fdfaeb]">
      {/* Top metallic gold hairline */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#e9b957]/75 to-transparent"
        aria-hidden="true"
      />

      {/* Atmospheric depth */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#8f181a_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,#420506_0%,transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fdfaeb 1px, transparent 1px), linear-gradient(90deg, #fdfaeb 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[92%] max-w-[1160px] pt-12 pb-8 md:pt-14 md:pb-9">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.15fr_.9fr_1fr] lg:gap-10">
          {/* Brand column */}
          <div>
            <div className="flex items-center justify-between gap-4">
              <a
                className="group inline-flex items-center gap-3.5"
                href="#home"
                aria-label="Swasth Bharat Herbal — Stone Nil ऊपर जाएं"
              >
                <span className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#e9b957]/75 bg-gradient-to-b from-[#fdfaeb] to-[#f4e4b8] px-3.5 py-2.5 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.9)] transition-transform duration-300 group-hover:scale-105">
                  <img
                    className="block h-[68px] w-auto object-contain"
                    src="/images/swasth-bharat-logo.webp"
                    alt="Swasth Bharat Herbal लोगो"
                  />
                </span>
                <span className="min-w-0 leading-tight">
                  <strong className="block bg-gradient-to-r from-[#fff5cf] via-[#f3d77d] to-[#e0aa45] bg-clip-text font-display text-lg font-extrabold tracking-tight text-transparent">
                    Swasth Bharat Herbal
                  </strong>
                  <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#f3d77d]/30 bg-[#fdfaeb]/[0.08] px-2.5 py-0.5 text-[11px] font-bold text-[#f4e4db]">
                    <span className="size-1.5 rounded-full bg-[#f3d77d]" aria-hidden="true" />
                    Stone Nil · स्वास्थ्य शिक्षा मार्गदर्शिका
                  </span>
                </span>
              </a>

              <a
                href="#home"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#f3d77d]/45 bg-[#fdfaeb]/[0.08] px-3 py-1.5 text-xs font-bold text-[#f3d77d] shadow-sm transition hover:bg-[#fdfaeb]/[0.16] md:hidden"
              >
                ऊपर जाएं <span aria-hidden="true">↑</span>
              </a>
            </div>

            <p className="mt-5 border-l-2 border-[#e9b957]/60 pl-3.5 text-[13px] leading-[1.8] text-[#f3e1d6]">
              किडनी व पित्ताशय की पथरी से जुड़े संभावित लक्षण, दैनिक स्वास्थ्य देखभाल,
              आयुर्वेदिक वेलनेस शब्दावली तथा लेबल व लैब रिपोर्ट पढ़ने की सरल शैक्षिक सामग्री।
            </p>
          </div>

          {/* Quick links column */}
          <div>
            <p className="mb-3.5 flex items-center gap-2 font-display text-[11.5px] font-extrabold tracking-[0.14em] text-[#f3d77d] uppercase">
              <span className="h-px w-5 bg-[#e9b957]/70" aria-hidden="true" />
              त्वरित नेविगेशन
            </p>
            <nav className="grid grid-cols-2 gap-x-4 gap-y-2.5" aria-label="फुटर नेविगेशन">
              {quickLinks.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="group inline-flex items-center gap-2 text-[13px] font-semibold text-[#f3e1d6] transition-colors hover:text-[#f3d77d]"
                >
                  <span
                    className="size-1 rounded-full bg-[#e9b957]/60 transition-transform group-hover:scale-125 group-hover:bg-[#f3d77d]"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Educational notice + back to top */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#fdfaeb]/16 bg-[#fdfaeb]/[0.07] p-5 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.45)] backdrop-blur-sm md:col-span-2 lg:col-span-1">
            <div>
              <p className="m-0 flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#f3d77d]">
                <span className="grid size-5 place-items-center rounded-full bg-[#e9b957]/20 text-[11px] text-[#f3d77d]" aria-hidden="true">
                  i
                </span>
                शैक्षिक उद्देश्य सूचना
              </p>
              <p className="mt-2.5 mb-0 text-[12.5px] leading-[1.75] text-[#f3e4db]">
                यह वेबसाइट केवल स्वास्थ्य जागरूकता, लक्षण-समझ और लेबल/रिपोर्ट साक्षरता के
                लिए बनाई गई है—यह चिकित्सा निदान, उपचार या बिक्री सलाह नहीं है।
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-3.5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#red-flags"
                  className="text-xs font-bold text-[#ffe594] underline decoration-[#e9b957]/45 underline-offset-4 transition hover:text-[#fdfaeb]"
                >
                  आपात संकेत देखें ↗
                </a>
                <button
                  type="button"
                  onClick={() => onOpenModal?.("सामान्य शैक्षिक सवाल / संपर्क जानकारी")}
                  className="cursor-pointer rounded-full border border-[#f3d77d]/45 bg-[#fdfaeb]/10 px-3 py-1 text-xs font-bold text-[#f3d77d] transition hover:bg-[#fdfaeb]/20"
                >
                  जानकारी पूछें
                </button>
              </div>
              <a
                href="#home"
                className="hidden items-center gap-1.5 rounded-full border border-[#f2d474]/80 bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#e08b1b] px-4 py-1.5 text-xs font-extrabold text-[#42170d] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.5)] transition hover:-translate-y-0.5 hover:brightness-105 md:inline-flex"
              >
                ऊपर जाएं <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom safety & copyright strip */}
        <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-[#e9b957]/30 to-transparent" aria-hidden="true" />
        <div className="mt-5 flex flex-col justify-between gap-2.5 text-[11.5px] text-[#e7cfc8] sm:flex-row sm:items-center">
          <span>Swasth Bharat Herbal · Stone Nil — किडनी, पित्ताशय व आयुर्वेदिक लेबल समझ पर आधारित शैक्षिक सामग्री।</span>
          <span className="inline-flex items-center gap-2 font-semibold text-[#f3d77d]">
            <span className="size-1.5 shrink-0 rounded-full bg-[#f3d77d]" aria-hidden="true" />
            आपात स्थिति में तुरंत नज़दीकी चिकित्सक या अस्पताल से संपर्क करें।
          </span>
        </div>
      </div>
    </footer>
  );
}
