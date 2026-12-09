export type SkillCategory =
  | 'All'
  | 'Python & Libraries'
  | 'ML & Data Science'
  | 'Generative AI';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  focus: string;
}

export type ProjectStatus = 'Completed' | 'Upcoming';

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  status: ProjectStatus;
  technologies: string[];
  summary: string;
  architectureSteps: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
}

export const RESUME_ASSET = {
  url: '/assets/aistudio/Roshni_Nayak_SDE_Resume_469a65c6.pdf',
  downloadFilename: 'Roshni_Nayak_Resume.pdf',
};

export const PROFILE = {
  name: 'Roshni Nayak',
  title: 'Data Science Fresher | Machine Learning | Generative AI',
  intro:
    'I am a Computer Science graduate passionate about Data Science, Machine Learning and Generative AI. I enjoy working with data, building machine learning models and exploring AI-powered solutions.',
  location: 'Indore, Madhya Pradesh',
  education: {
    degree: 'Bachelor of Technology (B.Tech), Computer Science and Engineering',
    institution: 'Chameli Devi Group of Institutions, Indore',
    period: '2022–2026',
    graduationYear: '2026',
    cgpa: '7.86 / 10',
    secondary: {
      level: 'Class XII, MP Board',
      school: 'Govt. Higher Secondary School, Bangarda, Khargone',
      year: '2022',
      score: '74%',
    },
  },
  training: {
    program: 'Python with Machine Learning Training Program',
    institution: 'Chameli Devi Group of Institutions (CDGI), Indore',
    period: 'March 2025 – April 2025',
  },
  experience: {
    role: 'Python Developer Intern',
    company: 'InfoTact Solutions',
    period: 'July 2026 – October 2026',
    description:
      'Completed a Python Developer internship at InfoTact Solutions, working on Python-based software tasks, data handling, and collaborative development workflows.',
    highlights: [
      'Developed and worked on Python-based software tasks using programming fundamentals and object-oriented concepts.',
      'Used Python libraries including Pandas and NumPy in project-related tasks.',
      'Practiced version control and collaborative workflows using Git and GitHub.',
      'Debugged code and worked with team members to complete assigned project deliverables.',
    ],
  },
  contact: {
    email: 'rn7142462@gmail.com',
    phone: '+91 9343155610',
    linkedin: 'https://www.linkedin.com/in/roshni-nayak-543885270/',
    github: 'https://github.com/Roshni123-gif',
  },
};

export const HERO_VISUAL = {
  src: '/src/assets/images/hero_neural_topology_1796828682751.jpg',
  alt: 'Abstract geometric data manifold representing machine learning and data science modeling',
};

export const SKILLS: SkillItem[] = [
  { name: 'Python', category: 'Python & Libraries', focus: 'Core Language & OOP' },
  { name: 'Pandas', category: 'Python & Libraries', focus: 'Data Manipulation' },
  { name: 'NumPy', category: 'Python & Libraries', focus: 'Numerical Computing' },
  { name: 'Scikit-learn', category: 'Python & Libraries', focus: 'ML Model Pipelines' },
  { name: 'Matplotlib', category: 'Python & Libraries', focus: 'Data Visualization' },
  { name: 'Streamlit', category: 'Python & Libraries', focus: 'Interactive Python UI' },
  { name: 'FastAPI', category: 'Python & Libraries', focus: 'Python REST APIs' },
  { name: 'Flask', category: 'Python & Libraries', focus: 'Python Web Backends' },
  { name: 'Git & GitHub', category: 'Python & Libraries', focus: 'Version Control' },

  { name: 'Machine Learning', category: 'ML & Data Science', focus: 'Supervised & Unsupervised' },
  { name: 'Data Analysis', category: 'ML & Data Science', focus: 'Exploratory Insights' },
  { name: 'Statistics', category: 'ML & Data Science', focus: 'Inferential Foundations' },
  { name: 'Probability', category: 'ML & Data Science', focus: 'Stochastic Reasoning' },
  { name: 'K-Means Clustering', category: 'ML & Data Science', focus: 'Customer Segmentation' },
  { name: 'PCA', category: 'ML & Data Science', focus: 'Dimensionality Reduction' },
  { name: 'Feature Scaling', category: 'ML & Data Science', focus: 'Data Preprocessing' },
  { name: 'SQL & MySQL', category: 'ML & Data Science', focus: 'Relational Queries & DBMS' },

  { name: 'Generative AI', category: 'Generative AI', focus: 'AI-Powered Solutions' },
  { name: 'LLMs', category: 'Generative AI', focus: 'Large Language Models' },
  { name: 'Prompt Engineering', category: 'Generative AI', focus: 'Structured Prompting' },
  { name: 'Embeddings', category: 'Generative AI', focus: 'Vector Representations' },
  { name: 'RAG', category: 'Generative AI', focus: 'Retrieval-Augmented Generation' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'customer-segmentation',
    title: 'Customer Segmentation',
    domain: 'Unsupervised Machine Learning',
    status: 'Completed',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'K-Means', 'PCA'],
    summary:
      'Machine learning project built to group customers based on purchasing-related features using feature scaling, PCA dimensionality reduction, and K-Means clustering.',
    architectureSteps: [
      'Performed data preprocessing and feature scaling using Pandas and NumPy',
      'Applied K-Means clustering and PCA to support customer segmentation',
      'Built cluster visualizations with Matplotlib to inspect distinct customer groups',
    ],
    image: '/src/assets/images/project_customer_clusters_1796828684445.jpg',
    imageAlt: '3D cluster scatter visualization along principal component axes',
    githubUrl: 'https://github.com/Roshni123-gif',
  },
  {
    id: 'bank-management-system',
    title: 'Bank Management System',
    domain: 'Python Application & UI',
    status: 'Completed',
    technologies: ['Python', 'Streamlit', 'JSON'],
    summary:
      'Python-based banking application with a Streamlit user interface supporting account lifecycle operations and structured JSON persistence.',
    architectureSteps: [
      'Built a Python-based banking application with an interactive Streamlit user interface',
      'Implemented account creation, deposits, withdrawals, viewing details, updating, and deletion',
      'Used JSON file handling to store and manage account data reliably',
    ],
    image: '/src/assets/images/project_bank_ledger_1796828683008.jpg',
    imageAlt: 'Isometric architectural representation of structured data storage layers',
    githubUrl: 'https://github.com/Roshni123-gif',
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    domain: 'AI Backend Engineering',
    status: 'Upcoming',
    technologies: ['Python', 'FastAPI', 'MySQL'],
    summary:
      'Upcoming AI-driven resume analysis platform architected with FastAPI and MySQL to parse candidate resumes and surface structured skill and role alignment.',
    architectureSteps: [
      'REST API endpoints engineered with Python and FastAPI',
      'Structured resume parsing and AI-assisted evaluation pipeline',
      'Relational persistence layer in MySQL for candidate profiles and analysis history',
    ],
    image: '/src/assets/images/project_ai_analyzer_1796828682347.jpg',
    imageAlt: 'Translucent glass document planes passing through a violet and blue light field',
    githubUrl: 'https://github.com/Roshni123-gif',
  },
];
