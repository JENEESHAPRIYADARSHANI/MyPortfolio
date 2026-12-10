// Single source of truth for portfolio content.
// Update this file to refresh the site. Sections read everything from here.

import hasthaLogo from "../assets/hastha.png";
import ovinrayLogo from "../assets/logo.png";
import quickplateImg from "../assets/quickplate.jpg";
import portfolioImg from "../assets/portfolio-cover.png";

export const profile = {
  name: "Jeneesha Priyadarshani",
  firstName: "Jeneesha",
  headline: "Backend Software Engineer & Lab Instructor",
  intro:
    "First Class Honours Computer Science graduate with a GPA of 3.84. I build backend services with Java, Spring Boot and NestJS, teach Java and Spring Boot labs at NSBM Green University, and research real-time sign language recognition.",
  availability: "Open to engineering & teaching roles",
  location: "Horana, Sri Lanka",
  phone: "+94 70 12 85 962",
  email: "jeneesha2010@gmail.com",
  languages: ["English", "Sinhala", "Tamil"],
  socials: {
    github: "https://github.com/JENEESHAPRIYADARSHANI",
    linkedin: "https://www.linkedin.com/in/jeneesha-priyadarshani-40734a253/",
  },
  bio: [
    "I graduated from NSBM Green University with a BSc (Hons) in Computer Science, First Class Honours and a GPA of 3.84. My engineering focus is the backend: designing REST APIs, building services with Java, Spring Boot and NestJS, and getting authentication, payments and logging right.",
    "As a Lab Instructor I've run 100+ lab sessions across seven modules, written lab sheets for the full Java and Spring Boot series, and guided students to debug and solve problems on their own. My final-year research on Sinhala Sign Language recognition has been presented at NSRIT and accepted at ICCMM.",
  ],
};

export const services = [
  {
    icon: "server",
    title: "Backend Engineering",
    text: "REST APIs and microservices with Java, Spring Boot and NestJS, including authentication with Keycloak, payments with Stripe, logging and relational or document databases.",
  },
  {
    icon: "teach",
    title: "Teaching & Mentoring",
    text: "Lab instruction across Java, Spring Boot, Python, web development, databases and data structures: lab sheets, vivas and helping students solve problems independently.",
  },
  {
    icon: "research",
    title: "Applied Research",
    text: "Deep learning for accessibility: a real-time Sinhala Sign Language recognition system using a BiGRU model on MediaPipe landmarks, reaching 94.90% accuracy.",
  },
];

export const experience = [
  {
    role: "Lab Instructor",
    company: "NSBM Green University · Faculty of Computing",
    period: "Apr 2026 – Present",
    current: true,
    points: [
      "Conducted 100+ lab sessions across seven modules covering Java, Spring Boot, Python, web development, databases and data structures.",
      "Created lab sheets for and completed the full Java programming lab series; created and conducted the Spring Boot labs.",
      "Took vivas, invigilated mid-term and in-class tests, and guided students to debug and solve problems on their own.",
      "Serve on the ICACT editorial committee, checking camera-ready papers for format compliance.",
    ],
    tech: ["Java", "Spring Boot", "Python", "Web Development", "Databases", "DSA"],
  },
  {
    role: "Software Engineer Intern (Remote)",
    company: "Yataura Pvt Ltd",
    period: "Oct 2025 – Mar 2026",
    points: [
      "Developed backend REST APIs and microservices using TypeScript, NestJS, PostgreSQL, MongoDB and MySQL.",
      "Contributed to a shared backend service handling authentication (Keycloak) and payments (Stripe).",
      "Implemented Winston logging to improve monitoring and debugging.",
      "Built a Chrome extension and a React web application integrated with backend APIs, and tested features before release in an Agile team.",
    ],
    tech: ["TypeScript", "NestJS", "React", "PostgreSQL", "MongoDB", "MySQL", "Keycloak", "Stripe"],
  },
];

export const research = {
  title:
    "Hastha: A Real-Time Sinhala Sign Language Recognition for Secure Video Conferencing Using Deep Learning",
  summary:
    "A desktop system that recognises Sinhala Sign Language in real time and turns signs into live text subtitles during video calls, helping Deaf students communicate with hearing teachers. A BiGRU model trained on MediaPipe landmarks reaches 94.90% accuracy, with analysis on unseen signers to find where it needs improvement.",
  milestones: [
    { label: "NSRIT", detail: "Abstract published and poster presented" },
    { label: "ICCMM", detail: "Paper accepted" },
    { label: "SCICS 2026", detail: "Full paper submitted" },
  ],
  tech: ["Python", "TensorFlow", "Keras", "MediaPipe", "BiGRU"],
};

const gh = (repo) => `https://github.com/JENEESHAPRIYADARSHANI/${repo}`;

