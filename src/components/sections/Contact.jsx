import { useState } from "react";
import emailjs from "emailjs-com";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { RevealOnScroll } from "../RevealOnScroll";
import { Section } from "../SectionHeading";
import { profile } from "../../data/profile";

const inputClass =
  "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-fg placeholder:text-subtle transition focus:border-accent focus:outline-none";

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorDetail, setErrorDetail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_PUBLIC_KEY
      )
      .then(() => {
        setStatus("sent");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        const detail = error?.text || error?.message || String(error);
        console.error("EmailJS error:", error?.status, detail);
        setErrorDetail(error?.status ? `${error.status}: ${detail}` : detail);
        setStatus("error");
      });
  };

  const update = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  return (
    <Section id="contact">
      <RevealOnScroll>
        <div className="panel grid gap-12 p-7 md:p-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">Get in touch</p>
            <h2 className="mt-3 text-3xl font-semibold text-fg sm:text-4xl">Let's work together</h2>
            <p className="mt-4 leading-relaxed text-muted">
              I'm open to backend software engineering roles and teaching or research positions.
              Send me a message, or reach me directly.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 block font-display text-xl font-semibold text-fg hover:text-accent-text"
            >
              {profile.email}
            </a>
            <p className="mt-1 text-muted">{profile.phone}</p>
            <div className="mt-6 flex gap-3">
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent">
                <FaLinkedin size={18} />
              </a>
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent">
                <FaGithub size={18} />
              </a>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-muted">
                Name
                <input type="text" name="from_name" required value={formData.name} onChange={update("name")} className={`mt-1.5 ${inputClass}`} />
              </label>
              <label className="block text-sm text-muted">
                Email
                <input type="email" name="from_email" required value={formData.email} onChange={update("email")} className={`mt-1.5 ${inputClass}`} />
              </label>
            </div>
            <label className="block text-sm text-muted">
              Message
              <textarea name="message" required rows={6} value={formData.message} onChange={update("message")} className={`mt-1.5 ${inputClass}`} />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"} <ArrowRight size={16} />
              </button>
              {status === "sent" && <p className="text-sm text-emerald-500">Thanks, your message has been sent.</p>}
              {status === "error" && (
                <p className="text-sm text-red-500">
                  Something went wrong. Please email me directly.
                  {import.meta.env.DEV && errorDetail && (
                    <span className="mt-1 block text-xs opacity-80">Details: {errorDetail}</span>
                  )}
                </p>
              )}
            </div>
          </form>
        </div>
      </RevealOnScroll>
    </Section>
  );
};
