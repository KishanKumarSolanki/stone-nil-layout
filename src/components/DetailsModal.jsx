import { useEffect, useRef, useState } from "react";

const topics = [
  "किडनी स्टोन संबंधी सामान्य जानकारी",
  "पित्ताशय की पथरी संबंधी सामान्य जानकारी",
  "Stone Nil लेबल, सामग्री व लैब रिपोर्ट विवरण",
  "सामान्य शैक्षिक सवाल / संपर्क जानकारी",
];

const initialForm = {
  name: "",
  phone: "",
  city: "",
  topic: topics[0],
  message: "",
  consent: false,
};

export default function DetailsModal({ isOpen, initialTopic, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setForm((prev) => ({
      ...prev,
      topic: initialTopic && topics.includes(initialTopic) ? initialTopic : prev.topic,
    }));
    setErrors({});

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 40);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, initialTopic, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "कृपया अपना पूरा नाम लिखें।";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      nextErrors.phone = "कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।";
    }
    if (!form.consent) {
      nextErrors.consent = "आगे बढ़ने के लिए शैक्षिक सूचना सहमति चुनें।";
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
      ...form,
      phone: form.phone.replace(/\D/g, ""),
    });
    setErrors({});
  };

  const handleResetAndClose = () => {
    setSubmittedData(null);
    setForm(initialForm);
    setErrors({});
    onClose();
  };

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
        {/* Modal Header */}
        <div className="relative flex items-center justify-between gap-4 border-b border-[#e9b957]/35 bg-gradient-to-r from-[#6b0e0f] via-[#7c1214] to-[#570a0b] px-5 py-4 text-[#fdfaeb] sm:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#e9b957]/65 bg-[#fdfaeb] px-2 py-1 shadow-sm">
              <img
                src="/images/swasth-bharat-logo.webp"
                alt="Swasth Bharat Herbal"
                className="h-9 w-auto object-contain"
              />
            </span>
            <div>
              <p className="m-0 text-[11px] font-bold tracking-wide text-[#f3d77d]">
                Swasth Bharat Herbal · Stone Nil
              </p>
              <h2 id="details-modal-title" className="m-0 text-base font-extrabold text-[#fdfaeb] sm:text-lg">
                जानकारी व विवरण फॉर्म
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="पॉपअप बंद करें"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-[#fdfaeb]/25 bg-[#fdfaeb]/10 text-[#fdfaeb] transition hover:bg-[#fdfaeb]/20"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        {submittedData ? (
          <div className="p-6 text-center sm:p-7">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#2f8c4e] to-[#124a24] text-[#fdfaeb] shadow-[0_10px_20px_-8px_rgba(18,74,36,0.5)]">
              <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
                <path d="m5 12 5 5L20 7" strokeWidth="2.4" />
              </svg>
            </span>

            <h3 className="mt-4 text-xl font-extrabold text-[#6b0e0f]">
              आपका विवरण नोट कर लिया गया है
            </h3>
            <p className="mt-2 text-[13px] leading-[1.7] text-[#644744]">
              नीचे आपके द्वारा दर्ज की गई जानकारी का सारांश दिया गया है:
            </p>

            <dl className="mt-5 grid gap-2.5 rounded-2xl border border-[#eadcc9] bg-[#fffdf7] p-4 text-left text-[13px]">
              <div className="flex justify-between gap-3 border-b border-[#eadcc9]/70 pb-2">
                <dt className="font-bold text-[#644744]">नाम:</dt>
                <dd className="m-0 font-bold text-[#6b0e0f]">{submittedData.name}</dd>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#eadcc9]/70 pb-2">
                <dt className="font-bold text-[#644744]">मोबाइल:</dt>
                <dd className="m-0 font-display font-bold text-[#6b0e0f]">{submittedData.phone}</dd>
              </div>
              {submittedData.city && (
                <div className="flex justify-between gap-3 border-b border-[#eadcc9]/70 pb-2">
                  <dt className="font-bold text-[#644744]">शहर / राज्य:</dt>
                  <dd className="m-0 font-semibold text-[#381313]">{submittedData.city}</dd>
                </div>
              )}
              <div className="flex justify-between gap-3">
                <dt className="font-bold text-[#644744]">विषय:</dt>
                <dd className="m-0 text-right font-semibold text-[#381313]">{submittedData.topic}</dd>
              </div>
              {submittedData.message && (
                <div className="border-t border-[#eadcc9]/70 pt-2">
                  <dt className="font-bold text-[#644744]">विवरण:</dt>
                  <dd className="m-0 mt-1 text-[#381313]">{submittedData.message}</dd>
                </div>
              )}
            </dl>

            <p className="mt-4 rounded-xl border border-[#e9b957]/50 bg-[#f7eed6] p-3 text-[11.5px] leading-[1.65] text-[#4e2626]">
              <strong>सूचना:</strong> यह केवल शैक्षिक पृष्ठ पर विवरण दर्ज करने का स्थानीय
              पूर्वावलोकन है (कोई बाहरी सर्वर कनेक्ट नहीं है)। चिकित्सकीय सलाह के लिए
              हमेशा योग्य डॉक्टर से परामर्श लें।
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setSubmittedData(null)}
                className="rounded-xl border border-[#6b0e0f]/30 bg-white px-4 py-2.5 text-[13px] font-bold text-[#6b0e0f] transition hover:bg-[#f7eed6]"
              >
                विवरण बदलें
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-xl border border-[#e0ab3b] bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#de8216] px-6 py-2.5 text-[13px] font-extrabold text-[#42170d] shadow-md transition hover:brightness-105"
              >
                पूर्ण करें
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid gap-4 p-5 sm:p-6">
            <p className="m-0 text-[13px] leading-[1.7] text-[#644744]">
              कृपया अपना नाम, संपर्क विवरण और विषय चुनें ताकि आपकी शैक्षिक जानकारी से
              जुड़ी आवश्यकता को समझा जा सके।
            </p>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="modal-name" className="mb-1 block text-xs font-extrabold text-[#6b0e0f]">
                  पूरा नाम <span className="text-[#b82022]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="modal-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="जैसे: रमेश शर्मा"
                  className="w-full rounded-xl border border-[#6b0e0f]/20 bg-white px-3.5 py-2.5 text-[13.5px] text-[#381313] placeholder:text-[#644744]/50 focus:border-[#6b0e0f] focus:ring-2 focus:ring-[#e9b957]/45 focus:outline-none"
                />
                {errors.name && <p className="mt-1 mb-0 text-[11.5px] font-semibold text-[#b82022]">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="modal-phone" className="mb-1 block text-xs font-extrabold text-[#6b0e0f]">
                  मोबाइल नंबर <span className="text-[#b82022]">*</span>
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="10 अंकों का नंबर"
                  className="w-full rounded-xl border border-[#6b0e0f]/20 bg-white px-3.5 py-2.5 font-display text-[13.5px] text-[#381313] placeholder:font-sans placeholder:text-[#644744]/50 focus:border-[#6b0e0f] focus:ring-2 focus:ring-[#e9b957]/45 focus:outline-none"
                />
                {errors.phone && <p className="mt-1 mb-0 text-[11.5px] font-semibold text-[#b82022]">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="modal-city" className="mb-1 block text-xs font-extrabold text-[#6b0e0f]">
                  शहर / राज्य (वैकल्पिक)
                </label>
                <input
                  id="modal-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="जैसे: दिल्ली, जयपुर"
                  className="w-full rounded-xl border border-[#6b0e0f]/20 bg-white px-3.5 py-2.5 text-[13.5px] text-[#381313] placeholder:text-[#644744]/50 focus:border-[#6b0e0f] focus:ring-2 focus:ring-[#e9b957]/45 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="modal-topic" className="mb-1 block text-xs font-extrabold text-[#6b0e0f]">
                  जानकारी का विषय
                </label>
                <select
                  id="modal-topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full rounded-xl border border-[#6b0e0f]/20 bg-white px-3 py-2.5 text-[13px] font-semibold text-[#381313] focus:border-[#6b0e0f] focus:ring-2 focus:ring-[#e9b957]/45 focus:outline-none"
                >
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="modal-message" className="mb-1 block text-xs font-extrabold text-[#6b0e0f]">
                आपका प्रश्न या विवरण (वैकल्पिक)
              </label>
              <textarea
                id="modal-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="यदि कोई लक्षण, लेबल या रिपोर्ट से जुड़ा सवाल है तो यहाँ लिखें..."
                className="w-full resize-none rounded-xl border border-[#6b0e0f]/20 bg-white px-3.5 py-2.5 text-[13.5px] text-[#381313] placeholder:text-[#644744]/50 focus:border-[#6b0e0f] focus:ring-2 focus:ring-[#e9b957]/45 focus:outline-none"
              />
            </div>

            <div>
              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#eadcc9] bg-[#fffdf7] p-3 text-[12px] leading-[1.6] text-[#54463d]">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  className="mt-0.5 size-4 shrink-0 accent-[#6b0e0f]"
                />
                <span>
                  मैं समझता/समझती हूँ कि यह फॉर्म केवल सामान्य स्वास्थ्य शिक्षा और उत्पाद
                  जानकारी के लिए है—यह चिकित्सीय निदान या आपातकालीन इलाज का विकल्प नहीं है।
                </span>
              </label>
              {errors.consent && <p className="mt-1 mb-0 text-[11.5px] font-semibold text-[#b82022]">{errors.consent}</p>}
            </div>

            <div className="flex flex-col-reverse items-stretch justify-end gap-2.5 pt-1 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[#6b0e0f]/25 bg-white px-4 py-2.5 text-[13px] font-bold text-[#6b0e0f] transition hover:bg-[#f7eed6]"
              >
                रद्द करें
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e0ab3b] bg-gradient-to-r from-[#ffe675] via-[#f6b735] to-[#de8216] px-6 py-2.5 text-[13.5px] font-extrabold text-[#42170d] shadow-[0_10px_22px_-8px_rgba(107,14,15,0.45),inset_0_1px_0_#fff7c6] transition hover:-translate-y-0.5 hover:brightness-105"
              >
                विवरण जमा करें <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
