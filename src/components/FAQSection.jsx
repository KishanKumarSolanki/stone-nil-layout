import SectionHeading from "./SectionHeading.jsx";

const questions = [
  [
    "क्या केवल लक्षणों से पता चल सकता है कि पथरी है?",
    "नहीं। पेशाब में जलन या पेट व कमर में दर्द के कई कारण हो सकते हैं। सटीक कारण जानने के लिए डॉक्टर जांच (जैसे अल्ट्रासाउंड या मूत्र/रक्त परीक्षण) की सलाह देते हैं।",
  ],
  [
    "किडनी स्टोन और पित्ताशय की पथरी में क्या अंतर है?",
    "किडनी स्टोन मूत्र-तंत्र (किडनी या मूत्र-मार्ग) में बनती है, जबकि पित्ताशय की पथरी पाचन-तंत्र के अंग पित्ताशय में बनती है। दोनों के लक्षण, जांच और उपचार अलग हो सकते हैं।",
  ],
  [
    "आयुर्वेदिक वेलनेस सपोर्ट का क्या अर्थ है? क्या यह पथरी का इलाज है?",
    "वेलनेस सपोर्ट का अर्थ सामान्य देखभाल और जागरूक जीवनशैली से जुड़े सहयोग की समझ है। यह किसी बीमारी का निदान, पथरी निकालने या निश्चित उपचार करने का दावा नहीं है। हमेशा डॉक्टर की सलाह को प्राथमिकता दें।",
  ],
  [
    "“Lab Tested” और भारी धातु (Heavy Metals) रिपोर्ट को कैसे समझें?",
    "एक भारी धातु रिपोर्ट यह दर्शाती है कि जांचे गए नमूने में सीसा, पारा, आर्सेनिक और कैडमियम जैसे तत्व निर्धारित सीमा के भीतर थे या नहीं। यह किसी उत्पाद के चिकित्सकीय असर का प्रमाण नहीं होती—हमेशा बैच नंबर, तारीख और जारीकर्ता लैब की जांच करें।",
  ],
  [
    "लेबल पर “प्राकृतिक” या “पारंपरिक” लिखा होने का क्या मतलब है?",
    "इसका संबंध आमतौर पर उत्पाद में प्रयुक्त वनस्पति या आयुर्वेदिक सामग्री से होता है। हालांकि “प्राकृतिक” होने से यह अर्थ नहीं निकलता कि उत्पाद हर व्यक्ति के लिए समान रूप से सुरक्षित या उपयुक्त होगा।",
  ],
  [
    "क्या हर्बल सप्लीमेंट सभी लोग बिना पूछे ले सकते हैं?",
    "नहीं। एलर्जी, गर्भावस्था, स्तनपान, पुरानी बीमारी या पहले से चल रही दवाओं की स्थिति में किसी भी हर्बल या आयुर्वेदिक सप्लीमेंट को शुरू करने से पहले डॉक्टर या फार्मासिस्ट से सलाह अवश्य लें।",
  ],
];

export default function FAQSection({ onOpenModal }) {
  return (
    <section
      className="relative overflow-hidden bg-[#fdfaeb] py-[60px] lg:py-[88px]"
      id="faq"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-[#e9b957]/18 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-[92%] max-w-[1160px] items-start gap-10 lg:grid-cols-[.68fr_1.32fr] lg:gap-[72px]">
        <div className="lg:sticky lg:top-24">
          <SectionHeading
            className="max-w-none md:text-left"
            eyebrow="स्पष्ट शैक्षिक उत्तर"
            title="सामान्य सवाल"
            description="आम जागरूकता के लिए सरल उत्तर—व्यक्तिगत स्वास्थ्य निर्णय के लिए योग्य चिकित्सक से परामर्श लें।"
          />
        </div>

        <div className="grid gap-3">
          {questions.map(([question, answer], index) => (
            <details
              key={question}
              className="group overflow-hidden rounded-2xl border border-[#6b0e0f]/15 bg-[#fffdf7] shadow-[0_6px_18px_-10px_#38070822] transition-all duration-300 open:border-[#6b0e0f]/45 open:shadow-[0_18px_34px_-18px_#6b0e0f33]"
            >
              <summary className="relative flex cursor-pointer list-none items-center gap-4 p-5 pr-16 transition-colors duration-300 hover:bg-[#fff9e8]/70 md:p-6 md:pr-20 [&::-webkit-details-marker]:hidden">
                <span
                  className="font-display text-[18px] font-extrabold tracking-tight text-[#6b0e0f]/45 transition-colors duration-300 group-open:text-[#6b0e0f] sm:text-[22px]"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-[15px] leading-[1.5] font-bold text-[#381313] md:text-base">
                  {question}
                </span>

                <span
                  className="absolute top-1/2 right-5 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-[#6b0e0f] to-[#480708] text-[#fdfaeb] shadow-[0_6px_14px_-6px_rgba(107,14,15,0.45)] transition-transform duration-300 group-open:rotate-45 md:right-6"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="size-4"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>

              <div className="relative px-5 pb-5 md:px-6 md:pb-6">
                <span
                  className="mb-4 block h-px w-10 bg-gradient-to-r from-[#6b0e0f] to-transparent"
                  aria-hidden="true"
                />
                <p className="max-w-[680px] text-[13.5px] leading-[1.85] text-[#644744]">
                  {answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-10 flex w-[92%] max-w-[1160px] justify-center">
        <button
          type="button"
          onClick={() => onOpenModal?.("सामान्य शैक्षिक सवाल / संपर्क जानकारी")}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#6b0e0f]/25 bg-[#6b0e0f] px-6 py-3.5 text-[13.5px] font-extrabold text-[#fdfaeb] shadow-[0_10px_24px_-10px_rgba(107,14,15,0.55)] transition hover:-translate-y-0.5 hover:bg-[#53090a]"
        >
          अपना सवाल पूछें / विवरण भरें <span aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  );
}
