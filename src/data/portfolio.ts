export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  mockupVariant: "school" | "ml" | "password" | "hospital";
}
export interface StatItem { value: string; label: string; }
export interface TechBadge { name: string; category: string; }
export interface ServiceCard { title: string; description: string; iconName: "analytics" | "terminal" | "globe"; highlights: string[]; }
export interface ProcessStep { step: string; title: string; description: string; }
export interface FaqItem { question: string; answer: string; }

export const GITHUB_URL = "https://github.com/mukesh-chaudhary23";
export const LINKEDIN_URL = "https://www.linkedin.com/in/mukesh-chaudhary-29a365286";
export const LEETCODE_URL = "https://leetcode.com/u/Mukesh_Chaudhary23/";
export const FACEBOOK_URL = "https://www.facebook.com/";
export const CONTACT_EMAIL = "mukeshchaudhary79058@gmail.com";
export const LOCATION = "India";
export const HEADLINE = "Full Stack MERN Developer | Software Engineer";
export const ABOUT_TEXT = "I am a final-year B.Tech Computer Science and Engineering student and a passionate Full Stack MERN Developer interested in building scalable web applications and exploring AI and Blockchain technologies.";
export const EDUCATION = "B.Tech in Computer Science and Engineering, KIET Group of Institutions (2023–2027)";
export const INTERNSHIPS = [
  "Infosys Springboard AI Virtual Internship",
  "IBM PBEL 3.0 Generative AI Internship",
  "Japanese Language Summer Internship – KIET",
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const PROJECTS: ProjectItem[] = [
  { id: "ai-resume-screener", title: "AI Resume Screener", year: "/2026", description: "An AI-powered resume screening web application designed to help evaluate resumes against role requirements. Try the live application.", techStack: ["AI", "Web Development", "Resume Screening"], liveUrl: "https://ai-resume-screener-mukesh.vercel.app/", mockupVariant: "ml" },
 {
  id: "pillsync",
  title: "PillSync – AI Medicine Reminder",
  year: "/2026",
  description: "A smart AI-powered medicine reminder application with intelligent reminders, medicine tracking, and healthcare management features.",
  techStack: ["Next.js", "React", "Python", "FastAPI", "PostgreSQL", "Generative AI"],
  liveUrl: "https://pill-sync-medicine-reminder.vercel.app/",
  mockupVariant: "hospital"
 },
 { id: "ehealthcare-lockbox", title: "Blockchain Based E-Healthcare Lockbox", year: "/2026", description: "A patient-centric healthcare records concept using blockchain smart contracts and IPFS to support controlled access to electronic health records.", techStack: ["Blockchain", "Ethereum", "Smart Contracts", "IPFS", "MetaMask"], githubUrl: GITHUB_URL, mockupVariant: "password" },
  { id: "quiz-platform", title: "Online Quiz & Assessment Platform", year: "/2026", description: "A web-based quiz and assessment application built to support online tests and assessment workflows.", techStack: ["MongoDB", "Express.js", "React", "Node.js"], githubUrl: GITHUB_URL, mockupVariant: "ml" },
];

export const ABOUT_STATS: StatItem[] = [
  { value: "2027", label: "B.Tech CSE Graduation" },
  { value: "MERN", label: "Full-Stack Development" },
  { value: "AI & Web3", label: "Areas of Interest" },
];
export const TECH_STACK_BAR: TechBadge[] = [
  { name: "HTML", category: "Frontend" }, { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" }, { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" }, { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" }, { name: "MongoDB", category: "Database" },
  { name: "MySQL", category: "Database" }, { name: "Python", category: "Programming" },
  { name: "C++", category: "Programming" }, { name: "Docker", category: "DevOps" },
  { name: "Git & GitHub", category: "Tools" },
];
export const SERVICES: ServiceCard[] = [
  { title: "Full-Stack Web Development", description: "Building responsive web applications with modern user interfaces, backend APIs, and database integration.", iconName: "globe", highlights: ["React.js & Next.js", "Node.js & Express.js", "MongoDB & MySQL"] },
  { title: "Backend & Software Engineering", description: "Developing application logic, REST APIs, database-backed features, and maintainable software solutions.", iconName: "terminal", highlights: ["JavaScript, Python & C++", "REST API Development", "Git, GitHub & Docker"] },
  { title: "AI & Emerging Technologies", description: "Exploring practical generative AI applications and blockchain-based solutions through projects and internships.", iconName: "analytics", highlights: ["Generative AI Concepts", "Prompt Engineering", "Blockchain & Smart Contracts"] },
];
export const PROCESS_STEPS: ProcessStep[] = [
  { step: "01", title: "01. Understand & Plan", description: "Understand the problem, define the requirements, and plan a practical solution." },
  { step: "02", title: "02. Build & Improve", description: "Develop the application, integrate the required technologies, and improve the user experience." },
  { step: "03", title: "03. Test & Deploy", description: "Test the main workflows, maintain the code with Git, and prepare the project for deployment." },
];
export const FAQ_ITEMS: FaqItem[] = [
  { question: "What roles are you interested in?", answer: "I am interested in Full Stack MERN Development and Software Engineering opportunities." },
  { question: "What technologies do you work with?", answer: "My skills include HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, MongoDB, MySQL, Python, C++, Docker, and Git & GitHub." },
  { question: "What is your educational background?", answer: "I am pursuing a B.Tech in Computer Science and Engineering at KIET Group of Institutions (2023–2027)." },
  { question: "How can we connect?", answer: "You can contact me by email or connect with me through GitHub and LinkedIn." },
];
