// All content is taken from Rayapureddy_Nithin_Resume.pdf and the project brief.
// Edit this one file to update the site.

export const profile = {
  name: 'Nithin Rayapureddy',
  firstName: 'Nithin',
  email: 'rayapureddynithin@gmail.com',
  phone: '+91 9347555831',
  website: 'https://rnithin.in',
  linkedin: 'https://www.linkedin.com/in/nithin-rayapureddy-7202462a4/',
  github: 'https://github.com/Rnithins',
  leetcode: '',
  resume: '/Rayapureddy_Nithin_Resume.pdf',
  // Drop your photo at public/profile.jpg — a monogram is shown until then.
  photo: '/profile.png',
  location: 'Vadodara, Gujarat · India',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export type SkillGroup = { title: string; icon: string; items: string[] }

export const skills: SkillGroup[] = [
  { title: 'Programming', icon: 'code', items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'Bash'] },
  { title: 'AI & Machine Learning', icon: 'brain', items: ['Scikit-learn', 'Pandas', 'NumPy', 'Hugging Face Transformers', 'LLMs', 'RAG', 'AI Automations'] },
  { title: 'Backend Development', icon: 'server', items: ['Node.js', 'Flask', 'Django REST Framework', 'REST APIs'] },
  { title: 'Frontend Development', icon: 'layout', items: ['Angular', 'React', 'HTML', 'CSS', 'JavaScript'] },
  { title: 'Cloud & DevOps', icon: 'cloud', items: ['AWS EC2', 'AWS S3', 'Docker', 'GitHub Actions', 'Linux'] },
  { title: 'Core Computer Science', icon: 'cpu', items: ['DSA', 'OOP', 'DBMS', 'Operating Systems'] },
  { title: 'Tools', icon: 'wrench', items: ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code', 'Postman', 'Playwright', 'n8n'] },
]

export type Project = {
  name: string
  tagline: string
  points: string[]
  tech: string[]
  github?: string
  demo?: string
  featured?: boolean
}

// Add `github` / `demo` URLs to show the link buttons on a card.
const allProjects: Project[] = [
  {
    name: 'VisaPredict',
    tagline: 'AI-Based Visa Approval Prediction System',
    points: [
      'Predicts visa approval outcomes using machine learning.',
      'Analyzes applicant information and feedback using NLP.',
      'Estimates visa processing time.',
      'Surfaces insights through an intuitive dashboard.',
    ],
    tech: ['Python', 'Machine Learning', 'NLP', 'Dashboard'],
    github: 'https://github.com/Rnithins/AI-Enabled-Visa-Status-Prediction-and-Processing-Time-Estimator',
    demo: 'https://ai-enabled-visa-status-prediction-and-tw03.onrender.com',
  },
  {
    name: 'MetroFlowNet',
    tagline: 'Adaptive Multi-Feature Fusion for Passenger Movement Prediction',
    points: [
      'Predicts metro passenger movement from historical smart-card transactions.',
      'Automated Origin–Destination matrix generation pipeline.',
      'Adaptive feature fusion of temporal, spatial and contextual features.',
      'Visualizes passenger flow with interactive heatmaps.',
    ],
    tech: ['Python', 'Deep Learning', 'Feature Fusion', 'Data Visualization'],
    github: 'https://github.com/Rnithins/MetroFlow-Predictor_OD',
  },
  {
    name: 'JobGrid AI',
    tagline: 'Universal ATS Job Application Agent',
    points: [
      'Intelligent job application automation across multiple ATS platforms.',
      'AI-powered form filling and dropdown selection.',
      'Database-driven credential management.',
      'Automated multi-step application workflows.',
    ],
    tech: ['Playwright', 'LLMs', 'Automation', 'Database'],
  },
  {
    name: 'Voice Stress Prediction',
    tagline: 'AI-Based Voice Stress Assessment',
    points: [
      'AI-based voice stress prediction application.',
      'Interactive stress assessment flow.',
      'Machine learning model integration.',
    ],
    tech: ['Angular', 'Node.js', 'Machine Learning'],
    github: 'https://github.com/Rnithins/AI_based_mental_stress_detector',
  },
  {
    name: 'Email Marketing Engine',
    tagline: 'Email Marketing Management Platform',
    points: [
      'Contact importing and validation.',
      'CSV / Excel processing using Python.',
      'Queue-backed, cache-aware service architecture.',
    ],
    tech: ['FastAPI', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Python'],
    github: 'https://github.com/Rnithins/email_engine',
  },
  {
    name: 'Smart Crop',
    tagline: 'AI-Based Crop Recommendation System · SIH Hackathon',
    points: [
      'Led a 4-member team building a Random Forest crop recommender.',
      '92% accuracy on a 10-class task across 8,000+ agricultural records.',
      '20-point improvement over a logistic regression baseline.',
    ],
    tech: ['Python', 'Random Forest', 'Machine Learning'],
    github: 'https://github.com/Rnithins/SIH_087',
  },
  {
    name: 'Skill Sense AI',
    tagline: 'AI-Powered Skill Analysis Platform',
    points: [
      'Improved recommendations by 25% with ML-driven analysis.',
      'Structured data pipelines handling 100+ test cases.',
      'Feature engineering improved model performance by 15%.',
    ],
    tech: ['Python', 'Machine Learning', 'React'],
    github: 'https://github.com/Rnithins/SkillSense-AI',
  },
  {
    name: 'Conversational Data Analysis with LLMs',
    tagline: 'VOIS & Vodafone Idea Foundation Virtual Internship 2025',
    points: [
      'Major project for the internship organized by VOIS and Vodafone Idea Foundation with Edunet Foundation and AICTE.',
      'Conversational, LLM-assisted data analysis in a Jupyter notebook.',
    ],
    tech: ['Python', 'LLMs', 'Jupyter Notebook'],
    github: 'https://github.com/Rnithins/VOIS_AICTE_Oct2025_MajorProject_Rayapueddy-Nithin',
  },
]

// Display order — first three are shown as featured.
const order = ['MetroFlowNet', 'Skill Sense AI', 'JobGrid AI', 'Smart Crop', 'VisaPredict', 'Voice Stress Prediction', 'Email Marketing Engine']
const rank = (n: string) => (order.indexOf(n) === -1 ? order.length : order.indexOf(n))
export const projects: Project[] = [...allProjects]
  .sort((a, b) => rank(a.name) - rank(b.name))
  .map((p, i) => ({ ...p, featured: i < 3 }))

export type TimelineItem = {
  kind: 'Internship' | 'Leadership' | 'Hackathon' | 'Achievement'
  title: string
  org: string
  period: string
  points: string[]
}

export const timeline: TimelineItem[] = [
  {
    kind: 'Internship',
    title: 'Automation Intern',
    org: 'Cluco.ai · Remote',
    period: 'Aug 2026 – Present',
    points: [
      'Developed a job application automation system using Playwright to automate forms and application workflows across ATS platforms.',
      'Implemented LLM-based field detection and verification to handle dynamic, unknown and changing form fields.',
      'Automated multi-step actions and page-state handling — Apply, Next, Save, Continue, Sign In and file uploads.',
    ],
  },
  {
    kind: 'Internship',
    title: 'AI / ML Intern',
    org: 'Infosys Springboard · Remote',
    period: 'Nov 2025 – May 2026',
    points: [
      'Worked on a Machine Learning-based Visa Approval Prediction and Processing System, focusing on end-to-end application development and workflow automation.',
      'Designed and optimized a Visa Management System handling 10,000+ applications, improving data accuracy by 30% and reducing processing time by 50–60% through automated document verification, real-time status tracking and streamlined data validation.',
    ],
  },
  {
    kind: 'Internship',
    title: 'Web Development Intern',
    org: 'ShadowFox',
    period: '1 month',
    points: ['Web development internship.'],
  },
  {
    kind: 'Leadership',
    title: 'Google Student Ambassador',
    org: 'Google · Parul University',
    period: 'Current',
    points: ['Representing Google on campus and helping fellow students learn about and use Google technologies.'],
  },
  {
    kind: 'Hackathon',
    title: 'Smart India Hackathon 2025',
    org: 'Ministry of Education, Govt. of India',
    period: '2025',
    points: ['Advanced through university-level selection rounds with Smart Crop, an AI-based crop recommendation system.'],
  },
  {
    kind: 'Achievement',
    title: '250+ problems solved on LeetCode',
    org: 'Top 25%',
    period: 'Ongoing',
    points: ['Consistent practice in data structures and algorithms.'],
  },
]

export const education = [
  {
    degree: 'B.Tech — Computer Science Engineering (AI & ML)',
    school: 'Parul University, Vadodara, Gujarat',
    period: '2023 – 2027',
    score: 'CGPA 7.89',
  },
  {
    degree: 'Intermediate (XII)',
    school: 'Narayana Junior College, Visakhapatnam',
    period: '2021 – 2023',
    score: '83.1%',
  },
  {
    degree: 'Schooling (X)',
    school: 'St. Francis de Sales School, Visakhapatnam',
    period: '2021',
    score: '96.5%',
  },
]

export const certifications: { name: string; issuer: string; detail?: string }[] = [
  { name: 'AI Engineering Professional', issuer: 'TCS · Professional Certificate' },
  { name: 'Machine Learning Specialization', issuer: 'DeepLearning.AI' },
  { name: 'Computer Networks & Internet Protocols', issuer: 'NPTEL', detail: '8 weeks · TCP/IP and routing' },
  { name: 'Artificial Intelligence Foundations', issuer: 'Infosys Springboard' },
  { name: 'Machine Learning Concepts', issuer: 'Infosys Springboard', detail: 'Supervised learning' },
  { name: 'Data Science & Analytics', issuer: 'Infosys Springboard' },
  { name: 'Python Programming', issuer: 'Infosys Springboard' },
]

const uniqueTech = new Set(skills.flatMap((g) => g.items))

export const stats = [
  { value: `${projects.length}`, label: 'AI & Full Stack Projects' },
  { value: `${uniqueTech.size}+`, label: 'Technologies & Tools' },
  { value: '2027', label: 'B.Tech Graduation' },
]
