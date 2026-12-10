import { FlaskConical, GraduationCap, Server } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { Section, SectionHeading } from "../SectionHeading";
import { services } from "../../data/profile";

const icons = { server: Server, teach: GraduationCap, research: FlaskConical };

export const Services = () => (
  <Section id="services">
    <RevealOnScroll>
      <SectionHeading eyebrow="What I do" title="Engineering, teaching and research" />
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((s) => {
          const Icon = icons[s.icon];
          return (
            <article key={s.title} className="panel panel-hover p-7">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon size={22} />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-fg">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
            </article>
          );
        })}
      </div>
    </RevealOnScroll>
  </Section>
);
