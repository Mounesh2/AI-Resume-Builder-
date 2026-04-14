export interface ResumeData {
  personal: {
    name: string;
    email: string;
    phone: string;
    location: string;
  };
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: string;
  categorizedSkills: CategorizedSkills;
  links: {
    github: string;
    linkedin: string;
  };
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  techStack: string[];
  description: string;
  link: string;
  githubUrl: string;
  liveUrl: string;
}

export interface CategorizedSkills {
  technical: string[];
  soft: string[];
  tools: string[];
}

const STORAGE_KEY = 'resume_data';

export const emptyResume: ResumeData = {
  personal: { name: '', email: '', phone: '', location: '' },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: '',
  categorizedSkills: { technical: [], soft: [], tools: [] },
  links: { github: '', linkedin: '' },
};

export const sampleResume: ResumeData = {
  personal: {
    name: 'Arjun Mehta',
    email: 'arjun.mehta@email.com',
    phone: '+91 98765 43210',
    location: 'Bangalore, India',
  },
  summary:
    'Full-stack developer with 3+ years of experience building scalable web applications. Passionate about clean architecture, developer experience, and shipping products that matter.',
  education: [
    {
      id: '1',
      institution: 'Indian Institute of Technology, Bangalore',
      degree: 'B.Tech',
      field: 'Computer Science & Engineering',
      startDate: '2018',
      endDate: '2022',
    },
  ],
  experience: [
    {
      id: '1',
      company: 'Flipkart',
      role: 'Software Engineer II',
      startDate: 'Jan 2023',
      endDate: 'Present',
      description:
        'Built microservices for order management system handling 50K+ orders/day. Led migration from monolith to event-driven architecture using Kafka.',
    },
    {
      id: '2',
      company: 'Zoho',
      role: 'Software Engineer',
      startDate: 'Jul 2022',
      endDate: 'Dec 2022',
      description:
        'Developed REST APIs for CRM module. Improved API response time by 40% through query optimization and Redis caching.',
    },
  ],
  projects: [
    {
      id: '1',
      name: 'DevTracker',
      techStack: ['React', 'Node.js', 'PostgreSQL'],
      description:
        'A developer productivity dashboard that tracks coding hours, PRs merged, and learning goals.',
      link: '',
      githubUrl: 'https://github.com/arjun/devtracker',
      liveUrl: '',
    },
    {
      id: '2',
      name: 'QuickDeploy',
      techStack: ['Go', 'Docker', 'AWS'],
      description:
        'CLI tool for one-command deployment of containerized apps to AWS ECS with zero-downtime rolling updates.',
      link: '',
      githubUrl: 'https://github.com/arjun/quickdeploy',
      liveUrl: '',
    },
  ],
  skills: 'React, TypeScript, Node.js, Python, PostgreSQL, Redis, Docker, Kafka, AWS, Git',
  categorizedSkills: {
    technical: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL'],
    soft: ['Team Leadership', 'Problem Solving'],
    tools: ['Git', 'Docker', 'AWS', 'Kafka', 'Redis'],
  },
  links: {
    github: 'https://github.com/arjunmehta',
    linkedin: 'https://linkedin.com/in/arjunmehta',
  },
};

let uid = 100;
export const generateId = () => String(++uid);

export function getResumeData(): ResumeData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyResume;
    const parsed = JSON.parse(raw);
    // Backward compat: ensure categorizedSkills exists
    if (!parsed.categorizedSkills) {
      parsed.categorizedSkills = { technical: [], soft: [], tools: [] };
    }
    // Backward compat: ensure projects have new fields
    if (parsed.projects) {
      parsed.projects = parsed.projects.map((p: any) => ({
        ...p,
        techStack: Array.isArray(p.techStack) ? p.techStack : (p.techStack ? p.techStack.split(',').map((s: string) => s.trim()).filter(Boolean) : []),
        githubUrl: p.githubUrl ?? '',
        liveUrl: p.liveUrl ?? '',
      }));
    }
    return parsed;
  } catch {
    return emptyResume;
  }
}

export function saveResumeData(data: ResumeData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
