import { ArrowRight, X } from "lucide-react";
import { navLinks } from "./navLinks";
import { Logo } from "./Navbar";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => (
  <div
    className={`fixed inset-0 z-[60] bg-bg transition-opacity duration-200 lg:hidden ${
      menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
    }`}
  >
    <div className="flex h-16 items-center justify-between border-b border-line px-5">
      <Logo />
      <button onClick={() => setMenuOpen(false)} className="p-2 -mr-2 text-fg" aria-label="Close menu">
        <X size={22} />
      </button>
    </div>
    <nav className="px-5 py-4">
      {navLinks.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          onClick={() => setMenuOpen(false)}
          className="block border-b border-line py-4 font-display text-xl text-fg"
        >
          {label}
        </a>
      ))}
      <a
        href="#contact"
        onClick={() => setMenuOpen(false)}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 font-semibold text-white"
      >
        Let's talk <ArrowRight size={16} />
      </a>
    </nav>
  </div>
);
