export const personalInfo = {
  name: "Shoaib Akhtar",
  shortName: "Shoaib",
  title: "Java Backend & Full Stack Developer",
  location: "Delhi, India",
  email: "shoaibakhtar14082002@gmail.com",
  github: "https://github.com/shoaib6875",
  linkedin: "https://www.linkedin.com/in/shoaib-akhtar-a8a07b220/",
  resume: "/Shoaib_Akhtar_Resume.pdf",

  roles: [
    "Java Backend Developer",
    "Full Stack Developer",
    "Cloud & DevOps Engineer",
    "Software Engineer",
  ],

  tagline:
    "Final-year B.Tech student at MSIT, Delhi, building full-stack products and cloud-powered systems.",
};


export const about = {
  intro: `Final-year B.Tech student at Maharaja Surajmal Institute of Technology (MSIT), Delhi (2027 batch), with a Diploma in Computer Engineering from Jamia Millia Islamia.`,
  body: `At Ikeda Limited (Finkeda), I worked with AWS EC2/RDS, auto-scaling, CI/CD pipelines, and Kibana log syncing. I build backend and full-stack applications with Java, React, Python, and cloud technologies.`,
  closing: `I enjoy building reliable backend systems and polished full-stack products.`,
  currentlyExploring: ["Spring Boot", "Cloud infrastructure", "AI workflows"],
  stats: [
    { label: "Education", value: "MSIT · 2027" },
    { label: "Focus", value: "Backend & Full-Stack" },
    { label: "Cloud", value: "AWS / DevOps" },
  ],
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
    name: "IncidentIQ",
    shortName: "IncidentIQ",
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
    liveUrl: null,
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
    role: "DevOps / Cloud Intern",
    company: "Ikeda Limited (Finkeda)",
    location: "India",
    type: "Internship",
    description:
      "Worked on AWS cloud infrastructure, CI/CD automation, application deployments, and centralized log syncing.",
    responsibilities: [
      "Worked with AWS EC2 and RDS",
      "Configured and supported auto-scaling",
      "Assisted with CI/CD pipelines",
      "Synced and investigated application logs using Kibana",
    ],
  },
];

export const education = [
  {
    degree: "Diploma in Computer Engineering",
    institution: "Jamia Millia Islamia, Delhi",
    field: "Computer Science Engineering",
    status: "Completed Jan 2024",
  },
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Maharaja Surajmal Institute of Technology (MSIT), Delhi",
    field: "Computer Science / Information Technology",
    status: "Aug 2024 - May 2027",
    highlight: "Final-year student · 2027 batch",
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
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
