import SectionHeading from "./SectionHeading.jsx";

const carePoints = [
  {
    title: "पानी और तरल की मात्रा व्यक्तिगत रखें",
    description:
      "सामान्य मूत्र-स्वास्थ्य के लिए पर्याप्त पानी पीना उपयोगी माना जाता है, लेकिन हृदय या किडनी से जुड़ी कुछ स्थितियों में डॉक्टर तरल की मात्रा सीमित रखने की सलाह देते हैं।",
    image: "/images/care-point-hydration.webp",
    imageAlt: "गिलास में साफ पानी डालते हुए व्यक्तिगत जलयोजन की आदत दर्शाती तस्वीर",
  },
  {
    title: "संतुलित आहार और दिनचर्या अपनाएं",
    description:
      "अत्यधिक नमक, तले-भुने व प्रसंस्कृत भोजन की जगह ताज़ा, संतुलित आहार और नियमित दिनचर्या को प्राथमिकता देना सामान्य स्वास्थ्य की अच्छी आदत है।",
    image: "/images/care-point-nutrition.webp",
    imageAlt: "हरी सब्ज़ियों, सलाद, साबुत अनाज और हर्बल चाय के साथ संतुलित आहार की तस्वीर",
  },
  {
    title: "समय पर जांच और चिकित्सकीय सलाह लें",
    description:
      "दर्द, जलन या पेशाब में बदलाव होने पर कारण समझने के लिए विशेषज्ञ से मूल्यांकन कराएं; केवल अनुमान या इंटरनेट जानकारी पर निर्भर न रहें।",
    image: "/images/care-point-checkup.webp",
    imageAlt: "क्लिनिक में चिकित्सक के साथ समय पर स्वास्थ्य जांच और परामर्श की तस्वीर",
  },
  {
    title: "हर्बल या आयुर्वेदिक सप्लीमेंट से पहले पूछें",
    description:
      "कोई भी जड़ी-बूटी या आयुर्वेदिक उत्पाद पहले से चल रही दवाओं या स्वास्थ्य स्थितियों पर असर डाल सकता है—उपयोग से पहले डॉक्टर या फार्मासिस्ट से सलाह लें।",
    image: "/images/care-point-supplement.webp",
    imageAlt: "हर्बल सप्लीमेंट लेने से पहले आयुर्वेदिक चिकित्सक या फार्मासिस्ट से सलाह लेने की तस्वीर",
  },
];

export default function CareGuidanceSection() {
  return (
    <section
      className="relative overflow-hidden bg-[#6b0e0f] py-[60px] text-[#fdfaeb] lg:py-[84px]"
      id="care"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-[#e9b957]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-[#380707]/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[92%] max-w-[1160px]">
        <SectionHeading
          dark
          className="mx-auto mb-10 max-w-[780px] text-center md:text-center [&_.heading-eyebrow]:justify-center"
          eyebrow="दैनिक स्वास्थ्य शिक्षा"
          title="आज से करें अपनी सेहत की बेहतर देखभाल!"
          description="सही देखभाल की शुरुआत शरीर के संकेतों को समझने, संतुलित आदतें अपनाने और समय पर चिकित्सकीय मार्गदर्शन लेने से होती है। नीचे दिए गए बिंदु सामान्य स्वास्थ्य जागरूकता के लिए हैं।"
        />

        <ol className="relative grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          {carePoints.map((point, index) => (
            <li
              key={point.title}
              className="group relative grid grid-cols-1 gap-4 overflow-hidden rounded-2xl border border-[#fdfaeb]/18 bg-[#fdfaeb]/[0.08] p-4 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e9b957]/60 hover:bg-[#fdfaeb]/[0.13] sm:grid-cols-[168px_1fr] sm:items-center sm:gap-5 sm:p-5"
            >
              <span
                className="pointer-events-none absolute right-3.5 bottom-2 select-none font-display text-[56px] leading-none font-extrabold tracking-[-0.04em] text-[#fdfaeb]/[0.04] [-webkit-text-stroke:1.4px_rgba(243,215,125,0.26)] transition-all duration-300 group-hover:scale-105 group-hover:text-[#f3d77d]/15 group-hover:[-webkit-text-stroke:1.5px_rgba(243,215,125,0.45)] sm:top-2 sm:bottom-auto sm:text-[68px]"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative z-[1] overflow-hidden rounded-xl border border-[#e9b957]/50 bg-[#fdfaeb] p-1 shadow-[0_10px_22px_-10px_rgba(0,0,0,0.5)]">
                <img
                  className="aspect-[4/3] w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
                  src={point.image}
                  alt={point.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="relative z-[1] min-w-0 pr-12 sm:pr-14">
                <h3 className="text-base leading-snug font-bold text-[#fdfaeb] md:text-[17px]">
                  {point.title}
                </h3>
                <span className="mt-2 block h-px w-10 bg-gradient-to-r from-[#e9b957] to-transparent" aria-hidden="true" />
                <p className="mt-2.5 text-[13.5px] leading-[1.78] text-[#f3e1d6]">
                  {point.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
