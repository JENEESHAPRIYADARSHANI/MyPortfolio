import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { RevealOnScroll } from "../RevealOnScroll";
import { SectionHeading } from "../SectionHeading";
import logoImg from "../../assets/logo.png";
import quickplateImg from "../../assets/quickplate.jpg";
import portfolioImg from "../../assets/portfolio.png";

const projects = [
  {
    title: "Ovinray Hotel Management System",
    role: "Team Lead · Backend Developer",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: logoImg,
    github: "https://github.com/JENEESHAPRIYADARSHANI/room-reservation-system",
    linkedin:
      "https://www.linkedin.com/posts/jeneesha-priyadarshani-40734a253_as-part-of-my-web-application-development-activity-7291891542804377600-9VkY",
    summary:
      "A full hotel web application with real-time room booking, Google sign-in and an admin dashboard.",
    details: [
      "Built for the Web Application Development module (Y1S2). I led the team and owned the backend in PHP and MySQL.",
      "Features include Google login, real-time room availability with notifications, automated booking confirmation emails, social media integration, an admin panel for guest management, a booking statistics dashboard, guest checkout and dynamic content and gallery management.",
    ],
  },
  {
    title: "QuickPlate Food Delivery",
    role: "Real-Time Order Tracking",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: quickplateImg,
    github: "https://github.com/JMAdikari/SF-CourseWork",
    linkedin:
      "https://www.linkedin.com/posts/jeneesha-priyadarshani-40734a253_webdevelopment-fooddeliverytech-realtimetracking-activity-7294407184774221825-7Ys1",
    summary:
      "Food delivery platform with restaurant listings, ordering, payments and live order tracking.",
    details: [
      "Built for the System Fundamentals module (Y2S2): restaurant listing, menu management, order placement, authentication and payment integration.",
      "I implemented real-time order tracking so customers can follow orders live and talk to delivery staff, plus automated email notifications.",
    ],
  },
  {
    title: "Personal Portfolio",
    role: "Design & Frontend",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    image: portfolioImg,
    github: "https://github.com/JENEESHAPRIYADARSHANI/MyPortfolio",
    live: "https://jeneeshapriyadarshani.github.io/MyPortfolio/",
    summary: "This site — a fast, responsive single-page portfolio with smooth motion.",
    details: [
      "Built with React and Vite, styled with Tailwind CSS v4 and animated with Framer Motion.",
      "All content lives in one data file, so keeping it up to date is a one-file change.",
    ],
  },
];

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/10 bg-panel shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white hover:bg-black/70"
        >
          <X size={18} />
        </button>
        <img src={project.image} alt={project.title} className="h-64 w-full object-cover" />
        <div className="p-7">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-2">{project.role}</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{project.title}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          {project.details.map((d, i) => (
            <p key={i} className="mt-4 leading-relaxed text-gray-300">{d}</p>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <ProjectLinks project={project} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectLinks = ({ project }) => (
  <>
    {project.github && (
      <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/10">
        <FaGithub /> Code
      </a>
    )}
    {project.live && (
      <a href={project.live} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-gray-200">
        Live <ArrowUpRight size={14} />
      </a>
    )}
    {project.linkedin && (
      <a href={project.linkedin} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/10">
        <FaLinkedin /> Post
      </a>
    )}
  </>
);

export const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Projects"
            title="Things I've built"
            subtitle="A selection of team and personal projects. Click a card for the full story."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article
                key={p.title}
                onClick={() => setSelected(p)}
                className="card card-hover group cursor-pointer overflow-hidden flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent" />
                  {p.live && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/90 px-3 py-1 text-xs font-semibold text-ink">
                      <span className="h-1.5 w-1.5 rounded-full bg-ink" /> Live
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-accent-2">{p.role}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">{p.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-gray-400">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-6 flex flex-wrap gap-2">
                    <ProjectLinks project={p} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </RevealOnScroll>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
};
