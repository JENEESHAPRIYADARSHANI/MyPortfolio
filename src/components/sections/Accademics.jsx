import { useState } from "react";
import { FileText, Trophy } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { Section, SectionHeading } from "../SectionHeading";
import { achievements, degree, education, transcript } from "../../data/profile";
import transcriptPdf from "../../assets/Jeneesha_Priyadarshani_Transcript.pdf";
import certificatePdf from "../../assets/Jeneesha_Priyadarshani_Degree_Certificate.pdf";

const documents = [
  { label: "Academic transcript", file: transcriptPdf },
  { label: "Degree certificate", file: certificatePdf },
];

const gradeStyle = (g) =>
  g.startsWith("A") ? "bg-accent-soft text-accent-text" : "border border-line text-muted";

const allModules = transcript.flatMap((y) => y.modules);
const topGrades = allModules.filter(([, , g]) => g === "A" || g === "A+").length;

export const Accademics = () => {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(0);

  const facts = [
    { label: "Classification", value: degree.classification },
    { label: "Final GPA", value: `${degree.gpa} / 4.00` },
    { label: "Credits", value: degree.credits },
    { label: "Conferred", value: degree.conferred },
  ];

  return (
    <Section id="education">
      <RevealOnScroll>
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <article className="panel p-7 md:p-9">
            <p className="text-xs font-medium uppercase tracking-wider text-accent-text">{degree.period}</p>
            <h3 className="mt-3 text-2xl font-semibold text-fg">{degree.title}</h3>
            <p className="mt-1 text-muted">{degree.university}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs uppercase tracking-wider text-subtle">{f.label}</dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted">
              A or A+ in {topGrades} of {allModules.length} modules.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
              >
                {open ? "Hide module results" : "View module results"}
              </button>
              {documents.map((d) => (
                <a
                  key={d.label}
                  href={d.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-fg transition hover:border-accent"
                >
                  <FileText size={15} /> {d.label}
                </a>
              ))}
            </div>
          </article>

          <article className="panel p-7 md:p-9">
            <h3 className="text-lg font-semibold text-fg">Education timeline</h3>
            <ol className="mt-6 space-y-6 border-l border-line pl-6">
              {education.map((e) => (
                <li key={e.school} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface" />
                  <p className="text-xs text-subtle">{e.period}</p>
                  <p className="mt-0.5 font-medium text-fg">{e.school}</p>
                  <p className="text-sm text-muted">{e.detail}</p>
                </li>
              ))}
            </ol>
          </article>
        </div>

        {open && (
          <div className="panel mt-5 p-5 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted">Module results from the official transcript</p>
              <div className="flex flex-wrap gap-1.5">
                {transcript.map((y, i) => (
                  <button
                    key={y.year}
                    onClick={() => setYear(i)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      year === i ? "bg-brand text-white" : "border border-line text-muted hover:text-fg"
                    }`}
                  >
                    {y.year}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-xs uppercase tracking-wider text-subtle">
                    <th className="py-3 pr-4 font-medium">Code</th>
                    <th className="py-3 pr-4 font-medium">Module</th>
                    <th className="py-3 pr-4 text-center font-medium">Credits</th>
                    <th className="py-3 text-right font-medium">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {transcript[year].modules.map(([code, name, grade, credits]) => (
                    <tr key={code} className="border-b border-line last:border-0">
                      <td className="whitespace-nowrap py-3 pr-4 text-subtle">{code}</td>
                      <td className="py-3 pr-4 text-fg">{name}</td>
                      <td className="py-3 pr-4 text-center text-muted">{credits}</td>
                      <td className="py-3 text-right">
                        <span className={`inline-block min-w-9 rounded-full px-2.5 py-0.5 text-center text-xs font-semibold ${gradeStyle(grade)}`}>
                          {grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-subtle">* Compulsory module that does not count towards the award classification.</p>
          </div>
        )}

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {achievements.map((a) => (
            <article key={a.title} className="panel panel-hover flex gap-4 p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <Trophy size={18} />
              </span>
              <div>
                <p className="font-medium leading-snug text-fg">{a.title}</p>
                <p className="mt-1 text-sm text-muted">{a.detail} · {a.year}</p>
              </div>
            </article>
          ))}
        </div>
      </RevealOnScroll>
    </Section>
  );
};
