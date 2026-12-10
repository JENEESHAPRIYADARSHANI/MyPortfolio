import { ArrowUpRight } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { Section, SectionHeading } from "../SectionHeading";
import { certifications } from "../../data/profile";

export const Certificate = () => (
  <Section id="certifications" className="!pt-0">
    <RevealOnScroll>
      <SectionHeading eyebrow="Certifications" title="Continuous learning" />
      <ul className="grid gap-x-10 border-t border-line md:grid-cols-2">
        {certifications.map((c) => (
          <li key={c.title} className="flex items-start justify-between gap-4 border-b border-line py-5">
            <div>
              <p className="font-medium text-fg">{c.title}</p>
              <p className="mt-0.5 text-sm text-muted">
                {c.issuer}
                {c.date && ` · ${c.date}`}
              </p>
            </div>
            {c.link && (
              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${c.title} certificate`}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
              >
                <ArrowUpRight size={15} />
              </a>
            )}
          </li>
        ))}
      </ul>
    </RevealOnScroll>
  </Section>
);
