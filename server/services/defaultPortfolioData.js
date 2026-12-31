/**
 * Canonical baseline portfolio content matching Phase 1 UI defaults.
 * Used ONLY for non-destructive initial dev seeding and safe fallback defaults
 * when the primary profile document has not been initialized yet.
 */
export const DEFAULT_PROFILE = {
  singletonKey: 'primary',
  logoText: 'YP',
  greeting: 'Hello, I’m',
  name: 'Yomal Peiris',
  title: 'Software Developer & CS Undergraduate.',
  availability: 'AVAILABLE FOR OPPORTUNITIES',
  location: 'Sri Lanka',
  intro:
    'Building web applications, exploring new technologies, and turning ideas into practical digital solutions.',
  aboutHeading: 'A little about me',
  biography:
    "I'm a Computer Science undergraduate at the University of Colombo School of Computing, interested in building practical software and understanding how systems work. I enjoy turning ideas into useful applications, learning new technologies, and contributing to real-world projects.",
  resumeUrl: '/resume.pdf',
  profileImageUrl: '',
  githubProfileUrl: 'https://github.com/YomalPeiris',
  codeProfile: {
    fileName: 'portfolio.js',
    variableName: 'developer',
    fields: {
      name: 'Yomal Peiris',
      role: 'Software Developer',
      education: 'BSc in Computer Science (UCSC)',
      interests: ['Web Development', 'Cloud', 'Systems'],
      status: 'Building & Learning',
    },
  },
  quickFacts: [
    {
      id: 'location',
      label: 'BASED IN',
      value: 'Sri Lanka',
      icon: 'map-pin',
    },
    {
      id: 'education',
      label: 'EDUCATION',
      value: 'Computer Science (UCSC)',
      icon: 'graduation-cap',
    },
    {
      id: 'specialization',
      label: 'SPECIALIZATION',
      value: 'Web Development',
      icon: 'laptop',
    },
    {
      id: 'currently',
      label: 'CURRENTLY',
      value: 'Building & Learning',
      icon: 'layers',
    },
  ],
  highlights: [
    {
      id: 'education',
      title: 'Education',
      primary: 'BSc in Computer Science',
      secondary: 'University of Colombo School of Computing',
      icon: 'graduation-cap',
    },
    {
      id: 'focus',
      title: 'Focus',
      primary: 'Web development and software engineering',
      secondary: '',
      icon: 'code',
    },
    {
      id: 'interests',
      title: 'Interests',
      primary: 'Building applications, backend systems, learning new technologies',
      secondary: '',
      icon: 'layers',
    },
  ],
  timelineHeading: 'Experience & Learning',
  timeline: [
    {
      id: 'elseware-gdp',
      title: 'Industry Project — Elseware GDP',
      description:
        'Contributed to Developer Portal features, including Achievements and Cloud Saves.',
      badge: 'Industry',
      period: '2026',
      isHighlighted: true,
    },
    {
      id: 'university-projects',
      title: 'University Projects',
      description:
        'Collaborative software projects across web development and application design.',
      badge: 'Academic',
      period: '2023 – 2026',
      isHighlighted: false,
    },
  ],
  contactHeading: 'Let’s work together',
  contactDescription:
    'Have a project idea, collaboration opportunity or just want to say hi? Feel free to reach out.',
  contactChannels: [
    {
      id: 'email',
      label: 'Email',
      value: 'yomalpeiris@gmail.com',
      href: 'mailto:yomalpeiris@gmail.com',
      icon: 'mail',
      external: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/YomalPeiris',
      href: 'https://github.com/YomalPeiris',
      icon: 'github',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/yomal-peiris',
      href: 'https://linkedin.com/in/yomal-peiris',
      icon: 'linkedin',
      external: true,
    },
  ],
};

