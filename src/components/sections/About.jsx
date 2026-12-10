import { RevealOnScroll } from "../RevealOnScroll";
import { Section, SectionHeading } from "../SectionHeading";
import { profile, stack } from "../../data/profile";

export const About = () => {
  const details = [
    { label: "Location", value: profile.location },
    { label: "Languages", value: profile.languages.join(" · ") },
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  ];

  return (
    <Section id="about">
      <RevealOnScroll>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading eyebrow="About me" title="A bit about who I am" />
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {profile.bio.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="text-xs uppercase tracking-wider text-subtle">{d.label}</dt>
                  <dd className="mt-1 break-all text-sm text-fg">
                    {d.href ? <a href={d.href} className="hover:text-accent-text">{d.value}</a> : d.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="panel self-start p-7 md:p-9 lg:mt-20">
            <h3 className="text-lg font-semibold text-fg">Stack & tools</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {stack.map((s) => (
                <span key={s} className="rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-sm text-fg">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </Section>
  );
};

export default About;
