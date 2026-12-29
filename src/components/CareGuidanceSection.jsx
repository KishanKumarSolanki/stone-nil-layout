import SectionHeading from "./SectionHeading.jsx";

const carePoints = [
  {
    title: "पानी और तरल की मात्रा व्यक्तिगत रखें",
    description:
      "सामान्य मूत्र-स्वास्थ्य के लिए पर्याप्त पानी पीना उपयोगी माना जाता है, लेकिन हृदय या किडनी से जुड़ी कुछ स्थितियों में डॉक्टर तरल की मात्रा सीमित रखने की सलाह देते हैं।",
    icon: "droplet",
  },
  {
    title: "संतुलित आहार और दिनचर्या अपनाएं",
    description:
      "अत्यधिक नमक, तले-भुने व प्रसंस्कृत भोजन की जगह ताज़ा, संतुलित आहार और नियमित दिनचर्या को प्राथमिकता देना सामान्य स्वास्थ्य की अच्छी आदत है।",
    icon: "salad",
  },
  {
    title: "समय पर जांच और चिकित्सकीय सलाह लें",
    description:
      "दर्द, जलन या पेशाब में बदलाव होने पर कारण समझने के लिए विशेषज्ञ से मूल्यांकन कराएं; केवल अनुमान या इंटरनेट जानकारी पर निर्भर न रहें।",
    icon: "stethoscope",
  },
  {
    title: "हर्बल या आयुर्वेदिक सप्लीमेंट से पहले पूछें",
    description:
      "कोई भी जड़ी-बूटी या आयुर्वेदिक उत्पाद पहले से चल रही दवाओं या स्वास्थ्य स्थितियों पर असर डाल सकता है—उपयोग से पहले डॉक्टर या फार्मासिस्ट से सलाह लें।",
    icon: "pill",
  },
];

const iconPaths = {
  droplet: <path d="M12 2.7s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11z" />,
  salad: (
    <>
      <path d="M7 21h10" />
      <path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9z" />
      <path d="M11.4 7.5c-1.6-.6-2.6-2-2.6-3.5 1.6 0 3 .9 3.6 2.4" />
      <path d="M13 6.5c.8-1.7 2.5-2.7 4.5-2.5-.1 1.9-1.6 3.4-3.6 3.5" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M5 3v6a4 4 0 0 0 8 0V3" />
      <path d="M9 13v2a5 5 0 0 0 10 0v-1" />
      <circle cx="19" cy="12" r="2" />
    </>
  ),
  pill: (
    <>
      <path d="m10.5 3.5 10 10a4.95 4.95 0 0 1-7 7l-10-10a4.95 4.95 0 0 1 7-7z" />
      <path d="m8.5 8.5 7 7" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

export default function CareGuidanceSection() {
  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(135deg,#edf3e4_0%,#faf6e9_55%,#f3eedc_100%)] py-[60px] lg:py-[88px]"
      id="care"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-[#d4af6a]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-green-soft/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[92%] max-w-[1160px]">
        <div className="grid items-start gap-10 lg:grid-cols-[.86fr_1.14fr] lg:gap-[72px]">
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              className="md:text-left"
              eyebrow="दैनिक स्वास्थ्य शिक्षा"
              title="आज से करें अपनी सेहत की बेहतर देखभाल!"
              description="सही देखभाल की शुरुआत शरीर के संकेतों को समझने, संतुलित आदतें अपनाने और समय पर चिकित्सकीय मार्गदर्शन लेने से होती है। नीचे दिए गए बिंदु सामान्य स्वास्थ्य जागरूकता के लिए हैं।"
            />

            <div className="relative mx-auto mt-8 w-full max-w-[300px] lg:mx-0">
              <div className="absolute inset-0 -rotate-3 rounded-3xl bg-white/60 shadow-[0_20px_50px_-24px_#35200c40]" aria-hidden="true" />
              <div className="relative grid place-items-center rounded-3xl border border-white/80 bg-white/80 p-6 shadow-[0_20px_50px_-24px_#35200c40] backdrop-blur-sm">
                <img
                  className="w-full object-contain"
                  src="/images/care-guidance.svg"
                  alt="पानी, संतुलित भोजन और स्वास्थ्य-जांच की सामान्य आदतों का शैक्षिक चित्र"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <ol className="relative grid gap-4">
            {carePoints.map((point, index) => (
              <li
                key={point.title}
                className="group relative grid grid-cols-[auto_1fr] gap-5 overflow-hidden rounded-2xl border border-[#ded8c8] bg-white/75 p-5 shadow-[0_4px_16px_-10px_#35200c33] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b8893e]/50 hover:shadow-[0_18px_34px_-18px_#35200c40] md:p-6"
              >
                <div className="flex flex-col items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-[#2f6b47] to-[#123e2a] text-[#e8cf9a] shadow-[0_8px_18px_-8px_#123e2a] ring-1 ring-white/30 transition-transform duration-300 group-hover:scale-105">
                    <Icon name={point.icon} />
                  </span>
                  <span className="font-mono text-[11px] tracking-widest text-muted/60" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="min-w-0 pt-0.5">
                  <h3 className="text-base leading-snug font-bold text-wine md:text-[17px]">
                    {point.title}
                  </h3>
                  <span className="mt-2 block h-px w-10 bg-gradient-to-r from-[#b8893e] to-transparent" aria-hidden="true" />
                  <p className="mt-3 text-[13.5px] leading-[1.8] text-muted">
                    {point.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}