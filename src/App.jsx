import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import SymptomsSection from "./components/SymptomsSection.jsx";
import StoneTypesSection from "./components/StoneTypesSection.jsx";
import CareGuidanceSection from "./components/CareGuidanceSection.jsx";
import ProductLabelEducationSection from "./components/ProductLabelEducationSection.jsx";
import LabReportSection from "./components/LabReportSection.jsx";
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
        <SymptomsSection />
        <StoneTypesSection />
        <CareGuidanceSection />
        <ProductLabelEducationSection />
        <LabReportSection />
        <MediaLiteracySection />
        <UrgentHelpSection />
        <FAQSection />
      </main>
      {/* <Footer /> */}
    </>
  );
}
