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
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop"
    ],
    url: "https://kings-luxury-frontend.onrender.com"
  },
  {
    name: "City Kitchen",
    shortDesc: "Food ordering/restaurant website.",
    description: "A complete restaurant ordering platform with menu browsing, cart management, and order tracking. Features a clean UI and seamless user experience.",
    techStack: ["React", "Node.js", "MongoDB", "Tailwind"],
    images: [
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop"
    ],
    url: "https://peachyfoods.infinityfree.me"
  },
  {
    name: "Doxa",
    shortDesc: "Website for Doxa church community.",
    description: "A modern website for the Doxa church community, featuring sermon recordings, event calendars, donation integration, and a blog for spiritual content.",
    techStack: ["PHP", "MySQL", "Bootstrap"],
    images: [
      "https://images.unsplash.com/photo-1438032005730-c779502df39b?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&h=300&fit=crop"
    ],
    url: "http://doxa.infinityfree.me"
  },
  {
    name: "Posterongh",
    shortDesc: "Digital advertising platform for prostate health products.",
    description: "A specialized advertising system for promoting prostate health solutions. Users can create targeted campaigns, track engagement, and manage digital posters.",
    techStack: ["PHP", "MySQL", "Bootstrap"],
    images: [
      "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop"
    ],
    url: "https://prosterongh.infinityfree.me"
  },
  {
    name: "UPSA Infrastructure",
    shortDesc: "Network infrastructure monitoring for campus switches.",
    description: "A system that monitors all network switches on the UPSA campus. Provides real‑time status, alerts for downtime, and historical performance data for network administrators.",
    techStack: ["PHP", "MySQL", "Tailwind CSS"],
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400&h=300&fit=crop"
    ],
    url: "https://upsa-infrastructure.infinityfree.me"
  },
  {
    name: "Campus Ticket",
    shortDesc: "Ticketing system for staff to report issues.",
    description: "A system that allows university staff to submit tickets for technical or facility problems. Includes admin dashboard for tracking, assignment, and resolution.",
    techStack: ["PHP", "MySQL", "Bootstrap"],
    images: [
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop"
    ],
    url: "https://campus-ticket.infinityfree.me"
  },
  {
    name: "Streams of Living Waters",
    shortDesc: "Website for a religious/community organization.",
    description: "A modern website for a church community, featuring sermons, events, and donation integration.",
    techStack: ["WordPress", "PHP", "CSS"],
    images: [
      "https://images.unsplash.com/photo-1438032005730-c779502df39b?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&h=300&fit=crop"
    ],
    url: "https://streamsoflivingwaters.infinityfree.me"
  },
  {
    name: "Buy Easy",
    shortDesc: "E-commerce platform for online shopping.",
    description: "An e-commerce store with product listings, cart, checkout, and payment simulation.",
    techStack: ["PHP", "MySQL", "Tailwind CSS"],
    images: [
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop"
    ],
    url: "http://babzco.infinityfree.me"
  },
  {
    name: "Linkup",
    shortDesc: "Social networking platform to meet new people and vibe.",
    description: "A modern social network that connects users based on interests. Features profiles, direct messaging, event creation, and community groups for genuine connections.",
    techStack: ["PHP", "MySQL", "Bootstrap"],
    images: [
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop"
    ],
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