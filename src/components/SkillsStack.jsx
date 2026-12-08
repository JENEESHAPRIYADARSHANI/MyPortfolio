const SkillsStack = ({ skills }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {skills.map((group, i) => (
      <div
        key={group.title}
        className={`card card-hover p-6 ${i === 0 ? "lg:col-span-2" : ""}`}
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-2 mb-4">
          {group.title}
        </p>
        <div className="flex flex-wrap gap-2">
          {group.items.map((item) => (
            <span
              key={item}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-gray-200 transition hover:border-accent/40 hover:text-white"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default SkillsStack;
