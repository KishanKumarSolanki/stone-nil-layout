import { useState } from "react";

const navigationLinks = [
  ["#symptoms", "लक्षण"],
  ["#understand", "पथरी समझें"],
  ["#care", "देखभाल"],
  ["#features", "लेबल पढ़ें"],
  ["#report", "रिपोर्ट"],
  ["#faq", "सामान्य सवाल"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-[#ece5d8] bg-[rgba(255,253,247,0.96)] backdrop-blur-lg" id="home">
      <div className="mx-auto flex min-h-[76px] w-[92%] max-w-[1160px] items-center justify-between gap-5 max-[650px]:min-h-[68px] max-[650px]:gap-2 max-[360px]:w-[96%]">
        <a className="inline-flex shrink-0 items-center gap-2.5 text-[17px] font-extrabold leading-tight tracking-[-0.02em] text-wine max-[650px]:text-[15.5px] max-[360px]:gap-1.5" href="#home" aria-label="Stone Nil — स्वास्थ्य शिक्षा होम">
          <span className="grid size-[38px] shrink-0 place-items-center rounded-full bg-green text-xl text-cream max-[650px]:size-[34px] max-[360px]:size-8" aria-hidden="true">✳</span>
          <span>
            Stone Nil
            <small className="mt-0.5 block text-[11px] font-semibold tracking-[0.02em] text-[#6e5f55] max-[360px]:hidden">स्वास्थ्य शिक्षा मार्गदर्शिका</small>
          </span>
        </a>
        <nav className="hidden items-center gap-3 text-[12px] font-bold text-[#50221b] xl:gap-5 xl:text-[13px] lg:flex" aria-label="मुख्य नेविगेशन">
          {navigationLinks.map(([href, label]) => (
            <a className="whitespace-nowrap transition-colors hover:text-green" href={href} key={href}>{label}</a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#e4b553] bg-gradient-to-r from-[#ffe27a] to-[#f7b334] px-3.5 py-2 text-[12px] font-extrabold text-[#5a1c10] shadow-sm transition hover:brightness-105 max-[650px]:min-h-9 max-[650px]:px-2.5 max-[650px]:py-1.5 max-[650px]:text-[10.5px] max-[360px]:gap-1 max-[360px]:px-2 max-[360px]:text-[9px]" href="#red-flags">
            आपात संकेत <span aria-hidden="true">↗</span>
          </a>
          <button
            className="grid size-10 place-items-center rounded-md border border-[#e7ddcb] text-wine transition hover:bg-[#f4efdf] max-[360px]:size-9 lg:hidden"
            type="button"
            aria-label={menuOpen ? "नेविगेशन बंद करें" : "नेविगेशन खोलें"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
              {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className={`${menuOpen ? "grid" : "hidden"} absolute left-0 right-0 top-full gap-1 border-t border-[#ece5d8] bg-[#fffdf7] px-[4%] py-3 shadow-[0_14px_24px_#35200c18] lg:hidden`}
        aria-label="मोबाइल नेविगेशन"
      >
        {navigationLinks.map(([href, label]) => (
          <a
            className="rounded-md px-3 py-2.5 text-[13px] font-bold text-[#50221b] transition-colors hover:bg-[#f4efdf] hover:text-green"
            href={href}
            key={href}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
