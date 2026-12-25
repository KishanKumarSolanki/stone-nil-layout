import KidneyIllustration from "./KidneyIllustration.jsx";

const highlights = [
  {
    label: (
      <>
        पथरी की
        <br />
        बुनियादी समझ
      </>
    ),
    icon: (
      <>
        <path d="M8.8 3.2C5.1 3.1 3 6.1 3 10s2 7 5.1 7c2.4 0 3.5-1.9 2.5-4-.7-1.5-1.5-2.2-1.5-3.3 0-1.1.6-2.2 1.5-2.7" />
        <path d="M15.2 3.2c3.7-.1 5.8 2.9 5.8 6.8s-2 7-5.1 7c-2.4 0-3.5-1.9-2.5-4 .7-1.5 1.5-2.2 1.5-3.3 0-1.1-.6-2.2-1.5-2.7" />
      </>
    ),
  },
  {
    label: (
      <>
        संभावित
        <br />
        लक्षण पहचानें
      </>
    ),
    icon: (
      <>
        <path d="M12 3s6.5 7 6.5 11a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3Z" />
        <path d="M9 15a3 3 0 0 0 3 3" />
      </>
    ),
  },
  {
    label: (
      <>
        लेबल व रिपोर्ट
        <br />
        साक्षरता
      </>
    ),
    icon: (
      <>
        <path d="M4 5h10l5 5v9H4z" />
        <path d="M14 5v5h5M7 14h8M7 17h5" />
      </>
    ),
  },
  {
    label: (
      <>
        डॉक्टर से
        <br />
        कब मिलें
      </>
    ),
    icon: (
      <>
        <path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </>
    ),
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(117deg,#21100d_0%,#501310_58%,#310d0d_100%)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_77%_24%,#d5914359,transparent_35%),radial-gradient(ellipse_at_8%_85%,#55723b55,transparent_38%),radial-gradient(ellipse_at_48%_45%,#7c352066,transparent_45%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-[260px] right-[-70px] size-[490px] rounded-full border border-[#e5c87924]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-[260px] right-[70px] size-[340px] rounded-full border border-[#e5c87924]" aria-hidden="true" />
      <div className="relative mx-auto grid w-[92%] max-w-[1160px] items-center gap-3 py-6 pb-[18px] md:gap-6 md:py-[38px] md:pb-[26px] lg:min-h-[530px] lg:grid-cols-[1.04fr_.96fr] lg:gap-7">
        <div className="mx-auto max-w-[640px] text-center md:mx-0 md:text-left">
          <p className="mx-auto mb-3 inline-flex items-center gap-2 rounded-md bg-[#f4df91] px-3 py-1.5 text-[13px] font-bold text-[#4a2614] md:mx-0 md:mb-4 md:px-[13px] md:text-sm">
            <span className="text-[13px] text-[#2b6f3b]" aria-hidden="true">✳</span> आज से करें अपनी सेहत की बेहतर देखभाल · स्वास्थ्य शिक्षा
          </p>
          <h1 className="mx-auto max-w-[660px] text-[clamp(30px,8vw,38px)] font-extrabold leading-[1.18] tracking-[-0.03em] md:mx-0 md:text-[clamp(38px,4.4vw,58px)] md:leading-[1.22]">
            किडनी और पित्ताशय
            <br />
            <span className="text-[#fff8ea]">की पथरी को</span>
            <em className="block not-italic text-[#e6c57a]">सही जानकारी से समझें।</em>
          </h1>
          <p className="mx-auto mt-3 max-w-[590px] text-[13px] leading-[1.65] text-[#f1e5d8] md:mx-0 md:mt-[15px] md:text-[14.5px] md:leading-[1.85]">
            इस गाइड में किडनी व पित्ताशय की पथरी, संभावित लक्षण, देखभाल और उत्पाद लेबल व
            लैब रिपोर्ट पढ़ने की बातें सरल रूप में जानें।
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 md:mt-6 md:justify-start md:gap-[22px]">
            <a className="inline-flex min-h-[46px] w-full min-w-0 items-center justify-center gap-2.5 rounded-md border border-[#f2d474] bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#dc6413] px-4 py-2.5 text-[13px] font-extrabold text-[#42170d] shadow-[0_8px_25px_#14080670] transition hover:-translate-y-0.5 hover:brightness-105 md:min-h-[52px] md:w-auto md:min-w-[228px] md:px-[22px] md:text-sm">
              लक्षण व जानकारी पढ़ें <span aria-hidden="true">↓</span>
            </a>
            <a className="text-[12.5px] font-bold text-[#f5e7d5] hover:underline md:text-[13.5px]" href="#features">
              लेबल पढ़ना सीखें <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[520px]">
          <div className="relative isolate min-h-[340px] w-full md:min-h-[400px] lg:min-h-[440px]">
            <div className="pointer-events-none absolute inset-[11%_7%] -z-10 rounded-full bg-[radial-gradient(ellipse,#c37a2a36,#561b1521_53%,transparent_73%)]" />
            <KidneyIllustration className="absolute right-[-1%] top-[8%] w-[min(54%,240px)] overflow-visible fill-[#9d302c] stroke-[#ffad61] opacity-[0.82] drop-shadow-[0_0_9px_#ff853c80] [stroke-width:5px] md:w-[min(60%,300px)]" />
            <img
              className="absolute bottom-0 left-1/2 z-[1] h-[340px] w-full -translate-x-1/2 object-contain [mix-blend-mode:screen] drop-shadow-[0_18px_20px_#0804036b] md:bottom-[-9px] md:left-[-2%] md:h-[400px] md:w-[92%] md:translate-x-0 lg:h-[min(100%,440px)] lg:w-[min(88%,425px)]"
              src="/images/stone-nil-bottle.png"
              alt="लेबल-पठन शिक्षा के लिए प्रयुक्त संदर्भ उत्पाद पैक"
            />
            <div className="absolute left-[4%] top-0 z-[2] grid size-[64px] rotate-[-10deg] content-center rounded-full border-2 border-[#d8b755] bg-[#174b35] text-center text-[#f3d77d] shadow-[0_0_0_3px_#1b110e,0_0_0_4px_#d8b755] md:left-[10%] md:top-[4%] md:size-[92px]">
              <span className="text-base md:text-lg" aria-hidden="true">✳</span>
              <small className="mt-0.5 text-[8px] font-bold leading-[1.3] md:text-[10px]">
                शैक्षिक
                <br />
                अध्ययन
              </small>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 md:mt-4 md:grid-cols-4 md:gap-2.5" aria-label="मुख्य शिक्षा बिंदु">
            {highlights.map((item, index) => (
              <div className="flex min-w-0 items-center gap-2 rounded-lg border border-white/10 bg-white/5 p-2 text-left text-[10.5px] font-semibold leading-[1.4] text-[#f4ead7] md:flex-col md:gap-2 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:text-center md:text-[11.5px] md:leading-[1.45]" key={index}>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#e2c46f] bg-[#e8bd5321] text-[#f0d478] shadow-[0_0_16px_#d1a34424] md:size-[46px]" aria-hidden="true">
                  <svg className="size-5 md:size-[23px]" viewBox="0 0 24 24">{item.icon}</svg>
                </span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative mx-auto flex min-h-[46px] w-[92%] max-w-[1160px] items-center justify-start gap-2.5 overflow-x-auto whitespace-nowrap border-t border-white/10 text-[10px] tracking-[0.02em] text-[#e0d1c5] md:min-h-[54px] md:justify-center md:gap-5 md:text-xs">
        <span>स्वास्थ्य जागरूकता</span>
        <i className="size-1 shrink-0 rounded-full bg-[#dfc47e]" />
        <span>दस्तावेज़ व लेबल साक्षरता</span>
        <i className="size-1 shrink-0 rounded-full bg-[#dfc47e]" />
        <span>सुरक्षित व संतुलित जानकारी</span>
      </div>
    </section>
  );
}
