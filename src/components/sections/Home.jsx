import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download } from "lucide-react";
import profilePic from "../../assets/profile.jpg";
import engineeringCV from "../../assets/Jeneesha_Priyadarshani.pdf";
import academicCV from "../../assets/Jeneesha_Priyadarshani_Academic_CV.pdf";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { degree, profile } from "../../data/profile";

const cvs = [
  { label: "Software Engineering CV", file: engineeringCV, name: "Jeneesha_Priyadarshani_SE_CV.pdf" },
  { label: "Academic / Teaching CV", file: academicCV, name: "Jeneesha_Priyadarshani_Academic_CV.pdf" },
];

const CvMenu = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-fg transition hover:border-fg/30"
      >
        <Download size={16} /> Download CV
        <ChevronDown size={15} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 w-64 overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-xl shadow-black/20">
          {cvs.map((cv) => (
            <a
              key={cv.label}
              href={cv.file}
              download={cv.name}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm text-fg hover:bg-surface-2"
            >
              {cv.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export const Home = () => (
  <section id="home" className="px-5 pt-36 pb-24 md:pt-44">
    <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.15fr_1fr]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
          {profile.availability}
        </p>
        <h1 className="mt-5 text-5xl font-bold leading-[1.05] text-fg sm:text-6xl lg:text-7xl">
          Hi, I'm <span className="text-brand">{profile.firstName}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          <span className="font-semibold text-fg">{profile.headline}.</span> {profile.intro}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-pill px-6 py-3 text-sm font-semibold text-pill-fg transition hover:opacity-90"
          >
            View my work <ChevronDown size={16} />
          </a>
          <CvMenu />
        </div>

        <div className="mt-12 flex max-w-xl flex-wrap gap-x-8 gap-y-4 border-t border-line pt-8">
          {[
            { href: `mailto:${profile.email}`, icon: SiGmail, label: "Gmail" },
            { href: profile.socials.linkedin, icon: FaLinkedin, label: "LinkedIn" },
            { href: profile.socials.github, icon: FaGithub, label: "GitHub" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center gap-3"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition group-hover:border-accent group-hover:text-accent-text">
                <Icon size={18} />
              </span>
              <span className="text-sm font-medium text-fg group-hover:text-accent-text">{label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm md:max-w-md">
        <img
          src={profilePic}
          alt={profile.name}
          className="aspect-[4/5] w-full rounded-3xl object-cover object-top"
        />
        <span className="absolute -bottom-4 -left-3 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-black/20">
          {degree.classification} · BSc Computer Science
        </span>
      </div>
    </div>
  </section>
);