export const projects = [
  {
    title: "Hastha",
    image: hasthaLogo,
    imageFit: "contain",
    category: "Research · Deep Learning",
    tech: ["Python", "TensorFlow", "MediaPipe"],
    text: "Final-year project: real-time Sinhala Sign Language recognition with live subtitles in video calls. 94.90% accuracy.",
    featured: true,
  },
  {
    title: "Enterprise Microservices",
    art: "microservices",
    category: "Backend · Microservices",
    tech: ["Spring Boot", "Keycloak", "Docker", "AWS"],
    text: "Spring Boot microservices for a bag manufacturer, secured with Keycloak and deployed as independent Docker services on AWS.",
    github: gh("Bag-Inventory-Management-System/tree/main/Backend/inventory-service"),
    featured: true,
  },
  {
    title: "Elegance Clothing",
    art: "clothing",
    category: "Full-stack · Java",
    tech: ["Java", "JSP", "Servlets", "JDBC", "MySQL"],
    text: "Enterprise web store with user authentication, inventory and order management, and dynamic product listings.",
    github: gh("ProjectElegance"),
    featured: true,
  },
  {
    title: "StarBag Database System",
    art: "database",
    category: "Databases · Dashboard",
    tech: ["SQL", "SSMS", "PHP", "Chart.js"],
    text: "Inventory dashboard built on triggers, procedures, functions and views, with low-stock alerts and Chart.js sales insights.",
    github: "https://github.com/hiran00/starbag_dashboard",
    featured: true,
  },
  {
    title: "Ovinray Hotel Management",
    image: ovinrayLogo,
    imageFit: "contain",
    category: "Web · Team Lead",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    text: "Hotel booking platform with authentication, real-time room availability, email confirmations and protection against double bookings.",
    github: gh("room-reservation-system"),
    featured: true,
  },
  {
    title: "SA Auction System",
    art: "auction",
    category: "Web · ASP.NET Core",
    tech: ["ASP.NET Core", "EF Core", "Razor", "SQL Server"],
    text: "MVC auction platform with Google login, item bidding, and secure listing, cart and checkout management.",
    github: gh("Auction-System"),
    featured: true,
  },
  {
    title: "Alert Aid",
    art: "alert",
    category: "Mobile · Flutter",
    tech: ["Flutter", "Dart", "Firebase", "Dialogflow"],
    text: "Disaster-response app with real-time area alerts, incident reporting and an emergency-information chatbot.",
    github: "https://github.com/hiran00/alert_aid_app",
  },
  {
    title: "QuickPlate Food Delivery",
    image: quickplateImg,
    category: "Web · Real-time",
    tech: ["PHP", "MySQL", "JavaScript"],
    text: "Food delivery system where I built real-time order tracking with dynamic status updates and secure sessions.",
    github: "https://github.com/JMAdikari/SF-CourseWork",
  },
  {
    title: "Dijkstra Maze Game",
    art: "maze",
    category: "Algorithms",
    tech: ["Python", "JavaScript", "HTML/CSS"],
    text: "A maze game that visualises graph traversal and shortest-path finding with Dijkstra's algorithm.",
    github: gh("dijkstra-algorithm"),
  },
  {
    title: "This Portfolio",
    image: portfolioImg,
    category: "Frontend · React",
    tech: ["React", "Tailwind CSS", "Vite"],
    text: "A responsive single-page portfolio with light and dark themes, driven by one content file.",
    github: gh("MyPortfolio"),
  },
];

export const stack = [
  "Java", "Spring Boot", "NestJS", "TypeScript", "Python", "C#", "ASP.NET Core", "PHP",
  "React", "Flutter", "PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Firebase",
  "Docker", "AWS", "Keycloak", "Git", "Postman",
];

export const degree = {
  title: "BSc (Hons) in Computer Science",
  university: "NSBM Green University",
  classification: "First Class Honours",
  gpa: "3.84",
  credits: 120,
  completed: "11 Nov 2026",
  conferred: "1 Dec 2026",
  period: "2022 – 2026",
  studentId: "26969",
};

