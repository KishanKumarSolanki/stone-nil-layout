import SectionHeading from "./SectionHeading.jsx";

const carePoints = [
  {
    title: "पानी और तरल की मात्रा व्यक्तिगत रखें",
    description:
      "सामान्य मूत्र-स्वास्थ्य के लिए पर्याप्त पानी पीना उपयोगी माना जाता है, लेकिन हृदय या किडनी से जुड़ी कुछ स्थितियों में डॉक्टर तरल की मात्रा सीमित रखने की सलाह देते हैं।",
  },
  {
    title: "संतुलित आहार और दिनचर्या अपनाएं",
    description:
      "अत्यधिक नमक, तले-भुने व प्रसंस्कृत भोजन की जगह ताज़ा, संतुलित आहार और नियमित दिनचर्या को प्राथमिकता देना सामान्य स्वास्थ्य की अच्छी आदत है।",
  },
  {
    title: "समय पर जांच और चिकित्सकीय सलाह लें",
    description:
      "दर्द, जलन या पेशाब में बदलाव होने पर कारण समझने के लिए विशेषज्ञ से मूल्यांकन कराएं; केवल अनुमान या इंटरनेट जानकारी पर निर्भर न रहें।",
  },
  {
    title: "हर्बल या आयुर्वेदिक सप्लीमेंट से पहले पूछें",
    description:
      "कोई भी जड़ी-बूटी या आयुर्वेदिक उत्पाद पहले से चल रही दवाओं या स्वास्थ्य स्थितियों पर असर डाल सकता है—उपयोग से पहले डॉक्टर या फार्मासिस्ट से सलाह लें।",
  },
];

export default function CareGuidanceSection() {
  return (
    <section className="bg-[linear-gradient(135deg,#edf3e4,#faf6e9)] py-[54px] lg:py-[70px]" id="care">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <div className="grid items-start gap-8 lg:grid-cols-[.86fr_1.14fr] lg:gap-[68px]">
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              className="md:text-left"
              eyebrow="दैनिक स्वास्थ्य शिक्षा"
              title="आज से करें अपनी सेहत की बेहतर देखभाल!"
              description="सही देखभाल की शुरुआत शरीर के संकेतों को समझने, संतुलित आदतें अपनाने और समय पर चिकित्सकीय मार्गदर्शन लेने से होती है। नीचे दिए गए बिंदु सामान्य स्वास्थ्य जागरूकता के लिए हैं।"
            />
            <img
              className="mx-auto mt-4 w-full max-w-[280px] object-contain lg:mx-0"
              src="/images/care-guidance.svg"
              alt="पानी, संतुलित भोजन और स्वास्थ्य-जांच की सामान्य आदतों का शैक्षिक चित्र"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            {carePoints.map((point, index) => (
              <article className="mb-[22px] grid grid-cols-[44px_1fr] gap-4 border-b border-[#ded8c8] pb-[22px] last:mb-0 last:border-0 last:pb-0" key={point.title}>
                <span className="grid size-[38px] place-items-center rounded-full bg-green-soft font-serif text-[13px] font-bold text-green-dark">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="mt-0.5 text-base font-bold text-wine">{point.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.8] text-muted">{point.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
