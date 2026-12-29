import SectionHeading from "./SectionHeading.jsx";

const symptoms = [
  {
    title: "पेशाब करते समय जलन होना",
    image: "/images/symptom-burn.webp",
    imageAlt: "पेशाब करते समय जलन के लक्षण का छोटा शैक्षिक चित्र",
  },
  {
    title: "पेशाब का रुक-रुककर आना",
    image: "/images/symptom-flow.webp",
    imageAlt: "पेशाब रुक-रुककर आने के संकेत का छोटा शैक्षिक चित्र",
  },
  {
    title: "खाना खाने के बाद तेज़ दर्द होना",
    image: "/images/symptom-after-meal.webp",
    imageAlt: "भोजन के बाद पेट में तेज़ दर्द का शैक्षिक चित्र",
  },
  {
    title: "पेट और कमर में भारीपन व दर्द महसूस होना",
    image: "/images/symptom-back-ache.webp",
    imageAlt: "पेट और कमर में भारीपन व दर्द का शैक्षिक चित्र",
  },
  {
    title: "पेट के निचले हिस्से में दर्द होना",
    image: "/images/symptom-lower-abdomen.webp",
    imageAlt: "पेट के निचले हिस्से में दर्द का शैक्षिक चित्र",
  },
];

export default function SymptomsSection() {
  return (
    <section className="relative overflow-hidden bg-[#6b0e0f] py-[60px] text-[#fdfaeb] lg:py-[84px]" id="symptoms">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,#4a0708_0%,transparent_55%),radial-gradient(ellipse_at_top_right,#8c191b_0%,transparent_50%)]"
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

      <div className="relative mx-auto w-[92%] max-w-[1160px]">
        <SectionHeading
          dark
          className="mx-auto mb-10 max-w-[780px] text-center md:text-center [&_.heading-eyebrow]:justify-center"
          eyebrow="लक्षण शिक्षा · स्वास्थ्य जागरूकता"
          title="पथरी से होने वाली समस्याओं के लक्षण"
          description="लक्षणों के कई कारण हो सकते हैं; केवल इनसे पथरी का निदान नहीं किया जा सकता।"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[.76fr_1.24fr] lg:gap-7">
          {/* Left awareness card */}
          <aside className="flex flex-col overflow-hidden rounded-3xl border border-[#e9b957]/55 bg-gradient-to-b from-[#fdfaeb] to-[#f8eccb] shadow-[0_24px_48px_-18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.9)]">
            <div className="relative overflow-hidden">
              <img
                className="h-[250px] w-full origin-left scale-[1.08] object-cover object-[12%_70%] sm:h-[290px]"
                src="/images/stone-pain-awareness.webp"
                alt="पेट में दर्द से परेशान व्यक्ति"
                loading="lazy"
                decoding="async"
              />
              <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#e9b957]/70 bg-[#6b0e0f]/90 px-3 py-1 text-[11px] font-bold text-[#fdfaeb] shadow-md backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-[#f3d77d]" aria-hidden="true" />
                लक्षण शिक्षा
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center p-6">
              <h3 className="m-0 text-xl font-extrabold leading-tight text-[#6b0e0f]">लक्षण ≠ निदान</h3>
              <span className="mt-2.5 block h-0.5 w-12 rounded-full bg-gradient-to-r from-[#6b0e0f] to-[#e9b957]" aria-hidden="true" />
              <p className="mt-3 text-[13px] leading-[1.75] text-[#5e3e3b]">
                पेट या कमर का दर्द कई कारणों से हो सकता है। सही वजह जांच के बाद ही पता चलती है।
              </p>
            </div>
          </aside>

          {/* Right 2-col cards + action bar */}
          <div className="flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {symptoms.map((symptom, index) => {
                const isLastOdd = index === symptoms.length - 1;
                return (
                  <article
                    key={symptom.title}
                    className={`group relative overflow-hidden rounded-2xl border border-[#e9b957]/45 bg-gradient-to-br from-[#fdfaeb] via-[#fffdf7] to-[#f7ebc7] p-3.5 shadow-[0_14px_28px_-14px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f3d77d] hover:shadow-[0_22px_36px_-16px_rgba(0,0,0,0.6)] md:p-4 ${
                      isLastOdd ? "sm:col-span-2" : ""
                    }`}
                  >
                    <span
                      className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 select-none font-display text-[56px] leading-none font-extrabold tracking-[-0.04em] text-[#6b0e0f]/[0.04] [-webkit-text-stroke:1.4px_rgba(107,14,15,0.18)] transition-all duration-300 group-hover:scale-105 group-hover:text-[#e9b957]/20 group-hover:[-webkit-text-stroke:1.5px_rgba(107,14,15,0.3)] sm:text-[66px]"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="relative z-[1] flex items-center gap-3.5 pr-14 sm:pr-16">
                      {/* Small framed symptom thumbnail */}
                      <span className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-[#6b0e0f]/25 bg-[#fffdf7] p-0.5 shadow-[0_8px_16px_-8px_rgba(56,7,8,0.45)] ring-1 ring-[#e9b957]/55 transition-transform duration-300 group-hover:scale-105 sm:size-15">
                        <img
                          className="size-full rounded-[9px] object-cover"
                          src={symptom.image}
                          alt={symptom.imageAlt}
                          loading="lazy"
                          decoding="async"
                        />
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="m-0 text-[14.5px] leading-[1.45] font-extrabold text-[#6b0e0f] md:text-[15px]">
                          {symptom.title}
                        </h3>
                        <span
                          className="mt-2 block h-0.5 w-7 rounded-full bg-[#e9b957] transition-all duration-300 group-hover:w-12"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className="flex flex-col items-start justify-between gap-3.5 rounded-2xl border border-[#e9b957]/60 bg-gradient-to-r from-[#fdfaeb] via-[#fff8dd] to-[#f7e7ba] px-5 py-4 text-[#381313] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.9)] sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-[#6b0e0f] text-sm font-extrabold text-[#f3d77d] shadow-sm"
                  aria-hidden="true"
                >
                  !
                </span>
                <p className="m-0 text-[13px] leading-[1.6] text-[#5e3e3b]">
                  <strong className="text-[#6b0e0f]">दर्द तेज़ या बार-बार हो?</strong> डॉक्टर से सलाह लें।
                </p>
              </div>
              <a
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#e0ab3b] bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#de8216] px-4 py-2 text-[12.5px] font-extrabold whitespace-nowrap text-[#42170d] shadow-[0_6px_14px_-6px_rgba(107,14,15,0.45),inset_0_1px_0_#fff7c6] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                href="#red-flags"
              >
                आपात संकेत जानें <span aria-hidden="true">→</span>
              </a>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
