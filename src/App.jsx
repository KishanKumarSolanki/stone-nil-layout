import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import WellnessSupportSection from "./components/WellnessSupportSection.jsx";
import StoneNilFeaturesText from "./components/StoneNilFeaturesText.jsx";
import StoneNilTrustText from "./components/StoneNilTrustText.jsx";
import SymptomsSection from "./components/SymptomsSection.jsx";
import StoneTypesSection from "./components/StoneTypesSection.jsx";
import CareGuidanceSection from "./components/CareGuidanceSection.jsx";
import CertificationsSection from "./components/CertificationsSection.jsx";
import MediaLiteracySection from "./components/MediaLiteracySection.jsx";
import UrgentHelpSection from "./components/UrgentHelpSection.jsx";
import FAQSection from "./components/FAQSection.jsx";
import Footer from "./components/Footer.jsx";
import FooterFormSection from "./components/FooterFormSection.jsx";
import DetailsModal from "./components/DetailsModal.jsx";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openDetailsModal = () => {
    setModalOpen(true);
  };

  return (
    <>
      {/* <Header onOpenModal={openDetailsModal} /> */}
      <main>
        <SymptomsSection />
        <WellnessSupportSection />
        <StoneNilFeaturesText />
        <StoneNilTrustText />
        <Hero onOpenModal={openDetailsModal} />
        <StoneTypesSection />
        <CareGuidanceSection />
        <CertificationsSection />
        <MediaLiteracySection />
        <UrgentHelpSection />
        <FAQSection onOpenModal={openDetailsModal} />
        <FooterFormSection />
      </main>
      <Footer onOpenModal={openDetailsModal} />
      <DetailsModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
