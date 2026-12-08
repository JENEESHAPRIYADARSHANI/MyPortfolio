import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { SectionHeading } from "../SectionHeading";
import { degree } from "../../data/profile";
import image1 from "../../assets/3.png";
import image2 from "../../assets/1.png";
import image3 from "../../assets/2.png";
import image4 from "../../assets/4.png";
import image5 from "../../assets/5.png";

const results = [
  { id: "Y1S1", label: "Year 1 · Semester 1", imageSrc: image1 },
  { id: "Y1S2", label: "Year 1 · Semester 2", imageSrc: image2 },
  { id: "Y2S1", label: "Year 2 · Semester 1", imageSrc: image3 },
  { id: "Y2S2", label: "Year 2 · Semester 2", imageSrc: image4 },
  { id: "Y3S1", label: "Year 3 · Semester 1", imageSrc: image5 },
];

export const Accademics = () => {
  const [current, setCurrent] = useState(0);
  const go = (dir) => setCurrent((c) => (c + dir + results.length) % results.length);

  const facts = [
    { label: "Classification", value: degree.classification },
    { label: "Final GPA", value: degree.gpa },
    { label: "Credits", value: degree.credits },
    { label: "Completed", value: degree.completed },
  ];

  return (
    <section id="accademics" className="py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Academics"
            title="Graduated with First Class Honours"
            subtitle={`${degree.title} · ${degree.university}`}
          />

          {/* Degree highlight */}
          <div className="card relative overflow-hidden p-8 md:p-10">
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />
            <div className="relative grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
              <div className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-ink shadow-lg shadow-accent/30">
                <GraduationCap size={38} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip">
                    <Award size={14} /> {degree.classification}
                  </span>
                  <span className="chip">{degree.period}</span>
                </div>
                <h3 className="mt-4 text-2xl md:text-3xl font-bold text-white">
                  {degree.title}
                </h3>
                <p className="mt-2 text-gray-400">
                  {degree.university} — awarded by the {degree.awardedBy}. {degree.notes}
                </p>
              </div>
            </div>
            <div className="relative mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-wider text-gray-500">{f.label}</p>
                  <p className="mt-1 text-lg font-semibold text-white">{f.value}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* Semester results */}
        <RevealOnScroll className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-semibold text-white">Semester results</h3>
              <p className="text-sm text-gray-500">Student ID {degree.studentId}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {results.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                    current === i
                      ? "bg-white text-ink"
                      : "border border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  {r.id}
                </button>
              ))}
            </div>
          </div>

          <div className="card relative overflow-hidden p-3 sm:p-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-black/40">
              <AnimatePresence mode="wait">
                <motion.img
                  key={results[current].id}
                  src={results[current].imageSrc}
                  alt={`Results for ${results[current].label}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </AnimatePresence>
            </div>
            <div className="mt-3 flex items-center justify-between px-1">
              <p className="text-sm text-gray-400">{results[current].label}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label="Previous semester"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-gray-300 hover:bg-white/10"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Next semester"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-gray-300 hover:bg-white/10"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
