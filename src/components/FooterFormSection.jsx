import InquiryForm, { FormBrandHeader } from "./InquiryForm.jsx";

export default function FooterFormSection() {
  return (
    <section
      className="relative overflow-hidden border-t-2 border-[#e9b957]/55 bg-[linear-gradient(155deg,#f8edd0_0%,#fdfaeb_55%,#f4e6c4_100%)] py-12 text-[#381313] md:py-16"
      id="contact-form"
      aria-label="संपर्क विवरण फॉर्म"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#e9b957]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#6b0e0f]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-[92%] max-w-[740px]">
        <div className="overflow-hidden rounded-3xl border border-[#6b0e0f]/20 bg-[#fffdf7] shadow-[0_24px_54px_-22px_rgba(56,7,8,0.28)]">
          <FormBrandHeader />
          <InquiryForm idPrefix="footer-form" />
        </div>
      </div>
    </section>
  );
}
