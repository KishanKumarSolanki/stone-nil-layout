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
    <section className="relative overflow-hidden bg-[#6b0e0f] py-[56px] text-[#fdfaeb] lg:py-[76px]" id="report">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,#8c191b_0%,transparent_50%),radial-gradient(ellipse_at_bottom_right,#430607_0%,transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid w-[92%] max-w-[1160px] grid-cols-1 items-center gap-[30px] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.8fr)] lg:gap-14">
        <div className="min-w-0">
          <SectionHeading
            dark
            className="md:text-left"
            eyebrow="दस्तावेज़ साक्षरता · लैब रिपोर्ट शिक्षा"
            title="लैब टेस्ट रिपोर्ट को सही तरीके से कैसे पढ़ें?"
            description="यह 24/10/2026 की भारी धातु परीक्षण रिपोर्ट का शैक्षिक उदाहरण है।"
          />
          <div className="mt-[22px] overflow-x-auto rounded-xl border border-[#e9b957]/40 bg-[#fdfaeb] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.45)]" aria-label="रिपोर्ट में दर्ज भारी धातु जांच का सारांश">
            <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
              <thead>
                <tr>
                  <th className="border-b border-[#eadcc9] bg-[#f4e6c2] px-3.5 py-[11px] font-extrabold text-[#6b0e0f]">जांच पैरामीटर</th>
                  <th className="border-b border-[#eadcc9] bg-[#f4e6c2] px-3.5 py-[11px] font-extrabold text-[#6b0e0f]">परिणाम (mg/kg)</th>
                  <th className="border-b border-[#eadcc9] bg-[#f4e6c2] px-3.5 py-[11px] font-extrabold text-[#6b0e0f]">API सीमा</th>
                </tr>
              </thead>
              <tbody>
                {heavyMetalRows.map(([param, result, limit]) => (
                  <tr key={param}>
                    <td className="border-b border-[#eadcc9]/70 px-3.5 py-2.5 text-[#381313]">{param}</td>
                    <td className="border-b border-[#eadcc9]/70 px-3.5 py-2.5 font-semibold text-[#6b0e0f]">{result}</td>
                    <td className="border-b border-[#eadcc9]/70 px-3.5 py-2.5 text-[#644744]">{limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-r-lg border-l-[3px] border-[#e9b957] bg-[#fdfaeb]/[0.09] px-3.5 py-[11px] text-[12.5px] leading-[1.65] text-[#f4e4db]">
            यह नमूने की सीमित जांच है—उत्पाद की मंजूरी या उपचार-प्रभावशीलता का प्रमाण नहीं।
          </p>
          <details className="group mt-[9px] rounded-xl border border-[#fdfaeb]/20 bg-[#fdfaeb]/[0.07]">
            <summary className="flex cursor-pointer list-none items-center justify-between px-[14px] py-2.5 text-xs font-extrabold text-[#f3d77d] [&::-webkit-details-marker]:hidden">
              रिपोर्ट को विस्तार से कैसे पढ़ें
              <span className="text-xl font-normal leading-none text-[#fdfaeb] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <ul className="grid gap-1.5 px-4 pb-3.5 pl-[30px] text-xs leading-[1.7] text-[#f3e1d6]">
              {reportNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </details>
          <a
            className="mt-[18px] inline-flex items-center gap-2 text-[13.5px] font-extrabold text-[#f3d77d] hover:underline"
            href="/images/provided-lab-report.webp"
            target="_blank"
            rel="noopener noreferrer"
          >
            शैक्षिक संदर्भ रिपोर्ट बड़े आकार में देखें <span aria-hidden="true">↗</span>
          </a>
        </div>
        <figure className="m-0 min-w-0 rounded-2xl border border-[#e9b957]/45 bg-[#fdfaeb] p-3 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.5)]">
          <a
            className="block overflow-hidden rounded-lg"
            href="/images/provided-lab-report.webp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Stone Nil नमूने की टेस्ट रिपोर्ट बड़े आकार में देखें"
          >
            <img
              className="h-auto max-h-[590px] w-full object-contain transition-transform duration-300 hover:scale-[1.018]"
              src="/images/provided-lab-report.webp"
              alt="Delhi Analytical Research Laboratory की भारी धातु परीक्षण रिपोर्ट — दस्तावेज़ साक्षरता का शैक्षिक उदाहरण"
              loading="lazy"
              decoding="async"
            />
          </a>
          <figcaption className="px-1.5 pb-0.5 pt-2.5 text-center text-xs leading-[1.6] text-[#644744]">
            दस्तावेज़ साक्षरता का शैक्षिक उदाहरण — परिणाम केवल जांचे गए नमूने पर लागू होते हैं।
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
