const ingredients = [
  {
    name: "अश्वगंधा",
    english: "Ashwagandha",
    description: "Ayurveda में Nervous System और Muscle Strength को support करने के लिए उपयोग",
    icon: "dumbbell",
  },
  {
    name: "ब्राह्मी",
    english: "Brahmi",
    description: "Brain और Cognitive Wellness के लिए परंपरागत रूप से जानी जाती है",
    icon: "brain",
  },
  {
    name: "शंखपुष्पी",
    english: "Shankhpushpi",
    description: "Mind को calm रखने और Cognitive Wellness के लिए support",
    icon: "flower",
  },
  {
    name: "ज्योतिष्मती",
    english: "Jyotishmati",
    description: "Nervous System Wellness के लिए Ayurveda में परंपरागत उपयोग",
    icon: "sparkles",
  },
];

const iconPaths = {
  dumbbell: (
    <>
      <path d="M6.5 6.5v11M17.5 6.5v11" />
      <path d="M3 9.5v5M21 9.5v5" />
      <path d="M6.5 12h11" />
    </>
  ),
  brain: (
    <>
      <path d="M9.5 3A3.5 3.5 0 0 0 6 6.5c0 .4.1.8.2 1.1A3.5 3.5 0 0 0 5 12a3.5 3.5 0 0 0 1.5 2.9A3.5 3.5 0 0 0 9 21h.5V3z" />
      <path d="M14.5 3A3.5 3.5 0 0 1 18 6.5c0 .4-.1.8-.2 1.1A3.5 3.5 0 0 1 19 12a3.5 3.5 0 0 1-1.5 2.9A3.5 3.5 0 0 1 15 21h-.5V3z" />
    </>
  ),
  flower: (
    <>
      <circle cx="12" cy="8" r="3" />
      <circle cx="8" cy="12" r="3" />
      <circle cx="16" cy="12" r="3" />
      <circle cx="12" cy="16" r="3" />
      <path d="M12 19v3" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8z" />
      <path d="M19 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

export default function HerbalIngredientsText() {
  return (
    <section className="relative grid min-h-full content-center gap-4 overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top,#1d5a3d_0%,#0c3322_50%,#06190f_100%)] p-6 shadow-[0_20px_50px_-20px_#35200c66] sm:grid-cols-2 md:col-span-2 md:p-9">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {ingredients.map((ingredient, index) => (
        <article
          key={ingredient.name}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af6a]/50 hover:bg-white/[0.09] hover:shadow-[0_20px_40px_-20px_rgba(212,175,106,0.35)]"
        >
          <span className="absolute top-5 right-5 font-mono text-xs tracking-widest text-white/30" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="relative flex items-start gap-5">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#e8cf9a] to-[#b8893e] text-[#0c3322] shadow-[0_8px_20px_-6px_rgba(212,175,106,0.6)] ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
              <Icon name={ingredient.icon} />
            </span>

            <div className="min-w-0 pt-1">
              <h2 className="text-xl leading-tight font-extrabold text-[#fffaf0]">
                {ingredient.name}
              </h2>
              <p className="mt-1 text-xs font-bold tracking-[0.15em] text-[#e8cf9a] uppercase">
                {ingredient.english}
              </p>
            </div>
          </div>

          <span className="relative mt-5 block h-px w-full bg-gradient-to-r from-[#d4af6a]/60 to-transparent" aria-hidden="true" />

          <p className="relative mt-4 text-sm leading-relaxed text-[#cfdccf]">
            {ingredient.description}
          </p>
        </article>
      ))}
    </section>
  );
}