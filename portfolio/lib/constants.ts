// Portfolio Constants and Data

export const PERSONAL_INFO = {
  name: "RAMPRAKASH R",
  role: "C/C++ Intermediate Student",
  email: "rramp762008@gmail.com",
  github: "https://github.com/Ramprakash-2008",
  phone: "9790602008",
  description:
    "Passionate about competitive programming and problem-solving. Specialized in C/C++ with solid foundation in multiple programming languages.",
};

export const SKILLS = [
  {
    name: "C",
    icon: "SiC",
    level: "Advanced",
    description: "Proficient in systems programming and algorithmic problem-solving",
  },
  {
    name: "C++",
    icon: "SiCplusplus",
    level: "Advanced",
    description: "Expert in STL, competitive programming, and data structures",
  },
  {
    name: "Python",
    icon: "SiPython",
    level: "Intermediate",
    description: "Comfortable with scripting and automation",
  },
  {
    name: "Java",
    icon: "FaJava",
    level: "Intermediate",
    description: "Strong understanding of OOP principles",
  },
  {
    name: "HTML",
    icon: "SiHtml5",
    level: "Intermediate",
    description: "Web development foundation",
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "Tic Tac Toe Game",
    description:
      "Interactive Tic Tac Toe game with animated winning combinations and smooth UI interactions.",
    technologies: ["HTML", "CSS", "JavaScript"],
    category: "Mini Project",
    github: "https://github.com/Ramprakash-2008",
    demo: "#",
    image: "/projects/tictactoe.png",
  },
  {
    id: 2,
    title: "Sorting Algorithm Visualizer",
    description:
      "Visual representation of various sorting algorithms with adjustable speed and array size.",
    technologies: ["C++", "HTML", "CSS", "JavaScript"],
    category: "Educational",
    github: "https://github.com/Ramprakash-2008",
    demo: "#",
    image: "/projects/sorting.png",
  },
  {
    id: 3,
    title: "Data Structure Implementations",
    description: "Comprehensive implementations of fundamental data structures with examples.",
    technologies: ["C", "C++"],
    category: "DSA",
    github: "https://github.com/Ramprakash-2008",
    demo: "#",
    image: "/projects/dsa.png",
  },
  {
    id: 4,
    title: "Problem Solving Collection",
    description: "Collection of competitive programming solutions and algorithmic challenges.",
    technologies: ["C++", "Python"],
    category: "Competitive Programming",
    github: "https://github.com/Ramprakash-2008",
    demo: "#",
    image: "/projects/cp.png",
  },
];

export const CONTACT_LINKS = [
  {
    icon: "FiMail",
    label: "Email",
    value: PERSONAL_INFO.email,
    href: `mailto:${PERSONAL_INFO.email}`,
    color: "text-neon-green",
  },
  {
    icon: "FiGithub",
    label: "GitHub",
    value: "Ramprakash-2008",
    href: PERSONAL_INFO.github,
    color: "text-neon-blue",
  },
  {
    icon: "FiPhone",
    label: "Phone",
    value: PERSONAL_INFO.phone,
    href: `tel:${PERSONAL_INFO.phone}`,
    color: "text-neon-green",
  },
];

export const NAVIGATION = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