export const DEFAULT_PROJECTS = [
  {
    title: 'Elseware GDP',
    slug: 'elseware-gdp',
    category: 'Industry Project',
    description:
      'Developer Portal with Achievements and Cloud Saves management.',
    details:
      'Contributed to Developer Portal modules enabling developers to configure game achievements, manage cloud save states, and integrate backend online services cleanly.',
    technologies: ['React', 'Node.js', 'MongoDB', 'REST API'],
    imageUrl: '/images/project-elseware.svg',
    githubUrl: 'https://github.com/YomalPeiris',
    liveUrl: '',
    featured: true,
    order: 1,
  },
  {
    title: 'Farmers Market',
    slug: 'farmers-market',
    category: 'University Project',
    description:
      'A marketplace connecting farmers, buyers and transporters.',
    details:
      'Web marketplace built to connect agricultural producers directly with buyers and logistics providers, supporting produce listings, order management, and delivery coordination.',
    technologies: ['PHP', 'MySQL', 'JavaScript'],
    imageUrl: '/images/project-farmers-market.svg',
    githubUrl: 'https://github.com/YomalPeiris',
    liveUrl: '',
    featured: true,
    order: 2,
  },
  {
    title: 'HomeSync',
    slug: 'homesync',
    category: 'University / IoT Project',
    description:
      'Smart Home Monitoring & Control System for real-time device management.',
    details:
      'Real-time smart home monitoring and device control dashboard integrating environmental telemetry and responsive room appliance controls.',
    technologies: ['React', 'Node.js', 'IoT'],
    imageUrl: '/images/project-homesync.svg',
    githubUrl: 'https://github.com/YomalPeiris',
    liveUrl: '',
    featured: true,
    order: 3,
  },
  {
    title: 'MERN Post App',
    slug: 'mern-post-app',
    category: 'Personal Project',
    description:
      'A simple post application built to explore the MERN ecosystem.',
    details:
      'Full-stack post management application created to explore RESTful Express APIs, Mongoose schema design, and component-driven React state management.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    imageUrl: '/images/project-mern-posts.svg',
    githubUrl: 'https://github.com/YomalPeiris',
    liveUrl: '',
    featured: true,
    order: 4,
  },
];

export const DEFAULT_SKILLS = [
  // Languages
  { name: 'JavaScript', iconId: 'javascript', category: 'languages', order: 1, visible: true },
  { name: 'PHP', iconId: 'php', category: 'languages', order: 2, visible: true },
  { name: 'Java', iconId: 'java', category: 'languages', order: 3, visible: true },
  { name: 'Python', iconId: 'python', category: 'languages', order: 4, visible: true },
  { name: 'C', iconId: 'c', category: 'languages', order: 5, visible: true },
  // Frontend
  { name: 'React', iconId: 'react', category: 'frontend', order: 1, visible: true },
  { name: 'HTML5', iconId: 'html5', category: 'frontend', order: 2, visible: true },
  { name: 'CSS3', iconId: 'css3', category: 'frontend', order: 3, visible: true },
  { name: 'Tailwind CSS', iconId: 'tailwind', category: 'frontend', order: 4, visible: true },
  // Backend
  { name: 'Node.js', iconId: 'nodejs', category: 'backend', order: 1, visible: true },
  { name: 'Express.js', iconId: 'express', category: 'backend', order: 2, visible: true },
  { name: 'PHP', iconId: 'php', category: 'backend', order: 3, visible: true },
  // Databases
  { name: 'MongoDB', iconId: 'mongodb', category: 'databases', order: 1, visible: true },
  { name: 'MySQL', iconId: 'mysql', category: 'databases', order: 2, visible: true },
  // Tools & Platforms
  { name: 'Git', iconId: 'git', category: 'tools', order: 1, visible: true },
  { name: 'GitHub', iconId: 'github', category: 'tools', order: 2, visible: true },
  { name: 'VS Code', iconId: 'vscode', category: 'tools', order: 3, visible: true },
  { name: 'Docker', iconId: 'docker', category: 'tools', order: 4, visible: true },
  { name: 'AWS', iconId: 'aws', category: 'tools', order: 5, visible: true },
];
