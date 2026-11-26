export function Eyebrow({ children, dark = false }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.22em] ${dark ? 'text-teal' : 'text-teal-deep'}`}>
      {children}
    </p>
  );
}

export default function SectionHeader({ eyebrow, title, description, dark = false, children }) {
  return (
    <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7" data-reveal>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-tight">
          {title}
        </h2>
      </div>
      <div className="lg:col-span-5" data-reveal>
        <p className={`max-w-[44ch] text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-navy/70'}`}>{description}</p>
        {children}
      </div>
    </header>
  );
}
