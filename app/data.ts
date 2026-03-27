import { 
  FaNode, FaReact, FaJs, FaHtml5, FaCss3Alt, FaDatabase, FaNetworkWired,
  FaUsers, FaChartLine, FaBullhorn, FaHeadset, FaTasks, FaBrain, FaServer
} from 'react-icons/fa';
import { SiNextdotjs, SiNestjs, SiMongodb, SiMariadb, SiMysql, SiTailwindcss } from 'react-icons/si';
import { IconType } from 'react-icons';

export interface SkillItem {
  name: string;
  icon: IconType;
  category: 'technical' | 'professional';
}

export const skills: SkillItem[] = [
  // Technical
  { name: 'Node.js', icon: FaNode, category: 'technical' },
  { name: 'Nest.js', icon: SiNestjs, category: 'technical' },
  { name: 'Next.js', icon: SiNextdotjs, category: 'technical' },
  { name: 'React', icon: FaReact, category: 'technical' },
  { name: 'JavaScript', icon: FaJs, category: 'technical' },
  { name: 'HTML/CSS', icon: FaHtml5, category: 'technical' },
  { name: 'MongoDB', icon: SiMongodb, category: 'technical' },
  { name: 'MariaDB', icon: SiMariadb, category: 'technical' },
  { name: 'MySQL', icon: SiMysql, category: 'technical' },
  { name: 'REST API', icon: FaServer, category: 'technical' },
  // Professional
  { name: 'Telesales Leadership', icon: FaUsers, category: 'professional' },
  { name: 'Team Coordination', icon: FaTasks, category: 'professional' },
  { name: 'Client Relations', icon: FaHeadset, category: 'professional' },
  { name: 'Network Setup', icon: FaNetworkWired, category: 'professional' },
  { name: 'Troubleshooting', icon: FaBrain, category: 'professional' },
  { name: 'Digital Marketing', icon: FaBullhorn, category: 'professional' },
];

export const personalInfo = {
  name: "Ezer Delali McEben-Nornormey",
  location: "Accra & Tema, Ghana",
  phone: "+233 257222150",
  email: "ezerdelali@gmail.com",
  summary: "A motivated and results-oriented Software Engineering graduate from Ghana Communication Technology University (GCTU) with a strong foundation in programming, web development, and database systems. Combines technical expertise with proven leadership experience as a Telesales Manager and hands-on IT operations experience from National Service. Passionate about solving real-world problems and leveraging technology to drive business outcomes. Adaptable, team-oriented, and eager to contribute innovative solutions in dynamic environments.",
};

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  school: "Ghana Communication Technology University (GCTU), Accra",
  year: "November 2025",
  awards: "Excellence in Introduction to Computer Systems and Computer Architecture; Best Student Award (2021, 2022)"
};

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export const experience: ExperienceItem[] = [
  {
    title: "Telesales Manager",
    company: "Herbmetrics",
    period: "March 2025 – Present",
    responsibilities: [
      "Lead and manage a telesales team to drive revenue growth, achieving consistent monthly sales targets through strategic planning and performance monitoring.",
      "Develop and implement sales scripts, training programs, and customer engagement strategies that improved conversion rates.",
      "Developed a website to increase traffic, monitor inventory, and track team performance.",
      "Foster strong client relationships, handling high-value accounts and resolving escalated customer issues to ensure satisfaction and retention.",
      "Analyze sales data and market trends to refine approaches, contributing to increased overall sales performance."
    ]
  },
  {
    title: "National Service Personnel (Network & Software Engineering)",
    company: "University of Professional Studies, Accra (UPSA)",
    period: "October 2024 – September 2025",
    responsibilities: [
      "Served as a dual-role IT professional, managing network infrastructure while developing software solutions to support administrative and academic operations.",
      "Configured, monitored, and troubleshot campus network systems, ensuring high availability and security for a large user base.",
      "Developed internal web-based tools to automate routine IT service requests, reducing resolution time.",
      "Collaborated with senior engineers on system upgrades and provided technical support to staff and students, enhancing overall IT service delivery."
    ]
  },
  {
    title: "Junior Software Engineer (Intern)",
    company: "Ghana Atomic Energy Agency",
    period: "June 2024 – August 2024",
    responsibilities: [
      "Assisted in the development, testing, and debugging of internal software applications and tools.",
      "Supported database management and contributed to application deployment and documentation.",
      "Performed hardware repairs and maintenance, troubleshooting complex technical issues to ensure smooth operational continuity.",
      "Applied software engineering principles to support the organization's real-world systems and research initiatives."
    ]
  }
];

export interface ProjectItem {
  name: string;
  shortDesc: string;
  description: string;
  techStack: string[];
  images: string[];
  url: string;
}

