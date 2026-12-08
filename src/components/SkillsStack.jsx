const SkillsStack = ({ skills }) => (
  <div className="grid gap-5 sm:grid-cols-2">
    {skills.map((group) => (
      <div key={group.id} className="card card-hover p-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-2 mb-4">
          {group.title}
        </p>
        <div className="flex flex-wrap gap-3">
          {group.skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 transition hover:border-accent/40"
            >
              <img
                src={skill.image}
                alt=""
                className="h-6 w-6 rounded object-contain"
              />
              <span className="text-sm text-gray-200">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default SkillsStack;
