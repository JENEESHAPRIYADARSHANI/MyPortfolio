import { Trophy } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";
import { SectionHeading } from "../SectionHeading";
import { Education } from "../Education";
import { PersonalDetails } from "../Personaldetails";
import SkillsStack from "../SkillsStack";
import { achievements, skills } from "../../data/profile";

export const About = () => (
  <section id="about" className="py-28 px-4">
    <div className="max-w-6xl mx-auto">
      <RevealOnScroll>
        <SectionHeading
          eyebrow="About me"
          title="A little about who I am"
          subtitle="A First Class Honours Computer Science graduate who enjoys backend engineering — designing APIs, wiring up auth and payments, and making systems easy to debug. I'm used to agile teams, testing my code properly, and explaining things clearly."
        />
        <div className="grid gap-5 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Education />
          </div>
          <div className="lg:col-span-2">
            <PersonalDetails />
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {achievements.map((a) => (
            <div key={a.title} className="card card-hover flex gap-4 p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400/10 text-amber-300">
                <Trophy size={18} />
              </span>
              <div>
                <p className="font-semibold text-white leading-snug">{a.title}</p>
                <p className="mt-1 text-sm text-gray-400">
                  {a.detail} · {a.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll className="mt-24">
        <SectionHeading eyebrow="Toolbox" title="Skills & technologies" />
        <SkillsStack skills={skills} />
      </RevealOnScroll>
    </div>
  </section>
);

export default About;
