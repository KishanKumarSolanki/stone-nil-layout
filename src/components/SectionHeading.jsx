export default function SectionHeading({ eyebrow, title, description, className = "" }) {
  return (
    <div className={`max-w-[720px] text-center ${className}`.trim()}>
      <p className="heading-eyebrow mb-3.5 flex items-center justify-center gap-2.5 text-[12.5px] font-bold tracking-[0.04em] text-green md:justify-start">{eyebrow}</p>
      <h2 className="m-0 text-[clamp(26px,2.9vw,38px)] font-extrabold leading-[1.38] tracking-[-0.02em] text-wine">{title}</h2>
      {description && <p className="mt-3 text-[14.5px] leading-[1.85] text-muted">{description}</p>}
    </div>
  );
}
