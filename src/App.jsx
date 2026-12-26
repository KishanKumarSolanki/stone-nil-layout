import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import SymptomsSection from "./components/SymptomsSection.jsx";
import StoneTypesSection from "./components/StoneTypesSection.jsx";
import CareGuidanceSection from "./components/CareGuidanceSection.jsx";
import ProductLabelEducationSection from "./components/ProductLabelEducationSection.jsx";
import MediaLiteracySection from "./components/MediaLiteracySection.jsx";
import UrgentHelpSection from "./components/UrgentHelpSection.jsx";
import FAQSection from "./components/FAQSection.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      {/* <Header /> */}
      <main>
        <Hero />
        <section className="bg-[#f4f6ee] px-4 py-6 md:py-8" aria-label="उत्पाद और सामग्री संबंधी चित्र">
          <div className="mx-auto grid w-full max-w-[1160px] gap-4 md:grid-cols-2">
            <img
              className="block w-full rounded-xl object-contain shadow-[0_12px_30px_#35200c14]"
              src="/images/wellness-support-banner.png"
              alt="किडनी और पित्ताशय की सेहत के लिए आयुर्वेदिक वेलनेस सपोर्ट का विज्ञापन"
            />
            <img
              className="block w-full rounded-xl object-contain shadow-[0_12px_30px_#35200c14]"
              src="/images/stone-nil-features-banner.png"
              alt="Stone Nil की पांच विशेषताओं का उत्पाद विज्ञापन"
              loading="lazy"
              decoding="async"
            />
            <img
              className="block w-full rounded-xl object-contain shadow-[0_12px_30px_#35200c14]"
              src="/images/stone-nil-trust-banner.png"
              alt="Stone Nil पर भरोसे के दावों का उत्पाद विज्ञापन"
              loading="lazy"
              decoding="async"
            />
            <img
              className="block w-full rounded-xl object-contain shadow-[0_12px_30px_#35200c14]"
              src="/images/herbal-ingredients-guide.png"
              alt="अश्वगंधा, ब्राह्मी, शंखपुष्पी और ज्योतिष्मती के नाम और चित्र"
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="mx-auto mt-3 max-w-[1160px] text-center text-xs leading-[1.7] text-muted">
            विज्ञापन में दिए गए दावे चिकित्सा प्रमाण नहीं हैं। किसी उत्पाद के उपयोग से पहले डॉक्टर से सलाह लें।
          </p>
        </section>
        <SymptomsSection />
        <StoneTypesSection />
        <CareGuidanceSection />
        <ProductLabelEducationSection />
        <MediaLiteracySection />
        <UrgentHelpSection />
        <FAQSection />
      </main>
      {/* <Footer /> */}
    </>
  );
}
