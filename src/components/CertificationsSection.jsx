import SectionHeading from "./SectionHeading.jsx";

const certifications = [
  {
    id: "iso",
    title: "ISO Certified",
    subtitle: "Quality Management Standards",
    hindi: "गुणवत्ता प्रबंधन प्रणाली (ISO 9001:2015) मानक",
    tag: "ISO 9001:2015",
    image: "/images/cert-iso.png",
    alt: "ISO 9001:2015 Certified — Quality Management Standards प्रमाणन बैज",
  },
  {
    id: "gmp",
    title: "GMP Compliant",
    subtitle: "Good Manufacturing Practices",
    hindi: "उत्तम विनिर्माण प्रक्रिया (GMP) गुणवत्ता मानक",
    tag: "GMP Standard",
    image: "/images/cert-gmp.png",
    alt: "GMP Certified — Good Manufacturing Practices प्रमाणन बैज",
  },
  {
    id: "fssai",
    title: "FSSAI Licensed",
    subtitle: "Food Safety License",
    hindi: "खाद्य सुरक्षा एवं मानक प्राधिकरण (FSSAI) लाइसेंस",
    tag: "Food Safety",
    image: "/images/cert-fssai.png",
    alt: "FSSAI Licensed — Food Safety License लोगो",
  },
  {
    id: "ayush",
    title: "AYUSH",
    subtitle: "Applicable AYUSH Regulatory Compliance",
    hindi: "लागू आयुष (AYUSH) नियामक दिशानिर्देश अनुपालन",
    tag: "Regulatory",
    image: "/images/cert-ayush.png",
    alt: "Ministry of AYUSH — Applicable AYUSH Regulatory Compliance लोगो",
  },
];

export default function CertificationsSection() {
  return (
    <section
      className="relative overflow-hidden border-y border-[#e9b957]/45 bg-[linear-gradient(150deg,#f7ebd0_0%,#fcf6e6_52%,#f4e4bf_100%)] py-[58px] text-[#381313] lg:py-[80px]"
      id="certifications"
      aria-label="Certifications and Quality Standards"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-[#e9b957]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-[#6b0e0f]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[92%] max-w-[1160px]">
        <SectionHeading
          className="mx-auto mb-10 max-w-[780px] text-center md:text-center [&_.heading-eyebrow]:justify-center"
          eyebrow="प्रमाणन एवं गुणवत्ता मानक · Certifications & Quality Standards"
          title="गुणवत्ता और नियामक प्रमाणन मानक"
          description="उत्पाद की गुणवत्ता प्रबंधन प्रणाली, विनिर्माण प्रथाओं और लागू नियामक मानकों से जुड़े प्रमुख प्रमाणन विवरण।"
        />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {certifications.map((cert, index) => (
            <li
              key={cert.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#6b0e0f]/15 bg-[#fffdf7] p-5 shadow-[0_12px_28px_-14px_rgba(56,7,8,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8893e]/60 hover:shadow-[0_22px_40px_-18px_rgba(107,14,15,0.22)]"
            >
              <span
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#e9b957] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-[#6b0e0f]/15 bg-[#6b0e0f]/[0.06] px-2.5 py-0.5 text-[10.5px] font-bold tracking-wide text-[#6b0e0f]">
                  {cert.tag}
                </span>
                <span
                  className="font-display text-sm font-extrabold tracking-tight text-[#6b0e0f]/35 transition-colors group-hover:text-[#6b0e0f]/65"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="grid h-[156px] w-full place-items-center overflow-hidden rounded-xl border border-[#eadcc9] bg-white p-4 shadow-[inset_0_1px_4px_rgba(56,7,8,0.04)]">
                <img
                  src={cert.image}
                  alt={cert.alt}
                  className="max-h-[116px] w-auto max-w-[88%] object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col">
                <h3 className="m-0 font-display text-[18px] leading-snug font-extrabold tracking-tight text-[#6b0e0f]">
                  {cert.title}
                </h3>
                <p className="mt-0.5 text-[12.5px] font-semibold text-[#644744]">
                  {cert.subtitle}
                </p>
                <span
                  className="mt-3 block h-px w-10 bg-gradient-to-r from-[#e9b957] to-transparent transition-all duration-300 group-hover:w-16"
                  aria-hidden="true"
                />
                <p className="mt-2.5 mb-0 text-[12.5px] leading-[1.7] text-[#644744]">
                  {cert.hindi}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-7 max-w-[820px] rounded-xl border border-[#6b0e0f]/15 bg-[#fffdf7]/85 px-5 py-3 text-center text-xs leading-[1.75] text-[#644744]">
          नोट: ये प्रमाणन उत्पाद पैकेजिंग व नियामक मानकों की सामान्य जानकारी दर्शाते हैं; उपयोग से पहले पैक पर लाइसेंस विवरण, बैच नंबर और चिकित्सकीय सलाह अवश्य जांचें।
        </p>
      </div>
    </section>
  );
}