export const projects: ProjectItem[] = [
  {
    name: "Kings Luxury",
    shortDesc: "Luxury brand frontend built with React.",
    description: "A high-end e-commerce frontend showcasing luxury products with smooth animations, responsive design, and integrated payment gateway mockup. Built to demonstrate modern React practices and performance optimization.",
    techStack: ["React", "Tailwind CSS", "Framer Motion"],
    images: ["/projects/kings-luxury-1.jpg", "/projects/kings-luxury-2.jpg"],
    url: "https://kings-luxury-frontend.onrender.com"
  },
  {
    name: "City Kitchen",
    shortDesc: "Food ordering/restaurant website.",
    description: "A complete restaurant ordering platform with menu browsing, cart management, and order tracking. Features a clean UI and seamless user experience.",
    techStack: ["React", "Node.js", "MongoDB", "Tailwind"],
    images: ["/projects/city-kitchen-1.jpg", "/projects/city-kitchen-2.jpg"],
    url: "https://peachyfoods.infinityfree.me"
  },
  {
    name: "Doxa",
    shortDesc: "Community-focused web application.",
    description: "A platform for community engagement, events, and resources. Users can create profiles, join groups, and share content.",
    techStack: ["PHP", "MySQL", "Bootstrap"],
    images: ["/projects/doxa-1.jpg", "/projects/doxa-2.jpg"],
    url: "http://doxa.infinityfree.me"
  },
  {
    name: "Posterongh",
    shortDesc: "Digital poster/event management platform.",
    description: "Create, manage, and promote events with digital posters. Users can upload posters, add event details, and share on social media.",
    techStack: ["PHP", "MySQL", "Bootstrap"],
    images: ["/projects/posterongh-1.jpg", "/projects/posterongh-2.jpg"],
    url: "https://prosterongh.infinityfree.me"
  },
  {
    name: "UPSA Infrastructure",
    shortDesc: "Infrastructure management system for UPSA.",
    description: "A system to manage campus infrastructure assets, track maintenance requests, and generate reports for administrators.",
    techStack: ["PHP", "MySQL", "Tailwind CSS"],
    images: ["/projects/upsa-infra-1.jpg", "/projects/upsa-infra-2.jpg"],
    url: "https://upsa-infrastructure.infinityfree.me"
  },
  {
    name: "Campus Ticket",
    shortDesc: "Ticketing system for campus events and services.",
    description: "Students can request services and event tickets through an online portal. Admin dashboard for approval and management.",
    techStack: ["PHP", "MySQL", "Bootstrap"],
    images: ["/projects/campus-ticket-1.jpg", "/projects/campus-ticket-2.jpg"],
    url: "https://campus-ticket.infinityfree.me"
  },
  {
    name: "Streams of Living Waters",
    shortDesc: "Website for a religious/community organization.",
    description: "A modern website for a church community, featuring sermons, events, and donation integration.",
    techStack: ["WordPress", "PHP", "CSS"],
    images: ["/projects/streams-1.jpg", "/projects/streams-2.jpg"],
    url: "https://streamsoflivingwaters.infinityfree.me"
  },
  {
    name: "Buy Easy",
    shortDesc: "E-commerce platform for online shopping.",
    description: "An e-commerce store with product listings, cart, checkout, and payment simulation.",
    techStack: ["PHP", "MySQL", "Tailwind CSS"],
    images: ["/projects/buy-easy-1.jpg", "/projects/buy-easy-2.jpg"],
    url: "http://babzco.infinityfree.me"
  },
  {
    name: "Linkup",
    shortDesc: "Social networking / connection platform.",
    description: "A social network for professionals to connect, share updates, and find collaborators.",
    techStack: ["PHP", "MySQL", "Bootstrap"],
    images: ["/projects/linkup-1.jpg", "/projects/linkup-2.jpg"],
    url: "https://linkuplive.infinityfree.me"
  }
];

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  link?: string;
}

export const certifications: CertificationItem[] = [
  {
    title: "Legacy JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "Sep 2023",
    link: "https://freecodecamp.org/certification/ezer/javascript-algorithms-and-data-structures"
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "June 2025",
    link: "https://freecodecamp.org/certification/ezer/responsive-web-design"
  },
  {
    title: "Being a Software Developer",
    issuer: "Siemens Stiftung / atingi",
    date: "Oct 2024",
    link: "https://openbadgefactory.com/v1/assertion/62e2e40bb2f1a39fe9e68cbdb6fffd09ae7d1745"
  },
  {
    title: "How to Get Involved in Artificial Intelligence",
    issuer: "atingi",
    date: ""
  },
  {
    title: "Introduction to Blockchain Technology",
    issuer: "atingi",
    date: "Oct 2024"
  },
  {
    title: "Computing Skills for Business",
    issuer: "atingi",
    date: "Sep 2024",
    link: "https://openbadgefactory.com/v1/assertion/cf5fe279855b138c874f5aa251b4969ba60f4a79"
  },
  {
    title: "Digital and Social Media Marketing",
    issuer: "atingi",
    date: "Oct 2024"
  },
  {
    title: "Digital Economy and Work",
    issuer: "atingi",
    date: "Oct 2024"
  },
  {
    title: "Financial Management for Civil Society Organisations",
    issuer: "atingi",
    date: "Oct 2024"
  },
  {
    title: "Introduction to the Rise and Economics of Digital Labour Platforms",
    issuer: "atingi",
    date: "Sep 2024",
    link: "https://openbadgefactory.com/v1/assertion/60f2898874f3d1dab61fb40af5b71e9b1153844e"
  },
  {
    title: "Customer Care & Complaint Management",
    issuer: "atingi",
    date: "Nov 2024",
    link: "https://openbadgefactory.com/v1/assertion/7020b6fabc9ba16e8f83fb62007d93b204f61440"
  },
  {
    title: "Digital Safety and Security",
    issuer: "atingi",
    date: "Sep 2024"
  },
  {
    title: "Data Protection Basics",
    issuer: "atingi",
    date: "Sep 2024"
  },
  {
    title: "Energy Efficiency and Energy Saving Potentials for Industries",
    issuer: "atingi",
    date: ""
  }
];

export const referees: { name: string; title: string; phone: string }[] = [
  {
    name: "Dr. Eben Abeko Nornormey",
    title: "Lecturer, GCTU & AIT",
    phone: "0203001618"
  }
];