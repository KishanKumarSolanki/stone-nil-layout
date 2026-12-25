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
    <section className="bg-[linear-gradient(135deg,#fff9e8,#f8f1dd)] py-[54px] lg:py-[70px]" id="features">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <SectionHeading
          className="mb-7 max-w-[760px] md:text-left"
          eyebrow="उत्पाद लेबल व शब्दावली शिक्षा"
          title="लेबल पढ़ें—दावे को प्रमाण से अलग रखें"
          description="स्रोत चित्रों में दिए गए वेलनेस, हर्बल और गुणवत्ता-संबंधी शब्दों को समझने के लिए तीन सरल जांचें।"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[.78fr_1.22fr]">
          <figure className="m-0 grid min-h-[335px] content-center justify-items-center rounded-[10px] border border-[#dce6d6] bg-[linear-gradient(145deg,#f7f8ec,#fffaf0)] px-6 py-5 max-[650px]:min-h-[235px]">
            <img
              className="w-full max-w-[275px] max-[650px]:w-[70%] max-[650px]:max-w-[240px]"
              src="/images/label-literacy.svg"
              alt="लेबल पढ़ने और जानकारी की जांच करने का शैक्षिक चित्र"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="mt-2.5 max-w-[270px] text-center text-xs leading-[1.65] text-muted">लेबल पर क्या लिखा है और क्या साबित होता है—दोनों अलग प्रश्न हैं।</figcaption>
            <div className="mt-3 flex w-full max-w-[280px] items-center gap-3 rounded-lg border border-[#91643b] bg-[linear-gradient(120deg,#4b1714,#26100e)] px-3 py-2.5">
              <img
                className="h-20 w-16 shrink-0 object-contain [mix-blend-mode:screen]"
                src="/images/stone-nil-bottle.png"
                alt="लेबल-पठन के शैक्षिक उदाहरण में दिखाया गया Stone Nil पैक"
                loading="lazy"
                decoding="async"
              />
              <p className="m-0 text-[11px] leading-[1.6] text-[#f3e5c9]">
                स्रोत चित्रों में दिखा उत्पाद-पैक—केवल लेबल समझने का उदाहरण।
              </p>
            </div>
          </figure>
          <div className="grid content-center gap-3">
            {lessons.map((lesson, index) => (
              <article className="grid grid-cols-[38px_1fr] gap-3.5 rounded-lg border border-[#e3dccd] bg-paper px-[18px] py-4 shadow-[0_6px_18px_#35200c0a] max-[650px]:gap-[11px] max-[650px]:p-3.5" key={lesson.title}>
                <span className="grid size-9 place-items-center rounded-full bg-green-soft text-xs font-extrabold text-green-dark">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="m-0 text-[15.5px] font-bold leading-[1.45] text-wine">{lesson.title}</h3>
                  <p className="mb-[5px] mt-0.5 font-[Arial,sans-serif] text-[11.5px] font-bold text-green-dark">{lesson.source}</p>
                  <p className="m-0 text-[12.5px] leading-[1.7] text-muted">{lesson.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <details className="group mt-5 rounded-lg border border-[#e5d9bf] bg-[#fffdf5]" id="label">
          <summary className="flex cursor-pointer list-none items-center justify-between px-[18px] py-3.5 text-[13px] font-extrabold text-green-dark [&::-webkit-details-marker]:hidden">
            स्रोत चित्रों के सभी शब्द और विस्तृत जांच सूची देखें
            <span className="text-2xl font-normal leading-none text-wine transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <div className="grid gap-6 border-t border-[#ece3d1] px-5 pb-4 pt-1 md:grid-cols-2">
            <div>
              <h3 className="mb-2 mt-3 text-[13.5px] font-bold text-wine">चित्रों में लिखे उत्पाद-शब्द</h3>
              <ul className="grid gap-[7px] pl-[18px] text-xs leading-[1.7] text-muted">
                {sourceTerms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 mt-3 text-[13.5px] font-bold text-wine">उपभोक्ता जांच सूची</h3>
              <ul className="grid gap-[7px] pl-[18px] text-xs leading-[1.7] text-muted">
                {verificationChecks.map((check) => (
                  <li key={check}>{check}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="m-0 px-5 pb-4 text-xs leading-[1.7] text-[#554840]">
            पैक पर लिखे शब्द उत्पाद का परिचय देते हैं, चिकित्सा प्रमाण नहीं। किसी उत्पाद के
            उपयोग से पहले डॉक्टर से सलाह लें।
          </p>
        </details>
      </div>
    </section>
  );
}
