import { Briefcase } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { SectionHeading } from "../SectionHeading";
import { experience } from "../../data/profile";

export const Experience = () => (
  <section id="experience" className="py-28 px-4">
    <div className="max-w-6xl mx-auto">
      <RevealOnScroll>
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          subtitle="Building backend services in industry and teaching the next batch of engineers."
        />
        <div className="relative space-y-6 md:pl-10">
          <div className="absolute left-[19px] top-4 bottom-4 hidden w-px bg-gradient-to-b from-accent via-white/10 to-transparent md:block" />
          {experience.map((job) => (
            <div key={job.role + job.company} className="relative">
              <span className="absolute -left-10 top-7 hidden h-10 w-10 place-items-center rounded-full border border-white/10 bg-panel text-accent md:grid">
                <Briefcase size={16} />
              </span>
              <article className="card card-hover p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                    <p className="mt-1 text-gray-400">{job.company}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs ${
                      job.current
                        ? "border border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                        : "border border-white/10 text-gray-400"
                    }`}
                  >
                    {job.period}
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </div>
  </section>
);
