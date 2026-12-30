import { useEffect, useRef, useState } from "react";

const initialForm = {
  name: "",
  phone: "",
  address: "",
};

export function FormBrandHeader({ headingId, onClose }) {
  return (
    <div className="relative flex items-center justify-between gap-4 border-b border-[#e9b957]/40 bg-gradient-to-r from-[#6b0e0f] via-[#7c1214] to-[#570a0b] px-5 py-4 text-[#fdfaeb] sm:px-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#e9b957]/65 bg-[#fdfaeb] px-2 py-1 shadow-sm">
          <img
            src="/images/swasth-bharat-logo.webp"
            alt="Swasth Bharat Herbal"
            className="h-9 w-auto object-contain"
            loading="lazy"
            decoding="async"
          />
        </span>
        <div>
          <p className="m-0 text-[11px] font-bold tracking-wide text-[#f3d77d]">
            Swasth Bharat Herbal · Stone Nil
          </p>
          <h2 id={headingId} className="m-0 text-base font-extrabold text-[#fdfaeb] sm:text-lg">
            जानकारी व संपर्क फॉर्म
          </h2>
        </div>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="पॉपअप बंद करें"
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[#fdfaeb]/25 bg-[#fdfaeb]/10 text-[#fdfaeb] transition hover:bg-[#fdfaeb]/20"
        >
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default function InquiryForm({
  autoFocus = false,
  idPrefix = "form",
  onCancel,
  onDone,
}) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!autoFocus) return undefined;
    const timer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 40);
    return () => clearTimeout(timer);
  }, [autoFocus]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "कृपया अपना पूरा नाम लिखें।";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      nextErrors.phone = "कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।";
    }
    if (!form.address.trim()) {
      nextErrors.address = "कृपया अपना पूरा पता लिखें।";
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmittedData({
      name: form.name.trim(),
      phone: form.phone.replace(/\D/g, ""),
      address: form.address.trim(),
    });
    setErrors({});
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm(initialForm);
    setErrors({});
    onDone?.();
  };

  if (submittedData) {
    return (
      <div className="p-6 text-center sm:p-7">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#2f8c4e] to-[#124a24] text-[#fdfaeb] shadow-[0_10px_20px_-8px_rgba(18,74,36,0.5)]">
          <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
            <path d="m5 12 5 5L20 7" strokeWidth="2.4" />
          </svg>
        </span>

        <h3 className="mt-4 text-xl font-extrabold text-[#6b0e0f]">
          आपका विवरण दर्ज हो गया है
        </h3>
        <p className="mt-2 text-[13px] leading-[1.7] text-[#644744]">
          नीचे आपके द्वारा दी गई जानकारी का सारांश है:
        </p>

        <dl className="mt-5 grid gap-2.5 rounded-2xl border border-[#eadcc9] bg-[#fffdf7] p-4 text-left text-[13px]">
          <div className="flex justify-between gap-3 border-b border-[#eadcc9]/70 pb-2">
            <dt className="font-bold text-[#644744]">नाम:</dt>
            <dd className="m-0 font-bold text-[#6b0e0f]">{submittedData.name}</dd>
          </div>
          <div className="flex justify-between gap-3 border-b border-[#eadcc9]/70 pb-2">
            <dt className="font-bold text-[#644744]">मोबाइल नंबर:</dt>
            <dd className="m-0 font-display font-bold text-[#6b0e0f]">{submittedData.phone}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="shrink-0 font-bold text-[#644744]">पता:</dt>
            <dd className="m-0 text-right font-semibold text-[#381313]">{submittedData.address}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="cursor-pointer rounded-xl border border-[#6b0e0f]/30 bg-white px-4 py-2.5 text-[13px] font-bold text-[#6b0e0f] transition hover:bg-[#f7eed6]"
          >
            विवरण बदलें
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer rounded-xl border border-[#e0ab3b] bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#de8216] px-6 py-2.5 text-[13px] font-extrabold text-[#42170d] shadow-md transition hover:brightness-105"
          >
            {onDone ? "पूर्ण करें" : "नया फॉर्म भरें"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 p-5 sm:p-6">
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-name`} className="mb-1.5 block text-xs font-extrabold text-[#6b0e0f]">
            नाम <span className="text-[#b82022]">*</span>
          </label>
          <input
            ref={nameInputRef}
            id={`${idPrefix}-name`}
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="अपना पूरा नाम लिखें"
            className="w-full rounded-xl border border-[#6b0e0f]/20 bg-white px-3.5 py-2.5 text-[13.5px] text-[#381313] placeholder:text-[#644744]/50 focus:border-[#6b0e0f] focus:ring-2 focus:ring-[#e9b957]/45 focus:outline-none"
          />
          {errors.name && <p className="mt-1 mb-0 text-[11.5px] font-semibold text-[#b82022]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className="mb-1.5 block text-xs font-extrabold text-[#6b0e0f]">
            मोबाइल नंबर <span className="text-[#b82022]">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="10 अंकों का मोबाइल नंबर"
            className="w-full rounded-xl border border-[#6b0e0f]/20 bg-white px-3.5 py-2.5 font-display text-[13.5px] text-[#381313] placeholder:font-sans placeholder:text-[#644744]/50 focus:border-[#6b0e0f] focus:ring-2 focus:ring-[#e9b957]/45 focus:outline-none"
          />
          {errors.phone && <p className="mt-1 mb-0 text-[11.5px] font-semibold text-[#b82022]">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-address`} className="mb-1.5 block text-xs font-extrabold text-[#6b0e0f]">
          पता (Address) <span className="text-[#b82022]">*</span>
        </label>
        <textarea
          id={`${idPrefix}-address`}
          rows={2}
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          placeholder="अपना पूरा पता लिखें (मकान/गली, शहर, राज्य, पिन कोड)"
          className="w-full resize-none rounded-xl border border-[#6b0e0f]/20 bg-white px-3.5 py-2.5 text-[13.5px] text-[#381313] placeholder:text-[#644744]/50 focus:border-[#6b0e0f] focus:ring-2 focus:ring-[#e9b957]/45 focus:outline-none"
        />
        {errors.address && <p className="mt-1 mb-0 text-[11.5px] font-semibold text-[#b82022]">{errors.address}</p>}
      </div>

      <div className="flex flex-col-reverse items-stretch justify-end gap-2.5 pt-1 sm:flex-row sm:items-center">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-xl border border-[#6b0e0f]/25 bg-white px-4 py-2.5 text-[13px] font-bold text-[#6b0e0f] transition hover:bg-[#f7eed6]"
          >
            रद्द करें
          </button>
        )}
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e0ab3b] bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#de8216] px-7 py-3 text-[13.5px] font-extrabold text-[#42170d] shadow-[0_10px_22px_-8px_rgba(107,14,15,0.45),inset_0_1px_0_#fff7c6] transition hover:-translate-y-0.5 hover:brightness-105"
        >
          जानकारी सबमिट करें <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
