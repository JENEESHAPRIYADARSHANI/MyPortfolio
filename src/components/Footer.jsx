import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";

export const Footer = () => {
  const links = [
    { href: profile.socials.github, icon: FaGithub, label: "GitHub" },
    { href: profile.socials.linkedin, icon: FaLinkedin, label: "LinkedIn" },
    { href: profile.socials.instagram, icon: FaInstagram, label: "Instagram" },
  ];

  return (
    <footer className="border-t border-white/10 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
        </p>
        <div className="flex gap-3">
          {links.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-gray-400 transition hover:border-accent/50 hover:text-white"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
