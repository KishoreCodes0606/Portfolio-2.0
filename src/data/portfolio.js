// All editable content lives here. A link left as '' renders as a "not added yet" placeholder.

export const profile = {
  name: 'Utsav Kishore Ojha',
  brand: 'UTSAV.DEV',
  title: 'Full Stack Developer',
  specialization: 'MERN Stack Development',
  location: 'Pakur, Jharkhand, India',
  availability: 'Open to opportunities',
  email: 'kishoreutsav04@gmail.com',
  // Paste the access key from web3forms.com here to have the contact form deliver straight to your inbox.
  // It is meant to be public. While it is empty, the form opens the visitor's email app instead.
  web3formsKey: '',
  github: 'https://github.com/KishoreCodes0606',
  linkedin: 'https://linkedin.com/in/utsav-ojha',
  resume: '/Utsav_Kishore_Ojha_Resume.pdf',
  resumeFileName: 'Utsav_Kishore_Ojha_Resume.pdf',
  photo: '/profilepic/profile-720.jpg',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  lead: 'I build web applications end to end: the interface, the API behind it, and the database underneath.',
  paragraphs: [
    'I am a final-year Computer Science and Engineering student at BCET, working mainly with MongoDB, Express.js, React.js and Node.js.',
    'My approach is to get the structure right first: clear MVC boundaries, predictable APIs and layouts that hold up on any screen size.',
  ],
  interests: ['Full stack web apps', 'REST API design', 'Authentication and sessions', 'Database modelling', 'Responsive interfaces', 'Open source'],
  facts: [
    { label: 'Degree', value: 'B.Tech, Computer Science and Engineering' },
    { label: 'College', value: 'Bengal College of Engineering and Technology (BCET)' },
    { label: 'University', value: 'MAKAUT' },
    { label: 'Status', value: 'Final-year student' },
    { label: 'Based in', value: 'Pakur, Jharkhand, India' },
  ],
}

export const stack = [
  { key: 'frontend', title: 'Frontend Development', note: 'What people see and touch', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Angular', 'Vue.js', 'Tailwind CSS'] },
  { key: 'backend', title: 'Backend Development', note: 'Servers and APIs', items: ['Node.js', 'Express.js', 'Flask', 'REST APIs'] },
  { key: 'database', title: 'Databases', note: 'Documents and relations', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'Firebase', 'SQL'] },
  { key: 'languages', title: 'Programming Languages', note: 'Fundamentals', items: ['Java', 'C', 'Python'] },
  { key: 'tools', title: 'Tools & Platforms', note: 'Daily workbench', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'MongoDB Compass', 'Figma'] },
  { key: 'concepts', title: 'Core Computer Science Concepts', note: 'How it fits together', items: ['MVC Architecture', 'Authentication', 'Session Management', 'Responsive Web Design', 'API Integration', 'Database Management'] },
]

// image: the .svg files are illustrations. Replace one with a real screenshot, e.g. '/projects/smartlearn.png'
export const projects = [
  {
    title: 'SmartLearn',
    subtitle: 'AI-Powered Learning Management System',
    description: 'A learning management platform with student, faculty and administrative dashboards, covering attendance, examinations, academic performance and student management.',
    tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Python', 'FastAPI', 'AI/LLM APIs'],
    image: '/projects/smartlearn.svg', github: 'https://github.com/KishoreCodes0606/LMS-System',
  },
  {
    title: 'AI-Powered Developer Productivity and Code Security Tool',
    subtitle: 'AI code review platform',
    description: 'Automates source code analysis to find security vulnerabilities and code quality issues, with AI-assisted remediation, PR summaries and code health assessment.',
    tags: ['React.js', 'Python', 'Flask', 'SQLite', 'REST APIs', 'Python AST', 'Radon', 'Javalang', 'RAG', 'BM25', 'Pytest', 'ReportLab'],
    image: '/projects/code-security.svg', github: 'https://github.com/KishoreCodes0606/Code_Review_Module',
  },
  {
    title: 'Task Management Portal',
    subtitle: 'Role-based dashboards',
    description: 'Dashboards for Admin, Team Leader and Team Member, covering task assignment, progress tracking, deadlines and attendance.',
    tags: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
    image: '/projects/task-portal.svg', github: 'https://github.com/KishoreCodes0606/Team-collaboration-management-dashboard',
  },
]

export const experience = [
  { when: 'July 2026 – Oct 2026', role: 'Full Stack Developer Intern / Project Lead', org: 'TN Nexora Technologies Pvt. Ltd.', kind: 'Internship', points: [] },
  { when: '2026', role: 'Contributor', org: 'GirlScript Summer of Code (GSSoC)', kind: 'Open source', points: [] },
  { when: '', role: 'Campus Ambassador', org: 'AI Academia', kind: 'Community', points: [] },
  { when: '', role: 'Organiser', org: 'CyberCell Club, BCET', kind: 'Campus club', points: [] },
]

export const education = [
  { title: 'B.Tech in Computer Science and Engineering', place: 'Bengal College of Engineering and Technology · MAKAUT', when: 'Aug 2023 – 2027', note: 'Final year' },
  { title: 'Senior Secondary (Class XII)', place: 'Delhi Public School, Pakur', when: '2023', note: '' },
  { title: 'Secondary (Class X)', place: 'Delhi Public School, Pakur', when: '2021', note: '' },
]

export const certificates = [
  { title: 'Web Development Fundamentals', org: 'Educative', file: '/pdfs/educative web dev cer.pdf' },
  { title: 'Cyber Job Simulation', org: 'Deloitte', file: '/pdfs/deloitte.pdf' },
  { title: 'Technoverse 2026 (participation)', org: 'Cognizant', file: '/pdfs/participation-cert-ce43c780.pdf' },
  { title: 'Introduction to Artificial Intelligence', org: 'Infosys Springboard', file: '/pdfs/47c74949-0926-40ce-95e2-c54beb7e2a95.pdf' },
]
