import SectionHeading from "./SectionHeading.jsx";

const stoneTypes = [
  {
    number: "01 / किडनी",
    title: "किडनी स्टोन",
    description:
      "मूत्र के खनिज व लवण जमा होकर किडनी या मूत्र-मार्ग में कठोर कण बना सकते हैं। दर्द का स्थान और तीव्रता बदल सकती है।",
    tag: "मूत्र-तंत्र",
    className: "border-t-green",
    image: "/images/kidney-education.svg",
    imageAlt: "किडनी और मूत्र-मार्ग का सरल शैक्षिक चित्र",
    imageClassName: "h-[118px] w-[126px] max-[650px]:h-[88px] max-[650px]:w-[92px]",
  },
  {
    number: "02 / पित्ताशय",
    title: "पित्ताशय की पथरी",
    description:
      "पित्ताशय पित्त रस जमा करता है। पथरी बिना लक्षण भी हो सकती है; कुछ लोगों को भोजन के बाद ऊपरी पेट में दर्द होता है।",
    tag: "पाचन-तंत्र",
    className: "border-t-gold",
    image: "/images/gallbladder-stones.png",
    imageAlt: "पित्ताशय में पथरी का शैक्षिक चित्र",
    imageClassName: "h-[118px] w-[176px] max-[650px]:h-[88px] max-[650px]:w-[136px]",
  },
];

export default function StoneTypesSection() {
  return (
    <section className="bg-paper py-[54px] lg:py-[70px]" id="understand">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <SectionHeading
          className="mx-auto mb-[38px] text-center md:text-center [&_.heading-eyebrow]:justify-center"
          eyebrow="पहले बुनियादी बात समझें"
          title="हर “पथरी” एक जैसी नहीं होती।"
          description="किडनी स्टोन और पित्ताशय की पथरी शरीर के अलग-अलग अंगों में बनती हैं। इसलिए इनके लक्षण, जांच प्रक्रिया और देखभाल के तरीके भी भिन्न हो सकते हैं।"
        />
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
          {stoneTypes.map((stone) => (
            <article className={`min-h-[260px] overflow-hidden rounded-[10px] border border-line border-t-4 bg-[linear-gradient(145deg,#fffefa,#faf5e9)] p-7 shadow-soft ${stone.className}`} key={stone.number}>
              <div className="flex h-28 items-start justify-between">
                <span className="pt-1 text-[11.5px] font-extrabold tracking-[0.08em] text-green">{stone.number}</span>
                <img
                  className={`${stone.imageClassName} object-contain`}
                  src={stone.image}
                  alt={stone.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="mb-2 mt-1 text-[21px] font-extrabold text-wine">{stone.title}</h3>
              <p className="m-0 max-w-[500px] text-[13.5px] leading-[1.85] text-muted">{stone.description}</p>
              <span className={`mt-[18px] inline-block rounded-full px-3 py-1 text-[11.5px] font-bold ${stone.className === "border-t-green" ? "bg-green-soft text-green-dark" : "bg-[#362b1b] text-[#e8c97a]"}`}>{stone.tag}</span>
            </article>
          ))}
        </div>
        <p className="mt-[22px] rounded-r-md border-l-4 border-gold bg-[#f8f2e2] px-5 py-[15px] text-[13.5px] leading-[1.8] text-[#54463d]">
          <strong className="text-wine">ध्यान दें:</strong> केवल दर्द या असुविधा से यह तय नहीं किया जा सकता कि
          पथरी किस अंग में है। डॉक्टर अल्ट्रासाउंड, मूत्र या रक्त जांच और आपकी समग्र
          स्वास्थ्य स्थिति देखकर सही सलाह देते हैं।
        </p>
      </div>
    </section>
  );
}
