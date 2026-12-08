import { useState } from "react";
import emailjs from "emailjs-com";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { SectionHeading } from "../SectionHeading";
import { profile } from "../../data/profile";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-gray-500 transition focus:outline-none focus:border-accent focus:bg-accent/5";

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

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
        console.error("Error:", error?.text);
        setStatus("error");
      });
  };

  const info = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: profile.location },
  ];

  return (
    <section id="contact" className="py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Contact"
            title="Let's work together"
            subtitle="I'm open to backend software engineering roles, especially in financial technology. Drop me a message and I'll get back to you."
          />
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="card p-7 lg:col-span-2 flex flex-col gap-5">
              {info.map(({ icon: Icon, label, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                    <Icon size={18} />
                  </span>
                  {href ? (
                    <a href={href} className="text-gray-200 hover:text-white break-all">{label}</a>
                  ) : (
                    <span className="text-gray-200">{label}</span>
                  )}
                </div>
              ))}
            </div>

            <form className="card p-7 lg:col-span-3 space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="from_name"
                  required
                  value={formData.name}
                  className={inputClass}
                  placeholder="Your name"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  type="email"
                  name="from_email"
                  required
                  value={formData.email}
                  className={inputClass}
                  placeholder="you@example.com"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                className={inputClass}
                placeholder="Your message..."
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-ink transition hover:shadow-[0_0_30px_rgba(124,140,255,0.45)] disabled:opacity-60"
              >
                <Send size={16} />
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
              {status === "sent" && (
                <p className="text-sm text-emerald-400">Thanks! Your message has been sent.</p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </form>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
