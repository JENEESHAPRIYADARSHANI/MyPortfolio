import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { navLinks } from "./navLinks";

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div
          className={`flex items-center justify-between rounded-full px-5 h-14 transition-all duration-300 ${
            scrolled
              ? "bg-panel/70 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/30"
              : "border border-transparent"
          }`}
        >
          <a href="#home" className="flex items-center gap-2 font-semibold text-white">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-sm font-bold text-ink">
              J
            </span>
            <span className="tracking-tight">Jeneesha</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  active === href
                    ? "text-white bg-white/10"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {label}
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-white p-2 -mr-2"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </nav>
  );
};
