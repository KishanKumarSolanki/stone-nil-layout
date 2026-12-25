import KidneyIllustration from "./KidneyIllustration.jsx";
import SectionHeading from "./SectionHeading.jsx";

const symptoms = [
  {
    title: "पेशाब करते समय जलन होना",
    note: "जलन के कई कारण हो सकते हैं; जांच से वजह स्पष्ट होती है।",
    icon: (
      <>
        <path d="M12 3s6.5 7 6.5 11a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3Z" />
        <path d="M12 10v5M12 17h.01" />
      </>
    ),
  },
  {
    title: "पेशाब का रुक-रुककर आना",
    note: "बार-बार रुकावट या बदलाव हो तो चिकित्सकीय जांच कराएं।",
    icon: (
      <>
        <path d="M7 5v6M12 3v5M12 13v4M17 6v6M17 16v3M7 15v3" />
      </>
    ),
  },
  {
    title: "खाना खाने के बाद तेज़ दर्द होना",
    note: "ऊपरी पेट का दर्द पाचन या पित्ताशय से जुड़ा हो सकता है।",
    icon: (
      <>
        <path d="M4 12h4l2-5 4 10 2-5h4" />
      </>
    ),
  },
  {
    title: "पेट और कमर में भारीपन व दर्द महसूस होना",
    note: "कमर या बगल का दर्द अकेले पथरी का निदान नहीं करता।",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l2.5 2.5" />
      </>
    ),
  },
  {
    title: "पेट के निचले हिस्से में दर्द होना",
    note: "निचले पेट का दर्द कई स्थितियों से जुड़ा हो सकता है।",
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
          className="mx-auto mb-8 max-w-[780px] text-center [&_.heading-eyebrow]:justify-center"
          eyebrow="लक्षण शिक्षा · स्वास्थ्य जागरूकता"
          title="पथरी से होने वाली समस्याओं के लक्षण"
          description="नीचे दिए गए संकेत सामान्य स्वास्थ्य जागरूकता के लिए हैं। चूंकि कई अन्य रोगों में भी ऐसे ही लक्षण दिख सकते हैं, इसलिए केवल संकेतों से निदान नहीं किया जा सकता।"
        />
        <div className="grid items-stretch gap-[18px] md:grid-cols-[.85fr_1.4fr] lg:grid-cols-[.78fr_1.65fr_.78fr]">
          <aside className="flex flex-col items-center justify-center rounded-[10px] border border-[#d9e4d1] bg-[linear-gradient(145deg,#f5f0de,#fffaf0)] px-[18px] py-[22px] text-center shadow-soft max-[650px]:flex-row max-[650px]:gap-3 max-[650px]:px-3.5 max-[650px]:py-3 max-[650px]:text-left">
            <div className="grid size-[150px] shrink-0 place-items-center rounded-full bg-[radial-gradient(circle,#fffdf5_0%,#e7dec6_75%)] max-[650px]:size-[82px]">
              <KidneyIllustration className="w-[122px] fill-[#dc8c79] stroke-[#9e3e34] drop-shadow-[0_5px_4px_#63251c20] [stroke-width:4px] max-[650px]:w-[68px]" decorative={false} />
            </div>
            <div>
              <h3 className="mt-4 text-base font-bold text-wine max-[650px]:mt-0 max-[650px]:text-sm">संकेतों को समझें</h3>
              <p className="mt-2 text-[12.5px] leading-[1.7] text-muted max-[650px]:mt-1 max-[650px]:text-[11px]">
                किडनी, मूत्र-मार्ग या पित्ताशय की समस्या का सटीक कारण जांच (जैसे मूत्र
                परीक्षण और अल्ट्रासाउंड) से ही स्पष्ट होता है।
              </p>
            </div>
          </aside>
          <div className="grid content-center gap-2.5">
            {symptoms.map((symptom) => (
              <article className="flex items-start gap-[13px] rounded-lg border border-[#e6ece0] bg-[#fffefa] px-[15px] py-[13px] shadow-[0_4px_14px_#2f4d180a]" key={symptom.title}>
                <span className="mt-0.5 grid size-[38px] shrink-0 place-items-center rounded-full border border-[#e4caa4] bg-[linear-gradient(145deg,#fff7ea,#f6e0c1)] text-[#9c3d29]" aria-hidden="true">
                  <svg className="size-5" viewBox="0 0 24 24">{symptom.icon}</svg>
                </span>
                <div>
                  <h3 className="m-0 text-[14.5px] font-bold leading-[1.45] text-wine">{symptom.title}</h3>
                  <p className="mt-[3px] text-[12.5px] leading-[1.65] text-muted">{symptom.note}</p>
                </div>
              </article>
            ))}
          </div>
          <aside className="flex flex-col items-start justify-center gap-3.5 rounded-[10px] border border-[#e5d4aa] bg-[linear-gradient(145deg,#fff7e0,#f5e7c4)] px-5 py-[22px] shadow-soft md:col-span-2 md:flex-row md:items-center md:justify-between lg:col-span-1 lg:flex-col lg:items-start">
            <div>
              <p className="mb-1 text-[11.5px] font-bold text-green">महत्वपूर्ण सीख</p>
              <h3 className="m-0 text-lg font-bold leading-tight text-wine">लक्षण ≠ निदान</h3>
              <p className="mt-2 text-[12.5px] leading-[1.7] text-[#544238]">
                इन लक्षणों के साथ बार-बार पेशाब आना या रंग में बदलाव भी दिख सकता है। दर्द
                नया, तेज़ या बार-बार हो तो डॉक्टर से परामर्श लें।
              </p>
            </div>
            <a className="shrink-0 whitespace-nowrap text-[13px] font-extrabold text-wine hover:underline" href="#red-flags">
              आपात संकेत जानें <span aria-hidden="true">→</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
