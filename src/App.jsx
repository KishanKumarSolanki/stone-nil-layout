import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import WellnessSupportSection from "./components/WellnessSupportSection.jsx";
import StoneNilFeaturesText from "./components/StoneNilFeaturesText.jsx";
import StoneNilTrustText from "./components/StoneNilTrustText.jsx";
import SymptomsSection from "./components/SymptomsSection.jsx";
import StoneTypesSection from "./components/StoneTypesSection.jsx";
import CareGuidanceSection from "./components/CareGuidanceSection.jsx";
import ProductLabelEducationSection from "./components/ProductLabelEducationSection.jsx";
import LabReportSection from "./components/LabReportSection.jsx";
import MediaLiteracySection from "./components/MediaLiteracySection.jsx";
import UrgentHelpSection from "./components/UrgentHelpSection.jsx";
import FAQSection from "./components/FAQSection.jsx";
import Footer from "./components/Footer.jsx";
import DetailsModal from "./components/DetailsModal.jsx";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState("");

  const openDetailsModal = (topic = "") => {
    setModalTopic(topic);
    setModalOpen(true);
  };

  return (
    <>
      {/* <Header onOpenModal={openDetailsModal} /> */}
      <main>
        <Hero onOpenModal={openDetailsModal} />
        <WellnessSupportSection />
        <StoneNilFeaturesText />
        <StoneNilTrustText />
        <SymptomsSection />
        <StoneTypesSection />
        <CareGuidanceSection />
        <ProductLabelEducationSection />
        <LabReportSection />
        <MediaLiteracySection />
        <UrgentHelpSection />
        <FAQSection onOpenModal={openDetailsModal} />
      </main>
      <Footer onOpenModal={openDetailsModal} />
      <DetailsModal
        isOpen={modalOpen}
        initialTopic={modalTopic}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
