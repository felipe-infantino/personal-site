export const profile = {
  name: "Felipe Infantino M",
  title: "Fullstack Engineer",
  email: "felipe.infantino@icloud.com",
  github: {
    label: "github.com/felipe-infantino",
    href: "https://github.com/felipe-infantino",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/felipe-infantino-m-7066b8198",
  },
  summary:
    "Results-driven software engineer with 7+ years of experience designing, building, and deploying scalable web applications. Passionate about modern web technologies and committed to clean, efficient, maintainable code.",
};

export type Job = {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    role: "Fullstack Developer",
    company: "DeepUp GmbH",
    location: "Bonn",
    period: "2022 – 2026",
    highlights: [
      "Built an internal 3D tool for documenting underground pipelines using React.js, Three.js, and a Spring Boot backend.",
      "Developed an internal admin application with role-based access control for specialized administrative operations.",
    ],
  },
  {
    role: "Fullstack Developer",
    company: "Codecentric AG",
    location: "Berlin",
    period: "2020 – 2022",
    highlights: [
      "Co-developed the React.js frontend for SHERLOQ — a tool for manually correcting AI-misclassified datasets, integrated into a Camunda workflow.",
      "Co-built an IoT people-counting system with a React.js frontend, AWS Lambda backend, and custom Raspbian image generation for Raspberry Pi sensors.",
    ],
  },
  {
    role: "Co-Founder & Fullstack Developer",
    company: "Peqas GmbH",
    location: "Berlin",
    period: "2018 – 2020",
    highlights: [
      "Independently built a web-based desktop page builder with a drag-and-drop tile system for easy website creation.",
      "Stack: Angular, Firebase, and Nest.js.",
    ],
  },
  {
    role: "Java Developer",
    company: "PIKETEC GmbH",
    location: "Berlin",
    period: "2017 – 2018",
    highlights: [
      "Developed a distributed system with a Jenkins plugin for automatic distribution and parallel execution of TPT test suites.",
    ],
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["TypeScript", "Python", "Java"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "Shadcn", "MUI"],
  Backend: ["Nest.js", "FastAPI", "Spring Boot", "REST", "WebSockets", "JWT"],
  Databases: ["PostgreSQL", "MongoDB", "Redis"],
  "Cloud & Infra": ["AWS", "EC2", "S3", "RDS", "Lambda", "VPC", "IAM"],
  "DevOps / CI/CD": ["GitHub Actions", "Docker", "Terraform"],
  "AI & ML": ["LLM Integration", "LangGraph", "RAG", "Mastra"],
  Testing: ["React Testing Library", "Playwright", "Pytest"],
  Methodology: ["Agile / Scrum", "Requirements Engineering", "Technical Design"],
};

export type Degree = {
  degree: string;
  institution: string;
  period: string;
};

export const education: Degree[] = [
  {
    degree: "B.Sc. Computer Science",
    institution: "Technische Universität Berlin",
    period: "2017 – 2022",
  },
  {
    degree: "Studienkolleg",
    institution: "Technische Universität Darmstadt",
    period: "2016 – 2017",
  },
  {
    degree: "High School Diploma",
    institution: "Deutsche Schule Medellín, Colombia",
    period: "2002 – 2015",
  },
];
