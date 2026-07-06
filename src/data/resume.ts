export const profile = {
  name: "Haider Ali",
  title: "Senior Associate Software Engineer",
  tagline: "Building scalable mobile and web products end to end",
  location: "Rawalpindi, Pakistan",
  phone: "+92 316 5825127",
  email: "haidergamer0@gmail.com",
  github: "https://github.com/Haider6916",
  linkedin: "https://linkedin.com/in/haider-ali15",
  cvUrl: "/Haider_Ali_Associate_Software_Engineer_Resume.pdf",
  summary:
    "Results driven Software Engineer with over 5 years of experience specializing in React Native, Swift, and Next.js web development. Expert in architecting scalable backends using Node.js, Express.js, FastAPI (Python), PostgreSQL, and MongoDB, with hands on exposure to AWS cloud infrastructure and Vercel deployment. Proven track record of delivering end to end solutions, from IoT integrated mobile apps to complex web portals, while maintaining a high standard of documentation, security, and performance.",
  availability: [
    "Open to Senior Roles",
    "Clients for Freelancing",
    "Remote and Hybrid Jobs",
    "Client Facing Role",
  ],
};

export const education = {
  school: "Bahria University Islamabad, Pakistan",
  degree: "Bachelor of Science in Information Technology (BS IT)",
  period: "2017 to 2021",
};

export const testimonials = [
  {
    quote:
      "Haider Ali consistently delivers good quality work. He communicates effectively, understands requirements well, and ensures client satisfaction. We are very satisfied with his performance and look forward to working with him on future projects.",
    author: "Teams Review",
    role: "Project Stakeholder",
  },
];

export const services = [
  {
    title: "Mobile App Development",
    description:
      "Cross platform iOS and Android apps with React Native and Swift, from architecture to App Store and Play Store launch.",
    icon: "mobile",
  },
  {
    title: "Web Development",
    description:
      "Responsive web apps and admin portals using Next.js and React.js with SSR, performance, and clean UI.",
    icon: "web",
  },
  {
    title: "Backend & APIs",
    description:
      "Secure RESTful APIs with Node.js, Express, FastAPI, PostgreSQL, and MongoDB for scalable product backends.",
    icon: "backend",
  },
  {
    title: "IoT & Hardware Integration",
    description:
      "Bluetooth BLE connectivity, Harbor SDK, and real time sync between mobile apps and connected devices.",
    icon: "iot",
  },
  {
    title: "Cloud & DevOps",
    description:
      "CI/CD pipelines, AWS infrastructure, Vercel deployments, Docker, and streamlined release workflows.",
    icon: "cloud",
  },
  {
    title: "Consulting & Freelance",
    description:
      "Technical consulting, code reviews, debugging, OCR integrations, and dedicated support for client products.",
    icon: "consult",
  },
];

