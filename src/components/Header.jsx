const navigationLinks = [
  ["#wellness", "वेलनेस"],
  ["#symptoms", "लक्षण"],
  ["#understand", "पथरी समझें"],
  ["#care", "देखभाल"],
  ["#features", "लेबल पढ़ें"],
  ["#report", "रिपोर्ट"],
  ["#faq", "सामान्य सवाल"],
];

export default function Header({ onOpenModal }) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#eadcc9] bg-[#fdfaeb]/95 backdrop-blur-lg" id="home">
      <div className="mx-auto flex min-h-[78px] w-[92%] max-w-[1160px] items-center justify-between gap-4 max-[650px]:min-h-[70px] max-[650px]:gap-2 max-[360px]:w-[96%]">
        <a
          className="group inline-flex shrink-0 items-center gap-2.5 py-1"
          href="#home"
          aria-label="Swasth Bharat Herbal — Stone Nil स्वास्थ्य शिक्षा होम"
        >
          <img
            className="h-[54px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] max-[650px]:h-[48px]"
            src="/images/swasth-bharat-logo.webp"
            alt="Swasth Bharat Herbal लोगो"
          />
          <span className="hidden border-l border-[#6b0e0f]/20 pl-2.5 leading-tight sm:block">
            <strong className="block font-display text-[13.5px] font-extrabold tracking-tight text-[#6b0e0f]">
              Stone Nil
            </strong>
            <small className="block text-[10.5px] font-bold text-[#644744]">
              स्वास्थ्य शिक्षा मार्गदर्शिका
            </small>
          </span>
        </a>

        <nav className="hidden items-center gap-3 text-[12px] font-bold text-[#6b0e0f] xl:gap-5 xl:text-[13px] lg:flex" aria-label="मुख्य नेविगेशन">
          {navigationLinks.map(([href, label]) => (
            <a className="whitespace-nowrap transition-colors hover:text-[#a8321b]" href={href} key={href}>{label}</a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => onOpenModal?.("सामान्य शैक्षिक सवाल / संपर्क जानकारी")}
          className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[#e4b553] bg-gradient-to-r from-[#ffe27a] to-[#f7b334] px-3.5 py-2 text-[12px] font-extrabold text-[#6b0e0f] shadow-sm transition hover:brightness-105 max-[650px]:min-h-9 max-[650px]:px-3 max-[650px]:py-1.5 max-[650px]:text-[11.5px]"
        >
          जानकारी पूछें <span aria-hidden="true">↗</span>
        </button>
      </div>
    </header>
  );
}
