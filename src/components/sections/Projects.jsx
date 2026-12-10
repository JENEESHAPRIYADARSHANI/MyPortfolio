import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { Section, SectionHeading } from "../SectionHeading";
import { projects } from "../../data/profile";
import { ProjectArt } from "../ProjectArt";

const ProjectCard = ({ p }) => (
  <article className="panel panel-hover group flex flex-col overflow-hidden">
    <div className="overflow-hidden border-b border-line">
      <div className="transition duration-500 group-hover:scale-[1.03]">
        <ProjectArt project={p} />
      </div>
    </div>
    <div className="flex flex-1 flex-col p-7">
    <p className="text-xs font-medium uppercase tracking-wider text-accent-text">{p.category}</p>
    <h3 className="mt-3 text-xl font-semibold text-fg">{p.title}</h3>
    <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
    <div className="mt-5 flex flex-wrap gap-2">
      {p.tech.map((t) => (
        <span key={t} className="tag">{t}</span>
      ))}
    </div>
    <div className="mt-auto pt-6">
      {p.github ? (
        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-fg hover:text-accent-text"
        >
          View source <ArrowUpRight size={15} />
        </a>
      ) : (
        <a href="#research" className="inline-flex items-center gap-1 text-sm font-medium text-fg hover:text-accent-text">
          Read about the research <ArrowUpRight size={15} />
        </a>
      )}
    </div>
    </div>
  </article>
);

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.filter((p) => p.featured);
  const hidden = projects.length - projects.filter((p) => p.featured).length;

  return (
    <Section id="work">
      <RevealOnScroll>
        <SectionHeading
          eyebrow="Work"
          title="Selected projects"
          action={
            hidden > 0 && (
              <button
                onClick={() => setShowAll((s) => !s)}
                className="text-sm font-medium text-muted hover:text-fg"
              >
                {showAll ? "Show featured only" : `All projects (${projects.length}) →`}
              </button>
            )
          }
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </RevealOnScroll>
    </Section>
  );
};
