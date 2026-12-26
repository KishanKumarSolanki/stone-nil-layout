import SectionHeading from "./SectionHeading.jsx";

const symptoms = [
  {
    title: "पेशाब करते समय जलन होना",
    icon: (
      <>
        <path d="M12 3s6.5 7 6.5 11a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3Z" />
        <path d="M12 10v5M12 17h.01" />
      </>
    ),
  },
  {
    title: "पेशाब का रुक-रुककर आना",
    icon: (
      <>
        <path d="M7 5v6M12 3v5M12 13v4M17 6v6M17 16v3M7 15v3" />
      </>
    ),
  },
  {
    title: "खाना खाने के बाद तेज़ दर्द होना",
    icon: (
      <>
        <path d="M4 12h4l2-5 4 10 2-5h4" />
      </>
    ),
  },
  {
    title: "पेट और कमर में भारीपन व दर्द महसूस होना",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l2.5 2.5" />
      </>
    ),
  },
  {
    title: "पेट के निचले हिस्से में दर्द होना",
    icon: (
      <>
        <path d="M12 4v16M5 12h14" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
  },
];

export default function SymptomsSection() {
  return (
    <section className="bg-[linear-gradient(180deg,#fffdf5,#f4f7ec)] py-[54px] lg:py-[70px]" id="symptoms">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <SectionHeading
          className="mx-auto mb-8 max-w-[780px] text-center md:text-center [&_.heading-eyebrow]:justify-center"
          eyebrow="लक्षण शिक्षा · स्वास्थ्य जागरूकता"
          title="पथरी से होने वाली समस्याओं के लक्षण"
          description="लक्षणों के कई कारण हो सकते हैं; केवल इनसे पथरी का निदान नहीं किया जा सकता।"
        />
        <div className="grid items-start gap-[18px] md:grid-cols-[.92fr_1.08fr]">
          <aside className="overflow-hidden rounded-[10px] border border-[#d9e4d1] bg-[#fffefa] shadow-soft">
            <img
              className="h-[250px] w-full object-cover object-[center_72%] sm:h-[300px]"
              src="/images/stone-pain-awareness.png"
              alt="पेट में दर्द से परेशान व्यक्ति"
              loading="lazy"
              decoding="async"
            />
            <div className="p-4">
              <p className="mb-1 text-[11.5px] font-bold text-green">लक्षण शिक्षा</p>
              <h3 className="m-0 text-lg font-bold leading-tight text-wine">लक्षण ≠ निदान</h3>
              <p className="mt-2 text-[12.5px] leading-[1.7] text-muted">
                पेट या कमर का दर्द कई कारणों से हो सकता है। सही वजह जांच के बाद ही पता चलती है।
              </p>
            </div>
          </aside>
          <div>
            <div className="grid content-center gap-2.5">
              {symptoms.map((symptom) => (
                <article className="flex items-center gap-[13px] rounded-lg border border-[#e6ece0] bg-[#fffefa] px-[15px] py-3 shadow-[0_4px_14px_#2f4d180a]" key={symptom.title}>
                  <span className="mt-0.5 grid size-[38px] shrink-0 place-items-center rounded-full border border-[#e4caa4] bg-[linear-gradient(145deg,#fff7ea,#f6e0c1)] text-[#9c3d29]" aria-hidden="true">
                    <svg className="size-5" viewBox="0 0 24 24">{symptom.icon}</svg>
                  </span>
                  <h3 className="m-0 text-[14.5px] font-bold leading-[1.45] text-wine">{symptom.title}</h3>
                </article>
              ))}
            </div>
            <aside className="mt-[18px] flex flex-col items-start justify-center gap-3 rounded-[10px] border border-[#e5d4aa] bg-[linear-gradient(145deg,#fff7e0,#f5e7c4)] px-5 py-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
              <p className="m-0 text-[12.5px] leading-[1.7] text-[#544238]">
                <strong className="text-wine">दर्द तेज़ या बार-बार हो?</strong> डॉक्टर से सलाह लें।
              </p>
              <a className="shrink-0 whitespace-nowrap text-[13px] font-extrabold text-wine hover:underline" href="#red-flags">
                आपात संकेत जानें <span aria-hidden="true">→</span>
              </a>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
