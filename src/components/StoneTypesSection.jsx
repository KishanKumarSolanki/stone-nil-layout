import SectionHeading from "./SectionHeading.jsx";

const stoneTypes = [
  {
    number: "01 / किडनी",
    title: "किडनी स्टोन",
    description:
      "मूत्र के खनिज व लवण जमा होकर किडनी या मूत्र-मार्ग में कठोर कण बना सकते हैं। दर्द का स्थान और तीव्रता बदल सकती है।",
    tag: "मूत्र-तंत्र",
    borderClass: "border-t-[#6b0e0f]",
    badgeClass: "bg-[#6b0e0f] text-[#fdfaeb]",
    tagClass: "bg-[#6b0e0f]/10 text-[#6b0e0f]",
    image: "/images/kidney-stone-anatomy.webp",
    imageAlt: "किडनी, मूत्र-मार्ग और किडनी स्टोन का विस्तृत शैक्षिक चित्र",
  },
  {
    number: "02 / पित्ताशय",
    title: "पित्ताशय की पथरी",
    description:
      "पित्ताशय पित्त रस जमा करता है। पथरी बिना लक्षण भी हो सकती है; कुछ लोगों को भोजन के बाद ऊपरी पेट में दर्द होता है।",
    tag: "पाचन-तंत्र",
    borderClass: "border-t-[#e9b957]",
    badgeClass: "bg-[#e9b957] text-[#381313]",
    tagClass: "bg-[#6b0e0f] text-[#fdfaeb]",
    image: "/images/gallbladder-stone-anatomy.webp",
    imageAlt: "लिवर, पित्ताशय और पित्ताशय की पथरी का विस्तृत शैक्षिक चित्र",
  },
];

export default function StoneTypesSection() {
  return (
    <section className="bg-[#fdfaeb] py-[56px] lg:py-[76px]" id="understand">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <SectionHeading
          className="mx-auto mb-[38px] text-center md:text-center [&_.heading-eyebrow]:justify-center"
          eyebrow="पहले बुनियादी बात समझें"
          title="हर “पथरी” एक जैसी नहीं होती।"
          description="किडनी स्टोन और पित्ताशय की पथरी शरीर के अलग-अलग अंगों में बनती हैं। इसलिए इनके लक्षण, जांच प्रक्रिया और देखभाल के तरीके भी भिन्न हो सकते हैं।"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {stoneTypes.map((stone) => (
            <article
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[#eadcc9] border-t-4 bg-[#fffdf7] p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(107,14,15,0.22)] sm:p-6 ${stone.borderClass}`}
              key={stone.number}
            >
              <div className="relative overflow-hidden rounded-xl border border-[#eadcc9] bg-[#faf2dc]">
                <img
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  src={stone.image}
                  alt={stone.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
                <span
                  className={`absolute top-3 left-3 inline-flex items-center rounded-full px-3 py-1 font-display text-[11px] font-extrabold tracking-[0.06em] shadow-sm ${stone.badgeClass}`}
                >
                  {stone.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col pt-5">
                <h3 className="m-0 text-[22px] font-extrabold text-[#6b0e0f]">{stone.title}</h3>
                <p className="mt-2.5 mb-0 max-w-[520px] flex-1 text-[13.5px] leading-[1.85] text-[#644744]">
                  {stone.description}
                </p>
                <div className="mt-4">
                  <span className={`inline-block rounded-full px-3.5 py-1 text-[11.5px] font-bold ${stone.tagClass}`}>
                    {stone.tag}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-[24px] rounded-r-xl border-l-4 border-[#6b0e0f] bg-[#f7eed6] px-5 py-[15px] text-[13.5px] leading-[1.8] text-[#4e2626]">
          <strong className="text-[#6b0e0f]">ध्यान दें:</strong> केवल दर्द या असुविधा से यह तय नहीं किया जा सकता कि
          पथरी किस अंग में है। डॉक्टर अल्ट्रासाउंड, मूत्र या रक्त जांच और आपकी समग्र
          स्वास्थ्य स्थिति देखकर सही सलाह देते हैं।
        </p>
      </div>
    </section>
  );
}
