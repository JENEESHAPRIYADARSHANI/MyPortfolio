import { RevealOnScroll } from "../RevealOnScroll";
import { Section, SectionHeading } from "../SectionHeading";
import { research } from "../../data/profile";
import hasthaLogo from "../../assets/hastha.png";

export const Research = () => (
  <Section id="research">
    <RevealOnScroll>
      <SectionHeading eyebrow="Research & publications" title="Making video calls accessible" />
      <article className="panel relative overflow-hidden p-7 md:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-soft blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-accent-text">Final year research</p>
            <h3 className="mt-3 text-2xl font-semibold leading-snug text-fg md:text-3xl">{research.title}</h3>
            <p className="mt-5 leading-relaxed text-muted">{research.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {research.tech.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
          <div>
          <div className="mb-8 grid h-36 w-36 place-items-center rounded-3xl bg-white p-4 shadow-lg shadow-black/20">
            <img src={hasthaLogo} alt="Hastha logo" className="h-full w-full object-contain" />
          </div>
          <ol className="relative space-y-6 border-l border-line pl-6">
            {research.milestones.map((m) => (
              <li key={m.label} className="relative">
                <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface" />
                <p className="font-display text-lg font-semibold text-fg">{m.label}</p>
                <p className="text-sm text-muted">{m.detail}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </article>
    </RevealOnScroll>
  </Section>
);
