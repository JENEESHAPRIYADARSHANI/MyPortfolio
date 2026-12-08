import { RevealOnScroll } from "../RevealOnScroll";
import { SectionHeading } from "../SectionHeading";
import { Education } from "../Education";
import { PersonalDetails } from "../Personaldetails";
import SkillsStack from "../SkillsStack";

import htmlImage from "../../assets/html.svg";
import cssImage from "../../assets/css.png";
import jsImage from "../../assets/js.svg";
import reactImage from "../../assets/react.svg";
import tailwindImage from "../../assets/tailwind.svg";
import phpImage from "../../assets/php.svg";
import javaImage from "../../assets/java.svg";
import cSharpImage from "../../assets/cSharp.svg";
import pythonImage from "../../assets/python.svg";
import aspCoreImage from "../../assets/aspCore.png";
import mysqlImage from "../../assets/mySql.jpeg";

const skills = [
  {
    id: 1,
    title: "Frontend",
    skills: [
      { name: "HTML", image: htmlImage },
      { name: "CSS", image: cssImage },
      { name: "JavaScript", image: jsImage },
      { name: "React", image: reactImage },
      { name: "Tailwind CSS", image: tailwindImage },
    ],
  },
  {
    id: 2,
    title: "Backend & Languages",
    skills: [
      { name: "PHP", image: phpImage },
      { name: "Java", image: javaImage },
      { name: "C#", image: cSharpImage },
      { name: "Python", image: pythonImage },
    ],
  },
  {
    id: 3,
    title: "Frameworks",
    skills: [{ name: "ASP.NET Core", image: aspCoreImage }],
  },
  {
    id: 4,
    title: "Database",
    skills: [{ name: "MySQL", image: mysqlImage }],
  },
];

export const About = () => (
  <section id="about" className="py-28 px-4">
    <div className="max-w-6xl mx-auto">
      <RevealOnScroll>
        <SectionHeading
          eyebrow="About me"
          title="A little about who I am"
          subtitle="Freshly graduated with First Class Honours in Computer Science, I enjoy turning ideas into well-structured, user-friendly software across the full stack."
        />
        <div className="grid gap-5 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Education />
          </div>
          <div className="lg:col-span-2">
            <PersonalDetails />
          </div>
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
