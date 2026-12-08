export const SectionHeading = ({ eyebrow, title, subtitle }) => (
  <div className="mb-12 text-center">
    {eyebrow && (
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-2 mb-3">
        {eyebrow}
      </p>
    )}
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 max-w-2xl mx-auto text-gray-400 text-base sm:text-lg">
        {subtitle}
      </p>
    )}
  </div>
);
