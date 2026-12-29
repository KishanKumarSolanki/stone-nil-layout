import SectionHeading from "./SectionHeading.jsx";

const videos = [
  {
    id: "nLYQOZEFwZA",
    label: "संदर्भ वीडियो 01",
    description:
      "देखते समय यह जांचें कि बताई गई जानकारी का स्रोत क्या है और क्या वह चिकित्सकीय मार्गदर्शन से मेल खाती है।",
    alt: "पहले स्वास्थ्य जागरूकता संदर्भ वीडियो का थंबनेल",
  },
  {
    id: "CCcbzF23BZI",
    label: "संदर्भ वीडियो 02",
    description:
      "ऑनलाइन अनुभव या जानकारी को व्यक्तिगत इलाज की सलाह न मानें; हमेशा अपनी स्थिति के अनुसार विशेषज्ञ से पूछें।",
    alt: "दूसरे स्वास्थ्य जागरूकता संदर्भ वीडियो का थंबनेल",
  },
];

export default function MediaLiteracySection() {
  return (
    <section className="bg-[#fdfaeb] py-[56px] lg:py-[76px]" id="videos">
      <div className="mx-auto w-[92%] max-w-[1160px]">
        <div className="mb-7 grid items-end gap-3.5 lg:grid-cols-[1fr_.85fr] lg:gap-[46px]">
          <SectionHeading
            className="md:text-left"
            eyebrow="डिजिटल स्वास्थ्य साक्षरता"
            title="ऑनलाइन स्वास्थ्य वीडियो देखते समय क्या जांचें?"
          />
          <p className="m-0 border-l-[3px] border-[#6b0e0f] pb-1 pl-[18px] text-[13px] leading-[1.85] text-[#644744]">
            इंटरनेट पर उपलब्ध स्वास्थ्य वीडियो विषय को समझने की शुरुआत हो सकते हैं,
            लेकिन हर जानकारी हर व्यक्ति के लिए उपयुक्त नहीं होती। निजी अनुभव को वैज्ञानिक
            प्रमाण या निश्चित परिणाम की गारंटी न मानें।
          </p>
        </div>
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
          {videos.map((video) => (
            <article className="overflow-hidden rounded-2xl border border-[#eadcc9] bg-[#fffdf7] shadow-soft" key={video.id}>
              <a
                className="relative block aspect-video w-full overflow-hidden bg-[#2b0909]"
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${video.label} YouTube पर देखें`}
              >
                <img
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute left-1/2 top-1/2 grid size-[58px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#fdfaeb]/80 bg-[#6b0e0f]/90 pl-[3px] text-xl text-[#fdfaeb]" aria-hidden="true">▶</span>
              </a>
              <div className="px-5 py-[18px]">
                <span className="text-sm font-extrabold text-[#6b0e0f]">{video.label}</span>
                <p className="mt-1.5 text-[13px] leading-[1.75] text-[#644744]">{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
