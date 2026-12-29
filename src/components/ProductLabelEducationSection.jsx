import SectionHeading from "./SectionHeading.jsx";

const lessons = [
  {
    title: "वेलनेस का अर्थ उपचार नहीं",
    source: "Kidney Wellness · Digestive Wellness",
    note: "ये सामान्य स्वास्थ्य शब्द हैं—पथरी के इलाज या ठीक होने का प्रमाण नहीं।",
  },
  {
    title: "पूरी सामग्री सूची पढ़ें",
    source: "Ayurvedic Formula · Herbal Ingredients",
    note: "“प्राकृतिक” का अर्थ हर व्यक्ति के लिए सुरक्षित नहीं; एलर्जी व दवाओं के साथ असर जांचें।",
  },
  {
    title: "रिपोर्ट का दायरा जांचें",
    source: "Lab Tested · GMP · Quality Focus",
    note: "बैच, तारीख और जांचे गए मानक मिलाएं; लैब टेस्ट उपचार-प्रभावशीलता नहीं दिखाता।",
  },
];

const sourceTerms = [
  "Swasth Bharat Herbal · Stone Nil Tablet · 30 Tablets",
  "Kidney Wellness · Digestive Wellness · Kidney Wellness Support · Gallbladder Wellness Support",
  "Ayurvedic Herbal Formulation · An Ayurvedic Proprietary Medicine",
  "Traditional Ayurvedic Stone Support · Premium Herbal Formula · 100% Herbal",
  "GMP Certified · Quality Tested · Lab Tested Product",
  "किडनी एवं पित्ताशय की सेहत के लिए आयुर्वेदिक वेलनेस सपोर्ट",
  "किडनी वेलनेस सपोर्ट · पित्ताशय वेलनेस सपोर्ट · पाचन की सामान्य देखभाल",
  "पारंपरिक आयुर्वेदिक जड़ी-बूटियां · प्राकृतिक हर्बल सामग्री",
  "दैनिक उपयोग के लिए उपयुक्त · आसान सेवन प्रक्रिया",
  "लैब टेस्टेड उत्पाद · पारदर्शी उत्पाद जानकारी · ग्राहक सहायता उपलब्ध",
  "पारंपरिक आयुर्वेदिक फॉर्मूलेशन · चयनित प्राकृतिक हर्बल सामग्री",
  "गुणवत्ता पर विशेष ध्यान · सामग्री सूची · बैच व लैब रिपोर्ट की जांच",
];

const verificationChecks = [
  "पूरी सामग्री सूची और प्रत्येक घटक की मात्रा देखें; एलर्जी या चल रही दवाओं के बारे में डॉक्टर से पूछें।",
  "लैब रिपोर्ट पर तारीख, जांचे गए पैरामीटर और बैच नंबर का पैक से मिलान करें।",
  "निर्माता का पूरा पता, लाइसेंस, मात्रा, उपयोग निर्देश, चेतावनी और निर्माण/समाप्ति तिथि जांचें।",
  "ग्राहक सहायता से मिली जानकारी को आधिकारिक पैक या जारीकर्ता दस्तावेज़ से सत्यापित करें।",
];

export default function ProductLabelEducationSection() {
  return (
    <section className="bg-[#fdfaeb] py-[56px] lg:py-[76px]" id="features">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <SectionHeading
          className="mb-7 max-w-[760px] md:text-left"
          eyebrow="उत्पाद लेबल व शब्दावली शिक्षा"
          title="लेबल पढ़ें—दावे को प्रमाण से अलग रखें"
          description="स्रोत चित्रों में दिए गए वेलनेस, हर्बल और गुणवत्ता-संबंधी शब्दों को समझने के लिए तीन सरल जांचें।"
        />

        <div className="grid content-center gap-3">
          {lessons.map((lesson, index) => (
            <article
              className="group relative grid grid-cols-[44px_1fr] gap-4 overflow-hidden rounded-xl border border-[#eadcc9] bg-[#fffdf7] px-[18px] py-4 shadow-[0_6px_18px_#3807080d] max-[650px]:gap-[11px] max-[650px]:p-3.5"
              key={lesson.title}
            >
              <span
                className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 select-none font-display text-[56px] leading-none font-extrabold tracking-[-0.04em] text-[#6b0e0f]/[0.04] [-webkit-text-stroke:1.4px_rgba(107,14,15,0.18)] transition-all duration-300 group-hover:text-[#e9b957]/20 group-hover:[-webkit-text-stroke:1.5px_rgba(107,14,15,0.3)] sm:text-[70px]"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="relative z-[1] grid size-11 place-items-center rounded-full bg-[#6b0e0f] font-display text-[15px] font-extrabold text-[#fdfaeb]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="relative z-[1] pr-14 sm:pr-20">
                <h3 className="m-0 text-[15.5px] font-bold leading-[1.45] text-[#6b0e0f]">{lesson.title}</h3>
                <p className="mb-[5px] mt-0.5 font-display text-[11.5px] font-bold tracking-wide text-[#943521]">{lesson.source}</p>
                <p className="m-0 text-[12.5px] leading-[1.7] text-[#644744]">{lesson.note}</p>
              </div>
            </article>
          ))}
        </div>

        <details className="group mt-5 rounded-xl border border-[#e3d2b6] bg-[#fffdf7] shadow-sm" id="label">
          <summary className="flex cursor-pointer list-none items-center justify-between px-[18px] py-3.5 text-[13px] font-extrabold text-[#6b0e0f] [&::-webkit-details-marker]:hidden">
            स्रोत चित्रों के सभी शब्द और विस्तृत जांच सूची देखें
            <span className="text-2xl font-normal leading-none text-[#6b0e0f] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <div className="grid gap-6 border-t border-[#eadcc9] px-5 pb-4 pt-1 md:grid-cols-2">
            <div>
              <h3 className="mb-2 mt-3 text-[13.5px] font-bold text-[#6b0e0f]">चित्रों में लिखे उत्पाद-शब्द</h3>
              <ul className="grid gap-[7px] pl-[18px] text-xs leading-[1.7] text-[#644744]">
                {sourceTerms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 mt-3 text-[13.5px] font-bold text-[#6b0e0f]">उपभोक्ता जांच सूची</h3>
              <ul className="grid gap-[7px] pl-[18px] text-xs leading-[1.7] text-[#644744]">
                {verificationChecks.map((check) => (
                  <li key={check}>{check}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="m-0 px-5 pb-4 text-xs leading-[1.7] text-[#644744]">
            पैक पर लिखे शब्द उत्पाद का परिचय देते हैं, चिकित्सा प्रमाण नहीं। किसी उत्पाद के
            उपयोग से पहले डॉक्टर से सलाह लें।
          </p>
        </details>
      </div>
    </section>
  );
}
