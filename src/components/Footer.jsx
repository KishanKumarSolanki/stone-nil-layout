export default function Footer() {
  return (
    <footer className="bg-wine-deep text-[#f4e9d6]">
      <div className="mx-auto flex min-h-[106px] w-[92%] max-w-[1160px] items-center justify-between gap-6 max-[650px]:flex-wrap max-[650px]:items-start max-[650px]:py-[22px]">
        <a className="inline-flex shrink-0 items-center gap-2.5 text-[17px] font-extrabold leading-tight tracking-[-0.02em] text-[#f1d78f]" href="#home">
          <span className="grid size-[38px] shrink-0 place-items-center rounded-full bg-green text-xl text-cream" aria-hidden="true">✳</span>
          <span>
            Stone Nil
            <small className="mt-0.5 block text-[11px] font-semibold tracking-[0.02em] text-[#c7b6a9]">स्वास्थ्य शिक्षा मार्गदर्शिका</small>
          </span>
        </a>
        <p className="m-0 max-w-[520px] text-[12.5px] leading-[1.7] text-[#e0cec2] max-[650px]:order-3 max-[650px]:basis-full">
          यह वेबसाइट केवल स्वास्थ्य जागरूकता, लक्षण-समझ और लेबल/रिपोर्ट साक्षरता के
          शैक्षिक उद्देश्य से बनाई गई है—यह चिकित्सा निदान, उपचार या बिक्री सलाह नहीं है।
        </p>
        <a href="#home" className="whitespace-nowrap text-[13px] font-bold text-[#e7ca83] hover:underline">ऊपर जाएं ↑</a>
      </div>
      <div className="mx-auto flex w-[92%] max-w-[1160px] justify-between gap-5 border-t border-white/15 py-4 pb-[22px] text-[11.5px] text-[#c4b0a5] max-[650px]:flex-col max-[650px]:gap-1.5">
        <span>किडनी, पित्ताशय व आयुर्वेदिक लेबल समझ पर आधारित शैक्षिक सामग्री।</span>
        <span>आपात स्थिति में तुरंत नज़दीकी चिकित्सक या अस्पताल से संपर्क करें।</span>
      </div>
    </footer>
  );
}
