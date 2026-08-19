export interface Project {
  id: string;
  title: string;
  category: 'AI / ML' | 'Full-Stack' | 'Frontend' | '3D & Systems';
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  badge: string;
  featured: boolean;
}

export interface SkillCategory {
  title: string;
  categoryKey: string;
  skills: {
    name: string;
    level: string;
    percentage: number;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  location: string;
  description: string[];
  techUsed: string[];
  featured: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  skills: string[];
  badge: string;
}

export interface Achievement {
  title: string;
  category: string;
  date: string;
  description: string;
  impact: string;
  icon: string;
}

export const PERSONAL_INFO = {
  name: 'Shreya Anand Kad',
  role: 'Software & AI/ML Developer | Full-Stack Engineer',
  tagline: 'Building reliable machine learning solutions and modern, responsive web applications.',
  location: 'Maharashtra, India',
  email: 'shreyakad6@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shreya-kad-4a079328b',
  github: 'https://github.com/shreyakad6',
  avatar: 'https://avatars.githubusercontent.com/u/175282279?v=4',
  availableForHire: true,
  summary: `I am a Software and AI/ML Developer with a strong foundation in full-stack web development and applied machine learning. I enjoy taking ideas from concept to working software—whether that means training ML models with Python and Scikit-Learn or designing clean, accessible user interfaces with React and TypeScript.

I have practical internship experience developing web applications at Saiket Systems and CodSoft, alongside building independent projects in geospatial analysis, 3D simulation, and modern web platforms.`,
  stats: [
    { label: 'GitHub Projects', value: '7+', suffix: 'Public Repositories' },
    { label: 'Primary Focus', value: 'AI/ML & Web', suffix: 'Full-Stack Dev' },
    { label: 'Internships', value: '2', suffix: 'Industry Experience' },
    { label: 'Core Stack', value: 'React & Python', suffix: 'TS • FastAPI • ML' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'aqua-watch-ai',
    title: 'AquaWatch ML Platform',
    category: 'AI / ML',
    shortDescription: 'Full-stack platform for monitoring water quality and analyzing satellite spectral data.',
    fullDescription: 'AquaWatch is a machine learning platform designed to monitor water body health using satellite data. It computes remote sensing spectral indices such as NDWI and NDVI, and uses machine learning models (Random Forest, XGBoost) to classify water quality, detect turbidity, and track changes over time.',
    techStack: ['Python', 'FastAPI', 'React', 'Vite', 'Scikit-Learn', 'TensorFlow', 'OpenCV', 'React-Leaflet', 'Recharts'],
    features: [
      'Computes spectral indices (NDWI, NDVI, NDBI) from multi-band imagery',
      'Water quality classification using Random Forest and XGBoost models',
      'Interactive maps with Leaflet for geospatial visualization',
      'Time-series trend charts for environmental metrics',
      'RESTful API backend built with FastAPI'
    ],
    githubUrl: 'https://github.com/shreyakad6/AquaWatch_Platform',
    liveUrl: 'https://aqua-watch-platform.vercel.app',
    badge: 'Featured Project',
    featured: true,
  },
  {
    id: 'walking-safety-predictor',
    title: 'Walking Route Safety Predictor',
    category: 'AI / ML',
    shortDescription: 'Navigation tool that estimates safety scores for pedestrian walking routes using machine learning.',
    fullDescription: 'An intelligent route planning application that evaluates the relative safety of pedestrian pathways. It analyzes factors like historical crime data, street lighting levels, and time of day using a Random Forest classifier to suggest safer alternatives to standard routes.',
    techStack: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Random Forest', 'FastAPI', 'React', 'Leaflet Maps'],
    features: [
      'Safety score calculation based on environmental and historical data',
      'Side-by-side comparison of the quickest route vs. the safest route',
      'Interactive map interface showing risk zones and well-lit paths',
      'Adjustable parameters for time of day and area density'
    ],
    githubUrl: 'https://github.com/shreyakad6',
    badge: 'Machine Learning',
    featured: true,
  },
  {
    id: 'pokemon-explorer',
    title: 'PokéExplorer',
    category: 'Frontend',
    shortDescription: 'Modern Pokémon discovery web app with real-time search, type filtering, and head-to-head comparison.',
    fullDescription: 'A fast, responsive web application built with React 19, TypeScript, and PokéAPI. Features instant debounced search, complete 18-type filtering, stat breakdowns with automatic winner detection in versus mode, official artwork, Pokémon cry audio, and local favorites.',
    techStack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'PokéAPI'],
    features: [
      'Instant debounced search by name or Pokédex number',
      'Filter across all 18 Pokémon types with dynamic themes',
      'Head-to-head comparison mode with stat winner highlighting',
      'Audio cry player and regular vs. shiny form toggle',
      'Persistent favorites list saved to localStorage'
    ],
    githubUrl: 'https://github.com/shreyakad6/pokemon-explorer',
    badge: 'React 19 & TypeScript',
    featured: true,
  },
  {
    id: 'drone-simulator',
    title: '3D Drone Flight Simulator',
    category: '3D & Systems',
    shortDescription: 'Interactive 3D drone flight simulation with live telemetry controls and obstacle tracking.',
    fullDescription: 'A browser-based 3D drone simulator built using React Three Fiber, Three.js, and TypeScript. Simulates quadcopter flight dynamics, altitude changes, pitch/yaw/roll attitude indicators, and waypoint tracking.',
    techStack: ['React Three Fiber', 'Three.js', 'TypeScript', 'Framer Motion', 'FastAPI'],
    features: [
      'Real-time 3D flight controls and camera perspectives',
      'Telemetry dashboard showing altitude, speed, and heading',
      'Waypoint mission route planning',
      'Proximity alerts and collision detection'
    ],
    githubUrl: 'https://github.com/shreyakad6/Drone-Simulator',
    badge: '3D & WebGL',
    featured: true,
  },
  {
    id: 'sports-registration',
    title: 'Sports Registration Portal',
    category: 'Full-Stack',
    shortDescription: 'Event registration platform for athletic tournaments with category allocation and form validation.',
    fullDescription: 'A web portal for sports event management and athlete registration. Includes form validation, automated category placement by age and sport, database storage, and receipt generation.',
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'MySQL', 'REST API'],
    features: [
      'Multi-step athlete registration form with real-time validation',
      'Automatic division and sport category assignment',
      'Confirmation summary and registration pass generation',
      'Database integration for participant records'
    ],
    githubUrl: 'https://github.com/shreyakad6/Sports-Registration-Portal',
    badge: 'Full-Stack',
    featured: false,
  },
  {
    id: 'guess-the-number',
    title: 'Number Guessing Game',
    category: 'Frontend',
    shortDescription: 'Interactive web game with dynamic hints, score tracking, and clean animations.',
    fullDescription: 'A clean and responsive browser game built with JavaScript and CSS. Players guess a randomly generated number within a set range, receiving instant feedback (Higher / Lower) and tracking their attempts.',
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'Canvas Confetti'],
    features: [
      'Real-time feedback indicating higher or lower guesses',
      'Score and attempt counter',
      'Clean glassmorphic UI design',
      'Victory celebration animation upon winning'
    ],
    githubUrl: 'https://github.com/shreyakad6/Guess-the-number-game',
    badge: 'JavaScript',
    featured: false,
  },
  {
    id: 'user-registration-system',
    title: 'User Registration System',
    category: 'Full-Stack',
    shortDescription: 'Authentication interface featuring input validation, password strength scoring, and clean UX.',
    fullDescription: 'A modular user registration and onboarding interface focusing on form security, input sanitation, real-time password strength checks, and clear user feedback.',
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'REST API Client'],
    features: [
      'Live password strength meter based on length and character variety',
      'Client-side form field validation with helpful error messages',
      'Responsive design that works across mobile and desktop',
      'Clean, accessible form layout'
    ],
    githubUrl: 'https://github.com/shreyakad6/User-Registration-System',
    badge: 'Frontend / Auth',
    featured: false,
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'AI & Machine Learning',
    categoryKey: 'ai-ml',
    skills: [
      { name: 'Python', level: 'Proficient', percentage: 92, highlight: true },
      { name: 'Scikit-Learn', level: 'Proficient', percentage: 88, highlight: true },
      { name: 'Pandas & NumPy', level: 'Proficient', percentage: 90, highlight: true },
      { name: 'Random Forest & XGBoost', level: 'Proficient', percentage: 85, highlight: true },
      { name: 'TensorFlow / Keras', level: 'Familiar', percentage: 78 },
      { name: 'OpenCV & Computer Vision', level: 'Familiar', percentage: 75 },
      { name: 'Data Preprocessing', level: 'Proficient', percentage: 86 }
    ]
  },
  {
    title: 'Frontend Development',
    categoryKey: 'frontend',
    skills: [
      { name: 'React (18 / 19)', level: 'Advanced', percentage: 94, highlight: true },
      { name: 'TypeScript', level: 'Proficient', percentage: 90, highlight: true },
      { name: 'JavaScript (ES6+)', level: 'Advanced', percentage: 94, highlight: true },
      { name: 'Tailwind CSS', level: 'Advanced', percentage: 92, highlight: true },
      { name: 'HTML5 & CSS3', level: 'Advanced', percentage: 96 },
      { name: 'Framer Motion', level: 'Proficient', percentage: 85 },
      { name: 'Three.js / React Three Fiber', level: 'Familiar', percentage: 75 },
      { name: 'Vite', level: 'Proficient', percentage: 88 }
    ]
  },
  {
    title: 'Backend & APIs',
    categoryKey: 'backend',
    skills: [
      { name: 'FastAPI (Python)', level: 'Proficient', percentage: 88, highlight: true },
      { name: 'Node.js', level: 'Proficient', percentage: 82, highlight: true },
      { name: 'REST APIs', level: 'Proficient', percentage: 90, highlight: true },
      { name: 'Flask', level: 'Familiar', percentage: 80 }
    ]
  },
  {
    title: 'Databases & Tools',
    categoryKey: 'tools',
    skills: [
      { name: 'SQL & MySQL', level: 'Proficient', percentage: 86, highlight: true },
      { name: 'MongoDB', level: 'Familiar', percentage: 78 },
      { name: 'Git & GitHub', level: 'Proficient', percentage: 90, highlight: true },
      { name: 'Java', level: 'Proficient', percentage: 82 },
      { name: 'Postman', level: 'Proficient', percentage: 85 },
      { name: 'VS Code & Linux', level: 'Proficient', percentage: 88 }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Front-End Development Intern',
    company: 'Saiket Systems',
    period: 'Internship',
    type: 'Frontend Web Development',
    location: 'Maharashtra, India',
    description: [
      'Developed responsive, component-based web interfaces using React, JavaScript, and modern CSS.',
      'Collaborated with the team to translate design mockups into functional, cross-browser compatible web pages.',
      'Improved client-side performance, reduced page load times, and handled asynchronous data fetching from REST APIs.',
      'Contributed to code reviews, fixed bugs, and maintained reusable UI components.'
    ],
    techUsed: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Git'],
    featured: true
  },
  {
    role: 'Web Development & UI/UX Intern',
    company: 'CodSoft',
    period: 'Internship',
    type: 'Web Development',
    location: 'Remote',
    description: [
      'Built interactive web pages and mini-applications with HTML5, CSS3, and JavaScript.',
      'Implemented clean, user-friendly layouts focused on usability and responsiveness across desktop and mobile devices.',
      'Created structured, well-documented code for assigned feature requirements.'
    ],
    techUsed: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design', 'Responsive Web'],
    featured: true
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Machine Learning & AI Specialization',
    issuer: 'Online Learning Platform',
    date: 'Completed',
    skills: ['Machine Learning', 'Python', 'Scikit-Learn', 'Data Preprocessing'],
    badge: 'AI / ML'
  },
  {
    title: 'Full-Stack Web Development',
    issuer: 'Professional Development',
    date: 'Completed',
    skills: ['React', 'TypeScript', 'Node.js', 'REST APIs'],
    badge: 'Full-Stack'
  },
  {
    title: 'Front-End Web Development',
    issuer: 'Saiket Systems Training',
    date: 'Internship Program',
    skills: ['React.js', 'CSS Architecture', 'Component Lifecycle'],
    badge: 'Frontend'
  },
  {
    title: 'Database Management & SQL',
    issuer: 'Course Certification',
    date: 'Completed',
    skills: ['SQL', 'MySQL', 'Relational Databases'],
    badge: 'Databases'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'AquaWatch ML Platform',
    category: 'Applied AI / ML',
    date: 'Project Showcase',
    description: 'Built a full-stack platform that processes satellite spectral data to assess and monitor water quality metrics.',
    impact: 'Deployed live with an interactive dashboard, Leaflet maps, and FastAPI backend.',
    icon: 'Satellite'
  },
  {
    title: 'Pedestrian Route Safety Predictor',
    category: 'Machine Learning',
    date: 'Project',
    description: 'Engineered a route evaluation model using Random Forest to calculate pedestrian safety scores based on environmental and historical data.',
    impact: 'Demonstrated route risk optimization with interactive map visualization.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Active Open-Source Contributor',
    category: 'GitHub',
    date: 'Ongoing',
    description: 'Maintained and published multiple open-source repositories covering React 19 web apps, 3D WebGL simulations, and ML pipelines.',
    impact: '7+ repositories on GitHub with clean code and documentation.',
    icon: 'Code2'
  },
  {
    title: 'Front-End Internship Performance',
    category: 'Professional Experience',
    date: 'Saiket Systems',
    description: 'Successfully completed frontend development projects, delivering responsive components and integrating client APIs.',
    impact: 'Gained practical experience working in an engineering workflow with modern tools.',
    icon: 'Award'
  }
];
