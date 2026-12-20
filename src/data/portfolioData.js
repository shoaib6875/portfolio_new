export const personalInfo = {
  name: "Shoaib Akhtar",
  shortName: "Shoaib",
  title: "Java Backend & Full Stack Developer",
  location: "Delhi, India",
  email: "sakhtar082003@gmail.com",
  github: "https://github.com/shoaib6875",
  linkedin: "https://www.linkedin.com/in/shoaib-akhtar-a8a07b220/",
  resume: "/Shoaib_Akhtar_Resume.pdf",

  roles: [
    "AI Development",
    "Java Backend Development",
    "AWS & Cloud",
  ],

  tagline:
    "Final-year B.Tech student at MSIT, Delhi, building full-stack products and cloud-powered systems.",
};


export const skills = {
  Backend: [
    { name: "Java", icon: "Coffee" },
    { name: "C++", icon: "Code2" },
    { name: "Python", icon: "Code" },
    { name: "Spring Boot", icon: "Leaf" },
    { name: "FastAPI", icon: "Zap" },
    { name: "REST APIs", icon: "Network" },
  ],
  Frontend: [
    { name: "React.js", icon: "Atom" },
    { name: "Next.js", icon: "Atom" },
    { name: "JavaScript", icon: "FileCode" },
  ],
  Databases: [
    { name: "PostgreSQL", icon: "Database" },
    { name: "MongoDB", icon: "Database" },
  ],
  "Cloud & DevOps": [
    { name: "AWS", icon: "Cloud" },
    { name: "Docker", icon: "Box" },
    { name: "GitHub Actions", icon: "GitBranch" },
    { name: "CI/CD", icon: "RefreshCw" },
  ],
  Tools: [
    { name: "Git", icon: "GitBranch" },
    { name: "GitHub", icon: "Github" },
    { name: "VS Code", icon: "Code2" },
    { name: "Postman", icon: "Send" },
  ],
};

export const projects = [
  {
    id: 1,
    name: "OpsGuard — AI Incident Response Agent",
    shortName: "OpsGuard — AI Incident Response Agent",
    description:
      "Full-stack AI-assisted incident investigation platform using a fixed LangGraph workflow with SSE streaming and simulated rollback approval.",
    status: "Live",
    statusColor: "emerald",
    featured: true,
    image: null,
    liveUrl: "https://incident-iq-six.vercel.app/",
    apiUrl: "https://incident-iq-backend-923c.onrender.com",
    githubUrl: null,
    tech: ["Next.js", "FastAPI", "LangGraph", "FastMCP", "Pydantic", "SSE", "Gemini API"],
    features: [
      "Fixed LangGraph workflow with gated rollback approval",
      "Real-time investigation report via SSE",
      "Pydantic validation with deterministic fallback",
      "FastMCP stdio server integration",
    ],
  },
  {
    id: 2,
    name: "RenewIQ",
    shortName: "RenewIQ",
    description:
      "Full-stack subscription billing and SaaS analytics platform with dynamic invoice generation, plan management, and real-time analytics dashboards.",
    status: "Live",
    statusColor: "emerald",
    featured: true,
    image: null,
    liveUrl: "https://renewiq-smart-billing.netlify.app/",
    githubUrl: "https://github.com/shoaib6875/RenewIQ",
    tech: ["Spring Boot", "PostgreSQL", "React.js", "REST APIs", "GitHub Actions"],
    features: [
      "End-to-end subscription lifecycle management",
      "Business and customer plan management",
      "Dynamic, branded invoice generation",
      "Real-time SaaS analytics and CI/CD",
    ],
  },
  {
    id: 3,
    name: "AI Object Detection System",
    shortName: "AI Object Detection System",
    category: "AI Object Detection",
    description:
      "An AI-powered object detection application that uses YOLOv8 to identify and detect objects from images or video input.",
    status: "Completed",
    statusColor: "blue",
    featured: false,
    image: null,
    liveUrl: null,
    githubUrl: null,
    tech: ["Python", "YOLOv8", "Streamlit"],
    features: [
      "Real-time object detection",
      "Image & video input support",
      "YOLOv8 model integration",
      "Interactive Streamlit UI",
    ],
  },
];

export const experience = [
  {
    role: "Technical Intern – Summer",
    company: "Ikeda Limited",
    companyUrl: "https://www.linkedin.com/company/finkeda/home/",
    location: "Noida, India",
    type: "Internship",
    dates: "Jun 2025 – Aug 2025",
    description:
      "Supported cloud infrastructure, observability, and deployment automation across AWS-based systems.",
    responsibilities: [
      "Managed AWS infrastructure including EC2, S3, and RDS instances.",
      "Configured log syncing and monitoring pipelines using Kibana.",
      "Implemented OS hardening, auto-scaling groups, and CI/CD automation workflows.",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech in Information Technology",
    institution: "Maharaja Surajmal Institute of Technology (MSIT), New Delhi",
    dates: "Aug 2024 – June 2027",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Jamia Millia Islamia (JMI), New Delhi",
    field: "Computer Science Engineering",
    dates: "Feb 2021 – Jan 2024",
  },
];

export const whatIBuild = [
  {
    title: "Backend Systems",
    description: "Building clean APIs, authentication systems and scalable application architectures.",
    icon: "Server",
  },
  {
    title: "Full Stack Products",
    description: "Turning ideas into complete, polished web applications.",
    icon: "Layers",
  },
  {
    title: "Cloud & DevOps",
    description: "Exploring deployment automation, cloud infrastructure and reliable software delivery.",
    icon: "Cloud",
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