// Module results from the official academic transcript.
// [code, module, grade, credits]. * = does not count towards the award GPA.
export const transcript = [
  {
    year: "Year 1",
    modules: [
      ["CN 101.3", "Data Communications and Networks", "A-", 3],
      ["CS 101.3", "Introduction to Computer Science", "A", 3],
      ["CS 102.3", "Programming in C", "A+", 3],
      ["CS 103.2", "Personal Development", "B-", 2],
      ["CS 104.3", "Computer Architecture", "A-", 3],
      ["CS 105.3", "Database Management Systems", "A+", 3],
      ["CS 106.3", "Algorithms and Data Structures", "A", 3],
      ["EL 101.1", "Academic Writing and Communication", "A-", 1],
      ["MA 101.3", "Mathematics for Computing", "A", 3],
      ["MGT 1104", "Introduction to Sustainability Development*", "A", 3],
      ["SE 101.3", "Object Oriented Programming with Java", "A+", 3],
      ["SE 102.3", "Web Based Application Development", "A", 3],
    ],
  },
  {
    year: "Year 2",
    modules: [
      ["CN 201.3", "Computer Networks", "A", 3],
      ["CS 201.3", "Operating Systems", "A-", 3],
      ["CS 202.3", "Systems Fundamentals", "A", 3],
      ["CS 203.3", "Algorithms and Complexity", "A+", 3],
      ["MA 201.3", "Statistics for Computing", "B+", 3],
      ["SE 201.3", "Systems Analysis and Design", "A", 3],
      ["SE 202.3", "Introduction to Software Engineering", "A-", 3],
      ["SE 204.3", "Development of Enterprise Applications I", "A", 3],
      ["SE 205.3", "Software Architecture", "A", 3],
      ["SE 206.3", "Human Computer Interaction", "B", 3],
    ],
  },
  {
    year: "Year 3",
    modules: [
      ["CS 302.3", "Cryptography", "A-", 3],
      ["CS 303.3", "Computational Theory", "A-", 3],
      ["CS 304.3", "Advanced Database Management Systems", "A", 3],
      ["CS 305.3", "Programming Languages and Compiler Design", "B+", 3],
      ["CS 306.3", "Information Assurance and Security", "A-", 3],
      ["IS 303.2", "Research Methodology", "B+", 2],
      ["MA 301.3", "Advanced Mathematics for Computing", "A+", 3],
      ["SE 303.3", "Mobile Application Development", "A", 3],
      ["SE 305.4", "Internship", "A", 4],
      ["SE 307.3", "Social Issues and Professional Practice", "A+", 3],
    ],
  },
  {
    year: "Year 4",
    modules: [
      ["BS 402.3", "Entrepreneurship", "A", 3],
      ["CS 401.6", "CS Honours Award Project", "A", 6],
      ["CS 402.3", "Computer Graphics and Visualization", "A", 3],
      ["CS 403.3", "Artificial Intelligence", "A", 3],
      ["CS 404.3", "Parallel and Distributed Computing", "A-", 3],
      ["CS 405.3", "Data Warehousing and Data Mining", "A", 3],
      ["CS 408.3", "Embedded Systems", "A", 3],
      ["SE 402.3", "Development of Enterprise Applications II", "A+", 3],
      ["SE 404.3", "Agent Based Systems", "A-", 3],
    ],
  },
];

export const education = [
  {
    school: "NSBM Green University",
    period: "2022 – 2026",
    detail: "BSc (Hons) in Computer Science, First Class Honours, GPA 3.84.",
  },
  {
    school: "Taxila Central College",
    period: "2021",
    detail: "G.C.E. Advanced Level, Physical Science: B, C, C (first attempt).",
  },
  {
    school: "Prajapathi Girls' College",
    period: "2018",
    detail: "G.C.E. Ordinary Level: 9 A passes.",
  },
];

export const achievements = [
  { title: "4th place, Mini Hackathon Series 2", detail: "NSBM IEEE Student Branch", year: "2023" },
  { title: "First Runner-Up, 9th Kalutara Chess Festival", detail: "Represented NSBM, Higher Education Sector", year: "2023" },
  { title: "Third Runner-Up, Western Province Chess Championship", detail: "Provincial championship", year: "2016" },
];

const li = (id) => `https://www.linkedin.com/learning/certificates/${id}?trk=share_certificate`;

export const certifications = [
  { title: "NestJS for Beginners", issuer: "LinkedIn Learning", date: "Jan 2026" },
  { title: "Learn MongoDB", issuer: "LinkedIn Learning", date: "Jan 2026" },
  { title: "What is Generative AI?", issuer: "LinkedIn Learning", date: "Jul 2025" },
  { title: "ReactJS for Beginners", issuer: "Simplilearn", date: "Feb 2025", link: "https://simpli-web.app.link/e/Vls34wuEIRb" },
  { title: "Career Essentials in Software Development", issuer: "Microsoft & LinkedIn", date: "Jan 2025", link: li("b8e3e14b794855e7136e94f3309c91dc1a36d7101bb835dd48bf0f221472ef25") },
  { title: "Web Design for Beginners", issuer: "University of Moratuwa", date: "Sep 2024", link: "https://open.uom.lk/lms/mod/customcert/view.php?id=697&downloadown=1" },
  { title: "Python for Beginners", issuer: "University of Moratuwa", date: "Sep 2024", link: "https://open.uom.lk/lms/mod/customcert/view.php?id=675&downloadown=1" },
  { title: "Project Management Foundations", issuer: "LinkedIn Learning · PMI & QAS accredited", date: "Jan 2024", link: li("e137a0316612816a780b18a8f8788db7702135089d65f74c3047b36198c2cf63") },
  { title: "Programming Foundations: Fundamentals", issuer: "LinkedIn Learning", link: li("6ca536ac0ecb3188edecc6a48d69c1f170054abc5a09d75a2f4933b2b18c091f") },
  { title: "Java (Basic)", issuer: "HackerRank", link: "https://www.hackerrank.com/certificates/6632a105475a" },
];
