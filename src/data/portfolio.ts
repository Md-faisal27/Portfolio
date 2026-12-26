import type {
  CertificationItem,
  NavItem,
  Profile,
  ProjectItem,
  SkillGroup,
  TimelineItem,
} from '../types/portfolio'

export const PROFILE: Profile = {
  name: 'Mohammed Faisal',
  headline: 'AI/ML & Data Analysis | B.Tech CSE Student',
  oneLineIntro:
    'B.Tech CSE student with hands-on experience in Python, data analysis, and machine learning — seeking an AI/ML or data analysis internship or entry-level role.',
  aboutLead:
    'I am a B.Tech Computer Science & Engineering student at MMMUT Gorakhpur with hands-on experience in Python, data analysis, and machine learning.',
  aboutBody:
    'I am focused on securing an AI/ML or data analysis internship or entry-level role where I can apply analytical thinking, structured problem solving, and collaborative engineering.',
  email: 'intern2027faisal@gmail.com',
  githubUrl: 'https://github.com/Md-faisal27',
  githubLabel: 'github.com/Md-faisal27',
  linkedinUrl: 'https://www.linkedin.com/in/mohammed-f-391a35280/',
  linkedinLabel: 'linkedin.com/in/mohammed-f-391a35280',
  photoUrl: '/assets/profile-photo.jpg',
  resumeUrl: '/assets/Mohammed-Faisal-Resume.pdf',
  resumeFilename: 'Mohammed-Faisal-Resume.pdf',
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'sahayak-ai',
    index: '01',
    name: 'Sahayak AI',
    subtitle: 'Voice-Based Study Platform',
    contextBadges: ['Team Project', 'Supabase', 'DataForge · IIT Kharagpur'],
    summary:
      'Turns syllabus and lecture PDFs into oral exams, flashcards, and structured study guides through a voice-first workflow.',
    highlights: [
      'Adaptive spoken viva with voice commands',
      'Answer scoring with citations from the uploaded source',
      'English, Hindi, and Hinglish support',
      '12-section summaries generated from study material',
      '5-day study schedule planning',
    ],
    thumbnailUrl: '/assets/sahayak-ai-thumbnail.png',
    liveUrl: 'https://sahayak-ai-zenvibecoders.vercel.app/',
  },
  {
    id: 'abtalks',
    index: '02',
    name: 'ABTalks',
    subtitle: '60-Day Developer Challenge Platform',
    contextBadges: ['JavaScript', 'MySQL', 'Vercel'],
    summary:
      'Web platform for structured 60-day developer challenges with progress tracking, gamified consistency, and project submissions.',
    highlights: [
      'Daily challenges and progress tracking',
      'Developer profiles',
      'XP, streaks, and badges',
      'GitHub integration',
      'Project submissions',
    ],
    thumbnailUrl: '/assets/abtalks-thumbnail.png',
    liveUrl: 'https://zenvibecoders.vercel.app/',
  },
]

export const TIMELINE: readonly TimelineItem[] = [
  {
    id: 'exp-webtech',
    kind: 'experience',
    roleOrDegree: 'Intern (AI/ML with Python)',
    organization: 'WebTech Illusion Pvt. Ltd.',
    location: 'Lucknow',
    period: 'Jun 2026 – Jul 2026',
    details: [
      'Used Python, NumPy, and Pandas for data manipulation, numerical computation, and data analysis',
      'Created visualizations with Matplotlib and Seaborn to identify patterns and present findings',
      'Applied data exploration to understand datasets and support data-driven problem solving',
    ],
    tags: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'edu-mmmut',
    kind: 'education',
    roleOrDegree: 'B.Tech CSE',
    organization: 'Madan Mohan Malaviya University of Technology (MMMUT)',
    location: 'Gorakhpur',
    period: 'Aug 2025 – Jul 2028',
    details: ['Bachelor of Technology (B.Tech) in Computer Science and Engineering'],
    tags: ['Undergraduate', 'CSE'],
  },
  {
    id: 'exp-mecatredz',
    kind: 'experience',
    roleOrDegree: 'Intern (Web Development & Core Java)',
    organization: 'Mecatredz Technology Pvt. Ltd.',
    location: 'Lucknow',
    period: 'Jul 2024 – Aug 2024',
    details: [
      'Built basic web applications during training in web development fundamentals',
      'Practiced Core Java (OOP, exception handling, collections) and backend fundamentals',
      'Recognized as Best Performer in the batch',
    ],
    tags: ['Core Java', 'OOP', 'Web Apps', 'Best Performer'],
  },
  {
    id: 'edu-diploma',
    kind: 'education',
    roleOrDegree: 'Diploma CSE',
    organization: 'Government Polytechnic Saharanpur',
    location: 'Saharanpur',
    period: 'Aug 2022 – Jul 2025',
    details: ['Diploma in Computer Science and Engineering'],
    tags: ['Diploma', 'CSE'],
  },
  {
    id: 'edu-secondary',
    kind: 'education',
    roleOrDegree: 'Secondary Education',
    organization: 'Hermann Gmeiner School',
    location: 'Varanasi',
    period: 'Apr 2021 – Mar 2022',
    details: ['Secondary Education'],
    tags: ['Secondary'],
  },
]

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: 'cert-mckinsey',
    title: 'McKinsey Forward Program',
    issuer: 'McKinsey',
    credentialUrl:
      'https://www.credly.com/badges/c82a74c5-4ada-498c-8534-b3643598516f/public_url',
  },
  {
    id: 'cert-ibm-ai',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    credentialUrl:
      'https://www.credly.com/badges/2e289d5b-54f9-4b52-abed-e9ed5f7f899c/public_url',
  },
  {
    id: 'cert-skillsoft-genai',
    title: 'Generative AI Foundations: IT Integration with Generative AI',
    issuer: 'Skillsoft',
    credentialUrl:
      'https://skillsoft.digitalbadges.skillsoft.com/9c03cf65-7d07-483f-af00-d47663cf5784',
  },
]

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'SQL', 'Java', 'JavaScript'],
  },
  {
    category: 'Libraries',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Jupyter', 'VS Code', 'MySQL', 'Supabase', 'Vercel'],
  },
  {
    category: 'Concepts',
    items: [
      'Machine Learning',
      'Data Analysis',
      'Generative AI',
      'DSA',
      'OOP',
      'DBMS',
      'Operating Systems',
    ],
  },
]