export const experience = [
  {
    company: "OPTIKKA",
    role: "Associate Software Engineer",
    location: "USA (Remote)",
    period: "Nov 2025 to Present",
    description:
      "Technology company building cross platform mobile and web products for a global user base.",
    highlights: [
      "Architected and maintain the TAGD mobile application for iOS and Android using React Native.",
      "Engineered RESTful APIs and backend services with Node.js, Express, and PostgreSQL.",
      "Developed responsive web interfaces using Next.js for a unified cross platform experience.",
      "Managed CI/CD pipelines, GitHub version control, and Vercel deployments.",
    ],
  },
  {
    company: "CCRIPT AGENCY PVT LTD.",
    role: "Associate Software Engineer",
    location: "Islamabad, Pakistan",
    period: "Oct 2023 to Jul 2026",
    description:
      "Software agency delivering IoT integrated and security focused mobile applications in a client facing role, working directly with clients and cross functional teams.",
    highlights: [
      "Deployed high performance apps including Shift (IoT Locker Management) and Verifiedx.",
      "Integrated Bluetooth (BLE) connectivity and Harbor SDK for hardware to app communication.",
      "Collaborated with backend teams for seamless API integration and real time sync.",
      "Led debugging initiatives, reducing post release bugs through rigorous QA standards.",
    ],
  },
  {
    company: "GREENAGE SERVICES",
    role: "React Native Developer",
    location: "Islamabad, Pakistan",
    period: "Aug 2023 to Jan 2024",
    description:
      "Technology company delivering AgTech and consumer mobile solutions.",
    highlights: [
      "Developed Agronomics, a comprehensive AgTech platform on Google Play Store.",
      "Utilized Firebase and MongoDB for document based storage and real time updates.",
      "Designed intuitive UI/UX components for a diverse range of users.",
    ],
  },
  {
    company: "DEVGATE CONSULTANCY",
    role: "React Native Developer",
    location: "Islamabad, Pakistan",
    period: "Jun 2022 to Aug 2023",
    description:
      "Consultancy delivering iOS and Android applications for multiple clients.",
    highlights: [
      "Built and launched Appr, Kiccbacc, and SpaceHub for iOS and Android.",
      "Engineered an MRZ Scanner using OCR for international IDs and passports.",
      "Managed version control and CI/CD pipelines for app store deployments.",
    ],
  },
  {
    company: "TECHNOBRAINZ (PVT) LTD.",
    role: "Associate Developer",
    location: "Islamabad, Pakistan",
    period: "Feb 2021 to Jun 2022",
    description:
      "IT services company building web platforms for public sector and enterprise clients.",
    highlights: [
      "Developed the Multan Police web portal using React.js and Node.js.",
      "Contributed to Casemine, a high traffic web clone with complex state management.",
    ],
  },
];

export type ProjectLink = {
  label: string;
  url: string;
  type: "demo" | "store" | "github" | "web";
};

