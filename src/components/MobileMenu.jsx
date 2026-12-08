import { X } from "lucide-react";
import { navLinks } from "./navLinks";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  return (
    <div
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-ink/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
        menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <button
        onClick={() => setMenuOpen(false)}
        className="absolute top-6 right-6 text-white p-2"
        aria-label="Close menu"
      >
        <X size={26} />
      </button>

      {navLinks.map(({ href, label }, i) => (
        <a
          key={href}
          href={href}
          onClick={() => setMenuOpen(false)}
          style={{ transitionDelay: menuOpen ? `${i * 50}ms` : "0ms" }}
          className={`my-3 text-3xl font-semibold text-white transition-all duration-300 hover:text-accent ${
            menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {label}
        </a>
      ))}
    </div>
  );
};
