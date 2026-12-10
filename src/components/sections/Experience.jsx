import { RevealOnScroll } from "../RevealOnScroll";
import { Section, SectionHeading } from "../SectionHeading";
import { experience } from "../../data/profile";

export const Experience = () => (
  <Section id="experience">
    <RevealOnScroll>
      <SectionHeading eyebrow="Experience" title="Where I've worked" />
      <div className="space-y-5">
        {experience.map((job) => (
          <article key={job.role} className="panel p-7 md:p-9">
            <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="text-sm text-muted">{job.period}</p>
                {job.current && (
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent-text">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Current role
                  </span>
                )}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-fg">{job.role}</h3>
                <p className="mt-1 text-accent-text">{job.company}</p>
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </RevealOnScroll>
  </Section>
);
