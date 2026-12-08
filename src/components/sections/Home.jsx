import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { ArrowRight, Download, GraduationCap } from "lucide-react";
import profilePic from "../../assets/profile.jpg";
import CV from "../../assets/Jeneesha_Priyadarshani.pdf";
import { profile, degree, stats } from "../../data/profile";

const useTypewriter = (phrases) => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index];
    let delay = deleting ? 40 : 90;
    if (!deleting && text === current) delay = 1600;

    const t = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setText(current.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, phrases]);

  return text;
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export const Home = () => {
  const typed = useTypewriter(profile.roles);

  const socials = [
    { href: profile.socials.github, icon: FaGithub, label: "GitHub" },
    { href: profile.socials.linkedin, icon: FaLinkedin, label: "LinkedIn" },
    { href: `mailto:${profile.email}`, icon: FaEnvelope, label: "Email" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-4 w-full">
        <div className="grid items-center gap-14 md:grid-cols-[1.25fr_1fr]">
          {/* Text */}
          <div className="text-center md:text-left">
            {profile.openToWork && (
              <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to opportunities
              </motion.div>
            )}

            <motion.h1 {...fadeUp(0.1)} className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
              Hi, I'm <span className="text-gradient">{profile.shortName}</span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} className="mt-5 font-mono text-lg sm:text-2xl text-gray-300 h-8">
              {typed}
              <span className="animate-blink text-accent-2">_</span>
            </motion.p>

            <motion.p {...fadeUp(0.3)} className="mt-6 max-w-xl mx-auto md:mx-0 text-base sm:text-lg leading-relaxed text-gray-400">
              {profile.tagline}
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="mt-9 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-ink transition hover:shadow-[0_0_30px_rgba(124,140,255,0.5)]"
              >
                View my work
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
              <a
                href={CV}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Download size={16} />
                Download CV
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.5)} className="mt-8 flex justify-center md:justify-start gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition hover:-translate-y-1 hover:border-accent/50 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-64 sm:w-80 lg:w-96"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-accent to-accent-2 opacity-60 blur-3xl" />
            <div className="relative rounded-[2.5rem] bg-gradient-to-br from-accent via-white/20 to-accent-2 p-[2px]">
              <img
                src={profilePic}
                alt={profile.name}
                className="aspect-[4/5] w-full rounded-[2.4rem] object-cover"
              />
            </div>

            <div className="animate-float absolute -bottom-6 -left-4 sm:-left-10 rounded-2xl border border-white/10 bg-panel/90 backdrop-blur-xl px-4 py-3 flex items-center gap-3 shadow-xl shadow-black/40">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/20 text-accent">
                <GraduationCap size={20} />
              </span>
              <div className="text-left">
                <p className="text-sm font-semibold text-white">{degree.classification}</p>
                <p className="text-xs text-gray-400">BSc CS · GPA {degree.gpa}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div {...fadeUp(0.6)} className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="card px-6 py-5 text-center md:text-left">
              <p className="text-3xl font-bold text-white">{s.value}</p>
              <p className="mt-1 text-sm text-gray-400">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
