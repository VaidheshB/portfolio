export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  project: string;
  period: string;
  location: string;
  summary: string;
  tech: string[];
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  category: 'Full-Stack & Cloud' | 'AI & Security' | 'Game & Backend';
  summary: string;
  architectureNote: string;
  tech: string[];
  highlights: string[];
  repoUrl?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface ModuleGrade {
  name: string;
  score: number;
  level: 'Level 05' | 'Level 06';
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  summary: string;
  credentialUrl: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  year: string;
  highlights: string[];
}

export interface Referee {
  name: string;
  title: string;
  department: string;
  email: string;
  phone: string;
}

export const PROFILE = {
  name: 'Vaidhesh Balakrishnan',
  monogram: 'VB',
  discipline: 'Software Engineering',
  intro:
    'BEng (Hons) Software Engineering graduate with industry experience at Virtusa Corporation, where I contributed to payroll modernization projects for Paycor. Comfortable working across C#, ASP.NET Core, Azure Functions, React, and TypeScript.',
  location: 'Colombo, Sri Lanka',
  email: 'vaidheshbala2027@gmail.com',
  phone: '+94 76 572 9667',
  linkedin: 'https://www.linkedin.com/in/vaidheshbala/',
  github: 'https://github.com/VaidheshB',
  cvPath: '/Vaidhesh_Balakrishnan_CV.pdf',
  photoPath: '/profile.jpg',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'virtusa-paycor',
    role: 'Software Engineering Intern',
    company: 'Virtusa Corporation',
    project: 'Paycor Main Modernization',
    period: 'Jun 2024 – Jun 2025',
    location: 'Colombo, Sri Lanka',
    summary:
      'Worked as part of an Agile/Scrum engineering team modernizing Paycor payroll workflows across backend APIs, serverless functions, and frontend modules.',
    tech: ['C#', '.NET Core MVC', 'ASP.NET Core Web API', 'Dapper ORM', 'React', 'SQL Server', 'Microsoft Azure'],
    highlights: [
      'Developed and enhanced 6+ RESTful API endpoints in ASP.NET Core Web API using Dapper ORM and SQL Server for payroll tax inclusion and exclusion workflows.',
      'Built Azure Function HTTP triggers to support serverless backend modernization and reduce manual processing.',
      'Resolved UI defects across payroll modules including GL Account, PSD Code, and Deduction Tracking.',
      'Addressed backend API vulnerabilities in Credit Reduction and Global App services to support secure financial data handling.',
      'Collaborated using Git version control and team code review workflows.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'winlanka-apparel',
    index: '01',
    title: 'Winlanka Apparel Management System',
    subtitle: 'Role-Based Inventory & Analytics Platform',
    period: 'Sep 2026 – Oct 2026',
    category: 'Full-Stack & Cloud',
    summary:
      'A modular apparel inventory system built with C# Azure Functions, Entity Framework Core, SQL Server, and a React dashboard with automated email notifications.',
    architectureNote:
      'Structured around SOLID principles with two C# Azure Function services, JWT claims-based authorization for three user roles, and relational transaction management via EF Core.',
    tech: ['C#', '.NET', 'Azure Functions', 'React', 'Entity Framework Core', 'SQL Server', 'JWT'],
    highlights: [
      'Secured 3 user roles using JWT-based claims authorization for role-based API and interface access.',
      'Developed 2 C# Azure Function services with RESTful CRUD APIs and clean service abstractions.',
      'Implemented 5 inventory modules using Entity Framework Core and SQL Server.',
      'Built a React management dashboard with 4+ analytics views covering stock levels, inventory movement, users, and categories.',
      'Integrated automated email notifications across validated React, .NET, and SQL Server workflows.',
    ],
    repoUrl: 'https://github.com/VaidheshB',
  },
  {
    id: 'iot-nids',
    index: '02',
    title: 'Real-Time NIDS for IoT Edge Devices',
    subtitle: 'Deep Learning Intrusion Detection on Raspberry Pi 4B',
    period: 'Sep 2025 – Mar 2026',
    category: 'AI & Security',
    summary:
      'A lightweight multi-class Network Intrusion Detection System tailored for IoT edge devices, pairing TensorFlow ANN models with a Flask and Angular monitoring interface.',
    architectureNote:
      'Captures and analyzes live network packets on Raspberry Pi 4B to classify scanning, injection, and password attacks, streaming alerts to a real-time Angular dashboard.',
    tech: ['Angular', 'Flask', 'TensorFlow', 'Python', 'Raspberry Pi 4B', 'Kali Linux'],
    highlights: [
      'Designed a lightweight multi-class intrusion detection pipeline suitable for resource-constrained IoT edge hardware.',
      'Trained and evaluated ANN deep learning models to classify scanning, injection, and password attacks.',
      'Simulated attack traffic using Kali Linux tools and performed packet analysis for validation.',
      'Deployed the trained model on Raspberry Pi 4B for real-time edge threat monitoring.',
      'Created a monitoring dashboard to display detected attack categories and alert notifications.',
    ],
    repoUrl: 'https://github.com/VaidheshB',
  },
  {
    id: 'ludica-game',
    index: '03',
    title: "LUDICA: Children's English Learning Game",
    subtitle: 'Interactive Unity Game & Cloud Backend',
    period: 'Jan 2024 – Mar 2024',
    category: 'Game & Backend',
    summary:
      'An educational Unity and C# game designed to help children practice English, backed by Node.js services and an Azure-hosted MySQL database.',
    architectureNote:
      'Connects Unity C# gameplay states to a Node.js and MySQL API hosted on Microsoft Azure, delivered with Git version control and CI/CD workflows.',
    tech: ['Unity', 'C#', 'Node.js', 'MySQL', 'Microsoft Azure', 'CI/CD'],
    highlights: [
      'Built an interactive English-learning game for children using Unity and C#.',
      'Implemented Node.js and MySQL backend services to store player progress and gameplay data.',
      'Configured CI/CD pipelines and Git workflows for team collaboration.',
      'Hosted player persistence on Azure cloud database services.',
    ],
    repoUrl: 'https://github.com/VaidheshB',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    skills: ['C#', 'Java', 'Python', 'JavaScript', 'TypeScript', 'Swift', 'SQL'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['ASP.NET Core', 'React', 'Angular', 'Unity', 'Flask', 'Node.js', 'Express'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['Microsoft Azure', 'Azure Functions', 'Docker', 'Kubernetes', 'CI/CD', 'Git'],
  },
  {
    title: 'Databases',
    skills: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Practices',
    skills: ['REST APIs', 'Microservices', 'OOP & SOLID', 'Unit & API Testing', 'Code Review', 'Agile'],
  },
];

export const SOFT_SKILLS: string[] = [
  'Leadership',
  'Project Management',
  'Problem Solving',
  'Critical Thinking',
  'Communication',
  'Collaboration',
  'Adaptability',
  'Creativity',
];

export const EDUCATION = {
  degree: 'BEng (Hons) Software Engineering',
  classification: 'First Class Honours',
  institution: 'Informatics Institute of Technology (IIT)',
  partnerUniversity: 'University of Westminster',
  period: 'Jan 2023 – Jun 2026',
  modules: [
    { name: 'Database Systems', score: 94, level: 'Level 05' },
    { name: 'Object Oriented Programming', score: 90, level: 'Level 05' },
    { name: 'Cyber Security', score: 90, level: 'Level 06' },
    { name: 'Final Year Project', score: 79, level: 'Level 06' },
    { name: 'Software Development Group Project', score: 78, level: 'Level 05' },
    { name: 'Formal Methods', score: 77, level: 'Level 06' },
    { name: 'Server-Side Web Development', score: 76, level: 'Level 05' },
    { name: 'Concurrent Programming', score: 73, level: 'Level 06' },
  ] as ModuleGrade[],
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Angular and ASP.NET Web APIs: Web Development',
    issuer: 'LinkedIn',
    year: '2026',
    summary: 'API development, CRUD operations, JWT authentication, and deployment.',
    credentialUrl:
      'https://drive.google.com/file/d/16jHIeZd5vEoA-UJ3WwCl_CfUhQ7wYWe7/view?usp=sharing',
  },
  {
    title: 'Foundational C# with Microsoft',
    issuer: 'freeCodeCamp',
    year: '2024',
    summary: 'C#, LINQ, object-oriented programming, and backend fundamentals.',
    credentialUrl:
      'https://www.freecodecamp.org/certification/fccf59723c3-288a-4ed8-a210-193b13947d91/foundational-c-sharp-with-microsoft',
  },
  {
    title: 'Introduction to MySQL',
    issuer: 'Microsoft Azure',
    year: '2024',
    summary: 'SQL operations, CRUD workflows, and Azure database management.',
    credentialUrl:
      'https://learn.microsoft.com/api/achievements/share/en-us/VaidheshBalakrishnan-6253/UXZC85H3?sharingId=5B777A494C64EB9F',
  },
  {
    title: 'Java Essential Training: Objects and APIs',
    issuer: 'LinkedIn',
    year: '2024',
    summary: 'Java OOP concepts, APIs, and software development fundamentals.',
    credentialUrl:
      'https://www.linkedin.com/learning/certificates/0f649600b814fbef5322d297b856ce99699c2085a7d936f5138dc54227feaa8d',
  },
  {
    title: 'Python Programming for Beginners',
    issuer: 'University of Moratuwa',
    year: '2024',
    summary: 'Python syntax, data structures, and file handling.',
    credentialUrl:
      'https://drive.google.com/file/d/1xzMG6J5a7CMTLDRErhD3j6Mb6P9dHqzQ/view?usp=sharing',
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: 'Senior Prefect',
    organization: 'Royal College',
    year: '2021',
    highlights: [
      'Organized and managed school cultural events and sporting competitions.',
      'Served as a conduit between students and school management to uphold college standards.',
    ],
  },
  {
    role: 'Chairman',
    organization: 'Royal College Tamil Literary Association',
    year: '2020',
    highlights: [
      'Led creative projects and student community initiatives to achieve organizational goals.',
    ],
  },
];

export const REFEREES: Referee[] = [
  {
    name: 'Krishnamoorthy Caucidheesan',
    title: 'Assistant Lecturer',
    department: 'Computing Department, IIT (Sri Lanka)',
    email: 'krishnamoorthy.c@iit.ac.lk',
    phone: '+94 77 724 1348',
  },
  {
    name: 'Saman Hettiarachchi',
    title: 'Senior Lecturer Grade I',
    department: 'Computing Department, IIT (Sri Lanka)',
    email: 'saman.h@iit.ac.lk',
    phone: '+94 76 820 9743',
  },
];
