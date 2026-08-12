import diabetesProjectImage from './assets/diabetes-project.png'

export const profile = {
  name: 'Israa Atef Attia',
  title: 'Front-End Developer | React.js Developer',
  location: 'Cairo, Egypt',
  phone: '+20 106 264 9484',
  whatsapp: 'https://wa.me/201062649484',
  email: 'israaatef150@gmail.com',
  linkedin: { label: 'linkedin.com/in/israa-atef', url: 'https://linkedin.com/in/israa-atef' },
  github: { label: 'github.com/Israa-Atef150', url: 'https://github.com/Israa-Atef150' },
  behance: { label: 'behance.net/israaatef', url: 'https://www.behance.net/gallery/239917139' },
  summary:
    "Front-End Developer skilled in React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, and Bootstrap, with hands-on experience building responsive, component-based web applications and integrating REST APIs. Meta Front-End Developer Professional Certificate holder and recognized Top Achiever of the Digital Egypt Pioneers Initiative (DEPI). Combines a UI/UX design background (Figma) and programming-instruction experience with strong Git/GitHub, Agile, and problem-solving skills.",
}

export const badges = [
  { label: 'Available', sub: 'for Full-Time', icon: 'dot' },
  { label: 'Frontend', sub: 'React Developer', icon: 'code' },
  { label: 'Digilians', sub: 'MERN Graduate', icon: 'monitor' },
  { label: 'Open to', sub: 'Remote Work', icon: 'briefcase' },
  { label: 'Based in', sub: 'Cairo, Egypt', icon: 'pin' },
]

export const stats = [
  { value: '4+', label: 'Projects Built' },
  { value: '5+', label: 'Certifications Earned' },
  { value: '2', label: 'Internships Completed' },
]

export const about = {
  heading: 'Front-End Developer',
  paragraphs: [
    "I'm Israa Atef, a Front-End Developer with hands-on experience building responsive, component-based web applications using React.js, JavaScript (ES6+), and Tailwind CSS.",
    'I combine a UI/UX design background in Figma with strong programming-instruction experience, REST API integration skills, and an Agile, Git/GitHub-driven workflow. I hold the Meta Front-End Developer Professional Certificate and was recognized as a Top Achiever of the Digital Egypt Pioneers Initiative (DEPI).',
  ],
  checklist: [
    'Clean Code & Best Practices',
    'User Experience Focused',
    'Component-Based Architecture',
    'Responsive & Accessible Design',
  ],
  facts: [
    { label: 'Experience', value: 'Frontend Internships' },
    { label: 'Focus', value: 'React.js Development' },
    { label: 'Specialization', value: 'UI/UX + Front-End' },
    { label: 'Location', value: 'Cairo, Egypt' },
  ],
}

export const experience = [
  {
    role: 'Programming Instructor (Hourly)',
    org: 'eYouth',
    period: '2026 – Present',
    bullets: [
      "Deliver engaging, age-appropriate programming sessions that simplify technical concepts and build students' logical thinking and problem-solving skills.",
    ],
  },
  {
    role: 'MERN Stack Developer Intern',
    org: 'Digilians – Digital Pioneers Initiative (Egyptian Military Academy)',
    period: 'Feb 2026 – Jun 2026',
    bullets: [
      'Built responsive React.js applications using JavaScript ES6+ and component-based architecture.',
      'Collaborated in an Agile team with Git/GitHub and accessibility best practices.',
    ],
  },
  {
    role: 'Software Development Intern',
    org: 'Affinity Information Technology',
    period: 'Sep 2025 – Jan 2026',
    bullets: [
      'Performed software testing, application validation, and CMS content updates.',
      'Supported reliable deployment within an Agile team.',
    ],
  },
]

export const education = {
  degree: 'Bachelor of Management Information Systems (MIS)',
  school: 'High Institute for Computer and Management Information Systems (HICMIS)',
  period: 'Graduated 2025',
  grade: 'Excellent',
}

