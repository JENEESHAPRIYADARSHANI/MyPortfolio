export const SectionHeading = ({ eyebrow, title, subtitle, action }) => (
  <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
    <div>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-text mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold text-fg">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-muted leading-relaxed">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`px-5 py-24 ${className}`}>
    <div className="mx-auto max-w-6xl">{children}</div>
  </section>
);
