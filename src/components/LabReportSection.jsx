import SectionHeading from "./SectionHeading.jsx";

const heavyMetalRows = [
  ["Lead (सीसा / Pb)", "2.04", "10 Max."],
  ["Mercury (पारा / Hg)", "BLQ (0.5)", "1.0 Max."],
  ["Arsenic (आर्सेनिक / As)", "BLQ (0.5)", "3.0 Max."],
  ["Cadmium (कैडमियम / Cd)", "BLQ (0.25)", "0.3 Max."],
];

const reportNotes = [
  "BLQ का अर्थ “Below Limit of Quantification” है—अर्थात उस तत्व की मात्रा उपकरण की न्यूनतम मापन सीमा से नीचे पाई गई।",
  "दस्तावेज़ में नमूना “By Party” (20 टैबलेट) जमा किया गया बताया गया है और बैच नंबर “N.S.” (Not Specified) दर्ज है।",
  "रिपोर्ट पर लिखे नोट के अनुसार परिणाम केवल जांचे गए नमूने से संबंधित हैं; यह भारी धातुओं की रासायनिक जांच है, किसी रोग-उपचार या चिकित्सा प्रभावशीलता का प्रमाण नहीं।",
  "किसी भी लैब दस्तावेज़ की प्रामाणिकता की पुष्टि के लिए रिपोर्ट नंबर (820261019AY001) या ULR नंबर सीधे जारीकर्ता लैब से सत्यापित किया जा सकता है।",
];

export default function LabReportSection() {
  return (
    <section className="bg-paper py-[54px] lg:py-[70px]" id="report">
      <div className="mx-auto grid w-[92%] max-w-[1160px] grid-cols-1 items-center gap-[30px] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.8fr)] lg:gap-14">
        <div className="min-w-0">
          <SectionHeading
            className="md:text-left"
            eyebrow="दस्तावेज़ साक्षरता · लैब रिपोर्ट शिक्षा"
            title="लैब टेस्ट रिपोर्ट को सही तरीके से कैसे पढ़ें?"
            description="यह 24/10/2026 की भारी धातु परीक्षण रिपोर्ट का शैक्षिक उदाहरण है।"
          />
          <div className="mt-[22px] overflow-x-auto rounded-lg border border-line bg-[#fffefb] shadow-[0_5px_16px_#35200c0d]" aria-label="रिपोर्ट में दर्ज भारी धातु जांच का सारांश">
            <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
              <thead>
                <tr>
                  <th className="border-b border-[#d5e1cf] bg-green-soft px-3.5 py-[11px] font-extrabold text-green-dark">जांच पैरामीटर</th>
                  <th className="border-b border-[#d5e1cf] bg-green-soft px-3.5 py-[11px] font-extrabold text-green-dark">परिणाम (mg/kg)</th>
                  <th className="border-b border-[#d5e1cf] bg-green-soft px-3.5 py-[11px] font-extrabold text-green-dark">API सीमा</th>
                </tr>
              </thead>
              <tbody>
                {heavyMetalRows.map(([param, result, limit]) => (
                  <tr key={param}>
                    <td className="border-b border-[#eee7d8] px-3.5 py-2.5 text-ink">{param}</td>
                    <td className="border-b border-[#eee7d8] px-3.5 py-2.5 text-ink">{result}</td>
                    <td className="border-b border-[#eee7d8] px-3.5 py-2.5 text-ink">{limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-r-md border-l-[3px] border-gold bg-[#f6f1e4] px-3.5 py-[11px] text-[12.5px] leading-[1.65] text-[#554840]">
            यह नमूने की सीमित जांच है—उत्पाद की मंजूरी या उपचार-प्रभावशीलता का प्रमाण नहीं।
          </p>
          <details className="group mt-[9px] rounded-md border border-[#e8dfcc] bg-[#fffdf8]">
            <summary className="flex cursor-pointer list-none items-center justify-between px-[13px] py-2.5 text-xs font-extrabold text-green-dark [&::-webkit-details-marker]:hidden">
              रिपोर्ट को विस्तार से कैसे पढ़ें
              <span className="text-xl font-normal leading-none text-wine transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <ul className="grid gap-1.5 px-4 pb-3.5 pl-[30px] text-xs leading-[1.7] text-[#554840]">
              {reportNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </details>
          <a
            className="mt-[18px] inline-flex items-center gap-2 text-[13.5px] font-extrabold text-green-dark hover:underline"
            href="/images/provided-lab-report.png"
            target="_blank"
            rel="noopener noreferrer"
          >
            शैक्षिक संदर्भ रिपोर्ट बड़े आकार में देखें <span aria-hidden="true">↗</span>
          </a>
        </div>
        <figure className="m-0 min-w-0 rounded-[10px] border border-[#c9bea6] bg-[#fffefa] p-3 shadow-soft">
          <a
            className="block overflow-hidden rounded-lg"
            href="/images/provided-lab-report.png"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Stone Nil नमूने की टेस्ट रिपोर्ट बड़े आकार में देखें"
          >
            <img
              className="h-auto max-h-[590px] w-full object-contain transition-transform duration-300 hover:scale-[1.018]"
              src="/images/provided-lab-report.png"
              alt="Delhi Analytical Research Laboratory की भारी धातु परीक्षण रिपोर्ट — दस्तावेज़ साक्षरता का शैक्षिक उदाहरण"
              loading="lazy"
              decoding="async"
            />
          </a>
          <figcaption className="px-1.5 pb-0.5 pt-2.5 text-center text-xs leading-[1.6] text-[#5e5046]">
            दस्तावेज़ साक्षरता का शैक्षिक उदाहरण — परिणाम केवल जांचे गए नमूने पर लागू होते हैं।
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
