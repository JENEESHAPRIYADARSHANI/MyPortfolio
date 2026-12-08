import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { SectionHeading } from "../SectionHeading";

import linkedinLogo from "../../assets/linkedin.svg";
import microsoftLogo from "../../assets/microsoft.svg";
import UoMLogo from "../../assets/UoM.jpeg";
import hackerrankLogo from "../../assets/hackerrank.jpeg";
import soloLearnLogo from "../../assets/soloLearn.jpeg";
import simplilearnLogo from "../../assets/simplilearn.jpeg";
import pmiLogo from "../../assets/pmi.png";
import qasLogo from "../../assets/qas.jpeg";

const certifications = [
  {
    title: "NestJS for Beginners",
    issuer: "LinkedIn Learning · Jan 2026",
    logo: [linkedinLogo],
    keyAreas: ["NestJS", "Backend"],
  },
  {
    title: "Learn MongoDB",
    issuer: "LinkedIn Learning · Jan 2026",
    logo: [linkedinLogo],
    keyAreas: ["MongoDB", "Databases"],
  },
  {
    title: "What is Generative AI?",
    issuer: "LinkedIn Learning · Jul 2025",
    logo: [linkedinLogo],
    keyAreas: ["Generative AI"],
  },
  {
    title: "Career Essentials in Software Development",
    issuer: "Microsoft & LinkedIn",
    logo: [microsoftLogo, linkedinLogo],
    keyAreas: ["Programming", "Software Development"],
    link: "https://www.linkedin.com/learning/certificates/b8e3e14b794855e7136e94f3309c91dc1a36d7101bb835dd48bf0f221472ef25?trk=share_certificate",
  },
  {
    title: "Introduction to Career Skills in Software Development",
    issuer: "LinkedIn Learning",
    logo: [linkedinLogo],
    keyAreas: ["Software Development", "Career Skills"],
    link: "https://www.linkedin.com/learning/certificates/07133637911608b2f2073e7ab6b18bac360ba7e649b9bf49f9cf714c21113d33?trk=share_certificate",
  },
  {
    title: "Programming Foundations: Fundamentals",
    issuer: "LinkedIn Learning",
    logo: [linkedinLogo],
    keyAreas: ["Programming"],
    link: "https://www.linkedin.com/learning/certificates/6ca536ac0ecb3188edecc6a48d69c1f170054abc5a09d75a2f4933b2b18c091f?trk=share_certificate",
  },
  {
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    logo: [UoMLogo],
    keyAreas: ["Python"],
    link: "https://open.uom.lk/lms/mod/customcert/view.php?id=675&downloadown=1",
  },
  {
    title: "Web Design for Beginners",
    issuer: "University of Moratuwa",
    logo: [UoMLogo],
    keyAreas: ["Web Design"],
    link: "https://open.uom.lk/lms/mod/customcert/view.php?id=697&downloadown=1",
  },
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    logo: [hackerrankLogo],
    keyAreas: ["Java"],
    link: "https://www.hackerrank.com/certificates/6632a105475a",
  },
  {
    title: "Introduction to JavaScript",
    issuer: "SoloLearn",
    logo: [soloLearnLogo],
    keyAreas: ["JavaScript"],
    link: "https://www.sololearn.com/certificates/CC-T0XG2U2C",
  },
  {
    title: "ReactJS for Beginners",
    issuer: "Simplilearn",
    logo: [simplilearnLogo],
    keyAreas: ["React"],
    link: "https://simpli-web.app.link/e/Vls34wuEIRb",
  },
  {
    title: "Project Management Foundations",
    issuer: "LinkedIn Learning",
    logo: [linkedinLogo],
    keyAreas: ["Project Management"],
    link: "https://www.linkedin.com/learning/certificates/e137a0316612816a780b18a8f8788db7702135089d65f74c3047b36198c2cf63?trk=share_certificate",
  },
  {
    title: "Project Management Foundations",
    issuer: "LinkedIn Learning · QAS",
    logo: [linkedinLogo, qasLogo],
    keyAreas: ["Project Management"],
    link: "https://www.linkedin.com/learning/certificates/1058ea8d67cacf33d7c39ad7ed53e960bd5178004248b53697f6dd8cbcb71d6f?trk=share_certificate",
  },
  {
    title: "Project Management Foundations",
    issuer: "LinkedIn Learning · PMI",
    logo: [linkedinLogo, pmiLogo],
    keyAreas: ["Project Management"],
    link: "https://www.linkedin.com/learning/certificates/8da731c3b255b80a708851f43d6c5452e9898cb9634ecd1e6264cb60f3b68db3?trk=share_certificate",
  },
];

const INITIAL = 6;

export const Certificate = () => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? certifications : certifications.slice(0, INITIAL);

  return (
    <section id="certificate" className="py-28 px-4">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Certifications"
            title="Always learning"
            subtitle="Courses and certifications I've completed alongside my degree."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((cert) => {
              const Wrapper = cert.link ? "a" : "div";
              const linkProps = cert.link
                ? { href: cert.link, target: "_blank", rel: "noopener noreferrer" }
                : {};
              return (
              <Wrapper
                key={cert.title + cert.issuer}
                {...linkProps}
                className="card card-hover group flex flex-col p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex -space-x-2">
                    {cert.logo.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt=""
                        className="h-11 w-11 rounded-xl border-2 border-panel bg-white object-contain p-1"
                      />
                    ))}
                  </div>
                  {cert.link && (
                    <ArrowUpRight
                      size={18}
                      className="text-gray-500 transition group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  )}
                </div>
                <h3 className="mt-5 text-base font-semibold text-white leading-snug">{cert.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{cert.issuer}</p>
                <div className="mt-auto pt-5 flex flex-wrap gap-2">
                  {cert.keyAreas.map((a) => (
                    <span key={a} className="chip">{a}</span>
                  ))}
                </div>
              </Wrapper>
              );
            })}
          </div>

          {certifications.length > INITIAL && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setShowAll((s) => !s)}
                className="rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                {showAll ? "Show less" : `Show all ${certifications.length}`}
              </button>
            </div>
          )}
        </RevealOnScroll>
      </div>
    </section>
  );
};
