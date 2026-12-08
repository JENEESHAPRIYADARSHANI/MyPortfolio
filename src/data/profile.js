// Single source of truth for portfolio content.
// Update this file to refresh the site — components read everything from here.

export const profile = {
  name: "Jeneesha Priyadarshani",
  shortName: "Jeneesha",
  roles: ["Backend Software Engineer", "Java & Spring Boot Developer", "Lab Instructor @ NSBM"],
  tagline:
    "First Class Honours Computer Science graduate. I build backend services with Java, Spring Boot and NestJS — authentication, payments, logging and REST APIs — and I teach Java and Spring Boot labs at NSBM. Keen to grow as a backend engineer in financial technology.",
  location: "Horana, Sri Lanka",
  phone: "+94 70 12 85 962",
  email: "jeneesha2010@gmail.com",
  languages: ["English", "Sinhala", "Tamil"],
  openToWork: true,
  socials: {
    github: "https://github.com/JENEESHAPRIYADARSHANI",
    linkedin: "https://www.linkedin.com/in/jeneesha-priyadarshani-40734a253",
    instagram: "https://www.instagram.com/jeneesha_priyadarshani/profilecard",
  },
};

export const degree = {
  title: "BSc (Hons) in Computer Science",
  university: "NSBM Green University",
  awardedBy: "National School of Business Management",
  classification: "First Class Honours",
  gpa: "3.84",
  credits: 120,
  completed: "11 November 2026",
  studentId: "26969",
  period: "Oct 2022 – Nov 2026",
  notes: "Four-year full-time programme in English, including an industrial training component.",
};

export const stats = [
  { value: "3.84", label: "Final GPA · First Class" },
  { value: "6 mo", label: "Software engineering internship" },
  { value: "100+", label: "Lab sessions taught" },
  { value: "94.9%", label: "FYP model accuracy" },
];

export const experience = [
  {
    role: "Lab Instructor",
    company: "NSBM Green University · Faculty of Computing",
    period: "Apr 2026 – Present",
    current: true,
    points: [
      "Created lab sheets and ran the full Java OOP lab series from start to end.",
      "Created lab sheets and ran Spring Boot labs for enterprise application development.",
      "Conducted 100+ lab sessions on Java, Spring Boot, data structures and algorithms, databases and Python.",
      "Took vivas and guided students to debug, test and solve problems in their code.",
      "Coordinated with lecturers and fellow lab instructors to plan and run sessions.",
    ],
    tech: ["Java", "Spring Boot", "DSA", "Databases", "Python"],
  },
  {
    role: "Software Engineer Intern (Remote)",
    company: "Yataura Pvt Ltd",
    period: "Oct 2025 – Mar 2026",
    points: [
      "Developed backend REST APIs using TypeScript, NestJS, PostgreSQL and MongoDB.",
      "Contributed to a shared backend service handling authentication (Keycloak) and payments (Stripe).",
      "Implemented Winston logging to improve application monitoring and debugging.",
      "Developed a Chrome Extension and a React web application integrated with backend APIs.",
      "Tested APIs and features before release in an Agile team using Git-based workflows.",
    ],
    tech: ["TypeScript", "NestJS", "PostgreSQL", "MongoDB", "Keycloak", "Stripe", "React"],
  },
];

export const education = [
  {
    school: "NSBM Green University",
    period: "Oct 2022 – Nov 2026",
    detail: "BSc (Hons) in Computer Science — First Class Honours, GPA 3.84.",
    highlight: true,
  },
  {
    school: "Taxila Central College",
    period: "2021",
    detail: "G.C.E. Advanced Level — Physical Science stream (B, C, C).",
  },
  {
    school: "Prajapathi Girls' College",
    period: "2018",
    detail: "G.C.E. Ordinary Level — 9 A passes.",
  },
];

export const skills = [
  {
    title: "Java & Backend",
    items: ["Java", "Spring Boot", "JSP", "Servlets", "JDBC", "REST APIs", "Microservices", "NestJS", "Node.js"],
  },
  { title: "Databases", items: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB"] },
  { title: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "C#", "C"] },
  { title: "Frontend & Mobile", items: ["React", "HTML", "CSS", "Tailwind CSS", "Flutter", "Firebase"] },
  {
    title: "Tools & Practices",
    items: ["Git", "Docker", "AWS", "Keycloak", "Agile / Scrum", "GitHub Copilot"],
  },
  {
    title: "Testing & Quality",
    items: ["API testing (Postman)", "Functional testing", "Debugging", "Winston logging"],
  },
  {
    title: "Core Computer Science",
    items: ["OOP", "Data Structures & Algorithms", "Database Design", "Software Engineering", "Deep Learning"],
  },
];

export const achievements = [
  {
    title: "4th place — Mini Hackathon Series 2",
    detail: "Organised by the NSBM IEEE Student Branch",
    year: "2023",
  },
  {
    title: "First Runner-Up — 9th Kalutara Chess Festival",
    detail: "Higher Education Sector",
    year: "2023",
  },
  {
    title: "Third Runner-Up — Western Province Chess Championship",
    detail: "Provincial chess championship",
    year: "2016",
  },
];