export const achievements = [
  {
    title: 'Top Achiever — Digital Egypt Pioneers Initiative (DEPI)',
    desc: "Recognized among Egypt's top-performing students; honored by the Ministry of Communications and Information Technology (MCIT) at the official graduation ceremony.",
  },
  {
    title: 'Meta Front-End Developer Professional Certificate',
    desc: 'Completed the Meta Professional Certificate (Coursera): HTML, CSS, JavaScript, React, Advanced React, Git/GitHub, Responsive Design, UI/UX.',
  },
  {
    title: 'Top Student — HICMIS',
    desc: 'Ranked among the top-performing students at the High Institute for Computer and Management Information Systems.',
  },
]

export const projects = [
  {
    title: 'Ishraq Learning Management System',
    subtitle: 'Graduation Project',
    description:
      'A scalable, responsive LMS interface with reusable React components and REST API integration, built in partnership with backend developers on core platform features.',
    tags: ['React.js', 'Tailwind CSS', 'Laravel', 'REST APIs'],
    github: 'https://github.com/Israa-Atef150/NextGen-Academy',
    demo: null,
    cover: 'linear-gradient(135deg,#2b2450,#7C6FF0)',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=60',
  },
  {
    title: 'Fresh Cart',
    subtitle: 'E-Commerce Application',
    description:
      'A responsive e-commerce app with REST API-driven product and category rendering, authentication, and protected routes via React Router.',
    tags: ['React.js', 'Bootstrap', 'Axios', 'React Router'],
    github: 'https://github.com/Israa-Atef150/FreshCart',
    demo: null,
    cover: 'linear-gradient(135deg,#1c2b4a,#4a7bd6)',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=60',
  },
  {
    title: 'Land Choice',
    subtitle: 'Country Comparison Tool',
    description:
      'A responsive country-comparison tool with reusable React components and Tailwind layouts, built collaboratively with Git/GitHub version control.',
    tags: ['React.js', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/reemhaitham12/LandChoice-Digilians',
    demo: 'https://land-choice-digilians.vercel.app',
    cover: 'linear-gradient(135deg,#2a1f3d,#8b6fd6)',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=60',
  },
  {
    title: 'Diabetes & Blood Pressure Patient App',
    subtitle: 'UI/UX Case Study',
    description:
      'A user-centered healthcare app: user flows, wireframes, and validated interactive prototypes designed to help patients track chronic conditions.',
    tags: ['Figma', 'Wireframing', 'Prototyping', 'User Research'],
    github: null,
    demo: 'https://www.behance.net/gallery/239917139',
    demoLabel: 'View on Behance',
    cover: 'linear-gradient(135deg,#3d1f2e,#d67ba7)',
    image: diabetesProjectImage,
  },
]

export const techStack = [
  'JavaScript', 'HTML5', 'CSS3', 'React.js', 'React Router', 'Axios',
  'Tailwind CSS', 'Bootstrap', 'REST APIs', 'JSON', 'Local Storage',
  'Git', 'GitHub', 'VS Code', 'Postman', 'Vite', 'npm', 'Figma',
]

export const certifications = [
  { org: 'Meta × Coursera', title: 'Front-End Developer Professional Certificate', date: 'May 2026' },
  { org: 'Digital Egypt Pioneers Initiative (MCIT)', title: 'UI & UX Web Designer', date: 'Jun 2025 – Dec 2025' },
  { org: 'Information Technology Institute (ITI)', title: 'Front-End Web Development using React.js (120 Hrs)', date: 'Jul – Aug 2024' },
  { org: 'Information Technology Institute (ITI)', title: 'Full Stack Web Development using .NET (120 Hrs)', date: 'Jul – Aug 2024' },
  { org: 'National Telecommunication Institute (NTI)', title: 'Web Design', date: 'Sep – Oct 2024' },
]

export const certificatesDriveUrl = 'https://drive.google.com/drive/folders/1dtmk1w9_5UOK6KVeyjNX4HF3wNH9YLbI?usp=sharing'

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'B2 — Upper-Intermediate' },
  { name: 'Turkish', level: 'Basic' },
]
