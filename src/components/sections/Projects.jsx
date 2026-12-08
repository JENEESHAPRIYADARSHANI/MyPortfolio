import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, Boxes, Database, Hand, Shirt, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { RevealOnScroll } from "../RevealOnScroll";
import { SectionHeading } from "../SectionHeading";
import logoImg from "../../assets/logo.png";
import quickplateImg from "../../assets/quickplate.jpg";

const projects = [
  {
    title: "Hastha — Sinhala Sign Language Recognition",
    role: "Final Year Project",
    badge: "Published research",
    icon: Hand,
    gradient: "from-fuchsia-500/40 via-accent/30 to-accent-2/30",
    tech: ["Python", "TensorFlow", "Keras", "MediaPipe", "BiGRU"],
    summary:
      "Desktop app that recognises Sinhala Sign Language in real time and shows live subtitles during video calls for Deaf students.",
    details: [
      "Built a desktop application that recognises Sinhala Sign Language in real time and shows live text subtitles during video calls, so Deaf students can take part more easily.",
      "Trained a BiGRU deep learning model on MediaPipe landmarks, reaching 94.90% accuracy, and analysed results on unseen signers to find where the model needed improvement.",
      "Published at NSRIT and accepted at ICCMM.",
    ],
  },
  {
    title: "Enterprise Microservices for a Bag Manufacturer",
    role: "Backend Developer",
    icon: Boxes,
    gradient: "from-accent/40 via-sky-500/20 to-accent-2/30",
    tech: ["Java", "Spring Boot", "Keycloak", "Docker", "AWS", "REST"],
    github:
      "https://github.com/JENEESHAPRIYADARSHANI/Bag-Inventory-Management-System/tree/main/Backend/inventory-service",
    summary:
      "Microservices backend secured with Keycloak and deployed as independent Docker services on AWS.",
    details: [
      "Built a microservices-based backend with Spring Boot for an enterprise bag manufacturing company.",
      "Secured the services with Keycloak and deployed them as independent services on AWS using Docker, with REST APIs for communication between services.",
    ],
  },
  {
    title: "Elegance Clothing Web Application",
    role: "Full-Stack Java Developer",
    icon: Shirt,
    gradient: "from-rose-500/30 via-accent/20 to-amber-400/20",
    tech: ["Java", "JSP", "Servlets", "JDBC", "MySQL"],
    github: "https://github.com/JENEESHAPRIYADARSHANI/ProjectElegance",
    summary:
      "Online clothing store with inventory and order management and dynamic product listings.",
    details: [
      "Built a full-stack Java web application for online clothing sales.",
      "Includes inventory and order management, dynamic product listings and MySQL database integration using JDBC.",
    ],
  },
  {
    title: "StarBag Advanced Database System",
    role: "Database Developer",
    icon: Database,
    gradient: "from-emerald-500/30 via-accent-2/20 to-accent/30",
    tech: ["SQL", "SSMS", "PHP", "Chart.js", "JavaScript"],
    github: "https://github.com/hiran00/starbag_dashboard",
    summary:
      "Database-driven inventory dashboard using SQL triggers and stored procedures.",
    details: [
      "Built a database-driven inventory dashboard backed by SQL Server triggers and stored procedures.",
      "Used Chart.js to visualise sales trends and track stock levels.",
    ],
  },
  {
    title: "Ovinray Hotel Management System",
    role: "Team Lead · Backend Developer",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "HTML", "CSS"],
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
];

const Cover = ({ project, className = "" }) =>
  project.image ? (
    <img src={project.image} alt={project.title} className={`object-cover ${className}`} />
  ) : (
    <div
      className={`relative grid place-items-center bg-gradient-to-br ${project.gradient} ${className}`}
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <project.icon size={56} strokeWidth={1.4} className="relative text-white/90" />
    </div>
  );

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
        <Cover project={project} className="h-64 w-full" />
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
            subtitle="From published deep-learning research to Spring Boot microservices. Click a card for the full story."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article
                key={p.title}
                onClick={() => setSelected(p)}
                className="card card-hover group cursor-pointer overflow-hidden flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <Cover
                    project={p}
                    className="h-full w-full transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent" />
                  {p.badge && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-amber-300/90 px-3 py-1 text-xs font-semibold text-ink">
                      <Award size={12} /> {p.badge}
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
