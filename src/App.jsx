import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import WellnessSupportSection from "./components/WellnessSupportSection.jsx";
import SymptomsSection from "./components/SymptomsSection.jsx";
import StoneTypesSection from "./components/StoneTypesSection.jsx";
import CareGuidanceSection from "./components/CareGuidanceSection.jsx";
import ProductLabelEducationSection from "./components/ProductLabelEducationSection.jsx";
import MediaLiteracySection from "./components/MediaLiteracySection.jsx";
import UrgentHelpSection from "./components/UrgentHelpSection.jsx";
import FAQSection from "./components/FAQSection.jsx";
import Footer from "./components/Footer.jsx";
import StoneNilFeaturesText from "./components/StoneNilFeaturesText.jsx";
import StoneNilTrustText from "./components/StoneNilTrustText.jsx";
import HerbalIngredientsText from "./components/HerbalIngredientsText.jsx";

export default function App() {
  return (
    <>
      {/* <Header /> */}
      <main>
        <Hero />
        <WellnessSupportSection />
        <section className="bg-[#f4f6ee] px-4 py-6 md:py-8" aria-label="उत्पाद और सामग्री संबंधी जानकारी">
          <div className="mx-auto grid w-full max-w-[1160px] items-stretch gap-4 md:grid-cols-2 md:gap-5">
            <StoneNilFeaturesText />
            <StoneNilTrustText />
            <HerbalIngredientsText />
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
