import { education } from "../data/profile";

export const Education = () => (
  <div className="card p-7 h-full">
    <h3 className="text-lg font-semibold text-white mb-6">Education</h3>
    <ol className="relative border-l border-white/10 ml-2 space-y-8">
      {education.map((e) => (
        <li key={e.school} className="pl-6 relative">
          <span
            className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ring-4 ring-ink ${
              e.highlight ? "bg-gradient-to-br from-accent to-accent-2" : "bg-white/30"
            }`}
          />
          <time className="font-mono text-xs uppercase tracking-wider text-gray-500">
            {e.period}
          </time>
          <h4 className="mt-1 text-base font-semibold text-white">{e.school}</h4>
          <p className="mt-1 text-sm text-gray-400">{e.detail}</p>
        </li>
      ))}
    </ol>
  </div>
);
