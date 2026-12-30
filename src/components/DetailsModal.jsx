import { useEffect } from "react";
import InquiryForm, { FormBrandHeader } from "./InquiryForm.jsx";

export default function DetailsModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#210606]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="details-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-[540px] overflow-y-auto rounded-3xl border border-[#e9b957]/60 bg-[#fdfaeb] text-[#381313] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.7)]">
        <FormBrandHeader headingId="details-modal-title" onClose={onClose} />
        <InquiryForm autoFocus idPrefix="modal-form" onCancel={onClose} onDone={onClose} />
      </div>
    </div>
  );
}
