import { profile } from "../data/profile";
import { Logo } from "./Navbar";

export const Footer = () => (
  <footer className="border-t border-line px-5">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 py-10 text-sm text-muted sm:flex-row">
      <div className="flex items-center gap-4">
        <Logo />
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </div>
      <div className="flex gap-6">
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">GitHub</a>
        <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn</a>
        <a href={`mailto:${profile.email}`} className="hover:text-fg">Email</a>
      </div>
    </div>
  </footer>
);
