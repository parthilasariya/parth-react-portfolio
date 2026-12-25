// All the words on the site live here. Work history follows the LinkedIn profile.

export const site = {
  name: "Parth Ilasariya",
  url: "https://parthilasariya.me",
  title: "Parth Ilasariya, full-stack web developer",
  description:
    "Full-stack web developer. I turn complicated back-office processes into simple web apps with PHP, Laravel, Python and MySQL. Building toward AI engineering.",
  linkedin: "https://www.linkedin.com/in/parth-ilasariya/",
  github: "https://github.com/parthilasariya",
};

export const email = "parthilasariya3@gmail.com";

export type Ticket = {
  title: string;
  status: "Completed" | "In progress";
  rows: { term: string; detail: string }[];
};

export const tickets: Ticket[] = [
  {
    title: "Checklist Tool",
    status: "Completed",
    rows: [
      {
        term: "What it is",
        detail:
          "An app that guides agents step by step through each workflow, built with a team.",
      },
      {
        term: "What I did",
        detail:
          "Helped develop the conditional logic behind each step, plus a self-serve admin panel where teams can update templates and business rules themselves.",
      },
      {
        term: "Result",
        detail: "Average handle time went down 30% and repeat rate went down 45%.",
      },
    ],
  },
  {
    title: "Issue Management System",
    status: "Completed",
    rows: [
      {
        term: "What it is",
        detail:
          "A legacy app, rebuilt into one central place to log, track and resolve operational issues.",
      },
      {
        term: "What I did",
        detail:
          "Added role-based access, automated notifications and scheduled email reminders, working with product owners and cross-functional teams.",
      },
      {
        term: "Result",
        detail: "Helped raise back-office productivity by 70%.",
      },
    ],
  },
  {
    title: "Application Migration",
    status: "In progress",
    rows: [
      {
        term: "What it is",
        detail: "A major migration that moves a legacy application to a modern web application.",
      },
      {
        term: "What I’m doing",
        detail: "Contributing to the move and helping modernize the old code and its database.",
      },
    ],
  },
];

export const experience = [
  {
    company: "Rogers Communications",
    roles: [
      {
        title: "Full Stack Web Application Developer",
        dates: "Sep 2025 – Present",
        place: "Moncton, NB",
        points: [
          "Build internal web apps that help back-office teams work faster and more accurately.",
        ],
      },
      {
        title: "Technical Support Specialist",
        dates: "Oct 2024 – Sep 2025",
        place: "Moncton, NB",
        points: [
          "Provided remote technical support to residential and business customers.",
          "Escalated complex incidents to support teams.",
        ],
      },
      {
        title: "Technical Support Specialist",
        dates: "Apr 2023 – Sep 2024",
        place: "Toronto, ON",
        points: [
          "Resolved 90% of technical issues on first contact, reducing repeat support tickets by 25%.",
          "Kept technician dispatches under 14%, one of the lowest rates in the department.",
          "Taught customers how to use their services, reducing support calls by an estimated 15%.",
        ],
      },
    ],
  },
  {
    company: "SDImktg",
    roles: [
      {
        title: "Sales Ambassador",
        dates: "Jan 2022 – Apr 2023",
        place: "Toronto, ON",
        points: [
          "Kept customer satisfaction above 95%, promoting PC Financial and Neo Financial products in person.",
          "Improved sales performance by 20% through training and coaching.",
        ],
      },
    ],
  },
];

export const skills = [
  { group: "Main skills", items: ["PHP", "Laravel", "Python", "MySQL", "APIs"] },
  { group: "Also used", items: ["JavaScript", "React", "Next.js", "Tailwind CSS"] },
];

export const education = [
  {
    school: "George Brown College",
    award: "Postgraduate Degree, Blockchain Development",
    dates: "2022",
  },
  {
    school: "Canadore College",
    award: "Postgraduate Degree, Mobile Application Development",
    dates: "2021 – 2022",
  },
  {
    school: "Nagindas Khandwala College",
    award: "BSc, Information Technology",
    dates: "2017 – 2020",
  },
];

export const certifications = [
  "RDBMS PostgreSQL",
  "Python",
  "Drupal",
  "User Experience for Web Design",
  "UX Foundations: Interaction Design",
];

export const awards = ["Best Student Editor of Niharika", "Best Graphic Designer"];

export const codeProjects = [
  {
    name: "Stock review app",
    detail: "Shows live stock data for Google (GOOG) and saves share requests to a database.",
    stack: "PHP, MySQL, Twelve Data API",
    href: "https://github.com/parthilasariya/stock-app",
  },
  {
    name: "Simple chat app",
    detail: "Real-time messages, with history for anyone who joins late.",
    stack: "Next.js, Socket.IO",
    href: "https://github.com/parthilasariya/simplechatapp",
  },
];

// The contact section is a small guided workflow: each answer decides the next question.
export type Path = {
  answer: string;
  question: string;
  options: string[];
  subject: string;
  opening: string;
};

export const contactPaths: Path[] = [
  {
    answer: "I’m hiring",
    question: "What kind of role is it?",
    options: ["Full-stack", "Back-end", "Front-end"],
    subject: "A role you might like",
    opening: "I’m hiring for a role",
  },
  {
    answer: "I have a project",
    question: "Where does it stand today?",
    options: ["It’s a new idea", "It’s an old app that needs work", "It’s a manual process"],
    subject: "A project for you",
    opening: "I have a project I’d like your help with",
  },
  {
    answer: "I just want to talk",
    question: "What about?",
    options: ["Web development", "Legacy modernization", "Working together"],
    subject: "Let’s talk",
    opening: "I’d like to talk",
  },
];