export type Project = {
  name: string;
  company: string;
  role: string;
  description: string;
  tags: string[];
  highlights: string[];
  links?: ProjectLink[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "TAGD",
    company: "Optikka",
    role: "Associate Software Engineer",
    description:
      "Cross platform mobile and web product built for a global user base.",
    tags: ["React Native", "Node.js", "Next.js", "PostgreSQL", "Vercel"],
    featured: true,
    highlights: [
      "Architected iOS/Android app with a high performance, scalable codebase.",
      "Engineered secure RESTful APIs and optimized PostgreSQL queries.",
      "Built responsive Next.js web interfaces bridging mobile and web.",
      "Set up CI/CD pipelines and Vercel deployments.",
    ],
    links: [
      {
        label: "Play Store",
        url: "https://play.google.com/store/apps/details?id=com.tagd.app",
        type: "store",
      },
    ],
  },
  {
    name: "Agronomics",
    company: "Greenage Services",
    role: "React Native Developer",
    description:
      "AgTech platform on Google Play connecting farmers with tools, crop health resources, and marketplace features.",
    tags: ["React Native", "Firebase", "MongoDB", "Redux Saga"],
    featured: true,
    highlights: [
      "Firebase and MongoDB for real time data storage and community land listings.",
      "In app marketplace for farmers to buy/sell produce and supplies.",
      "Crop disease diagnostics and intuitive, accessible UI for diverse users.",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.boilerplaterwithreduxsaga",
        type: "store",
      },
      {
        label: "Live Demo",
        url: "https://play.google.com/store/apps/details?id=com.boilerplaterwithreduxsaga",
        type: "demo",
      },
    ],
  },
  {
    name: "Shift",
    company: "CCript Agency",
    role: "Software Engineer",
    description:
      "IoT integrated mobile application enabling secure, real time locker access and synchronization.",
    tags: ["React Native", "BLE", "Harbor SDK", "Node.js"],
    highlights: [
      "Integrated BLE connectivity and Harbor SDK for hardware to app communication.",
      "Built Node.js services keeping locker hardware and mobile app in sync.",
    ],
  },
  {
    name: "Verifiedx",
    company: "CCript Agency",
    role: "Software Engineer",
    description:
      "Mobile application built to detect and flag security threats and scam activity.",
    tags: ["React Native", "Security", "API Integration"],
    highlights: [
      "Architected and deployed cross platform app from concept to release.",
      "Ensured seamless, real time API integration with backend teams.",
    ],
  },
  {
    name: "PowerAtlas",
    company: "Personal Project",
    role: "Full Stack Developer",
    description:
      "Multi tenant chatbot platform for electrical engineering professionals and students.",
    tags: ["Next.js", "Node.js", "Multi Tenant", "Chatbot"],
    featured: true,
    highlights: [
      "Built admin and super admin roles for independent organization management.",
      "Developed token based query system for automated electrical calculations.",
    ],
    links: [{ label: "Live Demo", url: "https://app.poweratlas.ai", type: "demo" }],
  },
  {
    name: "SuperXpense",
    company: "Personal Project",
    role: "Mobile Developer",
    description:
      "Personal finance app connecting multiple bank accounts with spending analytics.",
    tags: ["React Native", "Finance", "Analytics"],
    highlights: [
      "Enabled users to connect and manage multiple bank accounts in one app.",
      "Built per account and overall spending statistics dashboards.",
    ],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/pk/app/superxpense/id6746163922",
        type: "store",
      },
    ],
  },
  {
    name: "Aurum",
    company: "Personal Project",
    role: "Mobile Developer",
    description:
      "Fitness app connecting gym members with coaches for personalized, video based training.",
    tags: ["React Native", "Video", "Marketplace"],
    highlights: [
      "Coach member marketplace for browsing and hiring trainers.",
      "Integrated video based workout content for training programs.",
    ],
    links: [
      {
        label: "Play Store",
        url: "https://play.google.com/store/apps/details?id=com.aurumstrengthapp",
        type: "store",
      },
    ],
  },
  {
    name: "Appr, Kiccbacc and SpaceHub",
    company: "Devgate Consultancy",
    role: "React Native Developer",
    description:
      "Suite of iOS/Android applications with admin web portals for Appr and Psychic.",
    tags: ["React Native", "OCR", "Next.js", "MRZ Scanner"],
    highlights: [
      "Engineered MRZ scanner using OCR for IDs and passports.",
      "Built Next.js admin dashboards for products and schedules.",
    ],
  },
  {
    name: "Multan Police Portal and Casemine",
    company: "Technobrainz",
    role: "Associate Developer",
    description:
      "Secure record management web portal and high traffic legal database web clone.",
    tags: ["React.js", "Node.js", "State Management"],
    highlights: [
      "Built Multan Police portal with secure record management.",
      "Contributed to Casemine with complex state management patterns.",
    ],
  },
  {
    name: "RN Redux Saga Boilerplate",
    company: "Open Source",
    role: "Mobile Developer",
    description:
      "Production ready React Native starter template with Redux Saga for scalable app development.",
    tags: ["React Native", "Redux", "Redux Saga", "Architecture"],
    highlights: [
      "Built scalable boilerplate with predictable state management.",
      "Used as foundation for production apps including Agronomics.",
    ],
    links: [
      {
        label: "Play Store",
        url: "https://play.google.com/store/apps/details?id=com.boilerplaterwithreduxsaga",
        type: "store",
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Mobile",
    skills: ["React Native", "Swift (Native iOS)", "Redux", "Context API"],
  },
  {
    title: "Web",
    skills: ["Next.js (SSR/ISR)", "React.js", "WordPress", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Flask", "FastAPI (Python)", "REST APIs"],
  },
  {
    title: "Database",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Firebase Firestore"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "GitHub", "CI/CD", "Vercel", "Docker", "Postman"],
  },
  {
    title: "Specialized",
    skills: ["Bluetooth (BLE)", "OCR/MRZ Scanning", "Apple Pay"],
  },
];

export const buildTechnologies = [
  "TypeScript",
  "JavaScript",
  "Swift",
  "Python",
  "React Native",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
  "Redux",
  "Redux Saga",
  "Tailwind CSS",
  "AWS",
  "Docker",
  "BLE & IoT",
  "OCR & MRZ",
  "GraphQL",
  "CI/CD",
  "Vercel",
];

export const languages = [
  { name: "English", level: "Advanced" },
  { name: "Urdu", level: "Intermediate" },
];
