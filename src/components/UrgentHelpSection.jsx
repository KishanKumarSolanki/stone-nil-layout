export default function UrgentHelpSection() {
  return (
    <section className="relative overflow-hidden bg-[#6b0e0f] py-[56px] text-[#fdfaeb]" id="red-flags">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#8c191b_0%,transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid w-[92%] max-w-[1160px] grid-cols-1 items-center gap-3 text-center md:grid-cols-[48px_1fr] md:gap-[22px] md:text-left lg:grid-cols-[48px_1fr_1.15fr_auto]">
        <div className="grid size-11 place-items-center justify-self-center rounded-full border border-[#f3d77d] bg-[#fdfaeb]/10 font-serif text-[22px] font-bold text-[#f3d77d] md:justify-self-auto" aria-hidden="true">!</div>
        <div className="text-center md:text-left">
          <p className="mb-1 text-[11.5px] font-bold text-[#f3d77d]">ज़रूरी स्वास्थ्य सूचना</p>
          <h2 className="m-0 text-[21px] font-extrabold leading-[1.45] text-[#fdfaeb]">इन संकेतों पर तुरंत चिकित्सकीय मदद लें।</h2>
        </div>
        <p className="col-span-full m-0 border-t border-white/25 pt-3.5 text-[13.5px] leading-[1.85] text-[#f4e4db] md:text-left lg:col-span-1 lg:border-l lg:border-t-0 lg:py-0 lg:pl-6">
          तेज़ दर्द के साथ बुखार या ठंड लगना, लगातार उल्टी होना, पेशाब रुक जाना या न हो
          पाना, अथवा पेशाब में खून दिखना—ऐसी स्थिति में देरी न करें और तुरंत डॉक्टर या
          नज़दीकी आपातकालीन चिकित्सा सेवा से संपर्क करें।
        </p>
        <a className="col-span-full inline-flex min-h-11 min-w-[152px] items-center justify-center gap-2.5 justify-self-center rounded-xl border border-[#f2d474] bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#dc6413] px-5 py-[9px] text-[13px] font-extrabold text-[#42170d] shadow-[0_8px_25px_#14080670] transition hover:brightness-105 md:justify-self-start lg:col-span-1" href="#faq">
          आम सवाल पढ़ें <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
