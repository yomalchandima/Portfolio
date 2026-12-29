export const navigationLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const profileData = {
  logoText: 'YP',
  availability: 'AVAILABLE FOR OPPORTUNITIES',
  greeting: 'Hello, I’m',
  name: 'Yomal Peiris',
  title: 'Software Developer & CS Undergraduate.',
  intro:
    'Building web applications, exploring new technologies, and turning ideas into practical digital solutions.',
  resumeUrl: '/resume.pdf',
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
};

export const aboutData = {
  number: '02',
  eyebrow: 'ABOUT ME',
  heading: 'A little about me',
  biography:
    "I'm a Computer Science undergraduate at the University of Colombo School of Computing, interested in building practical software and understanding how systems work. I enjoy turning ideas into useful applications, learning new technologies, and contributing to real-world projects.",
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
      secondary: null,
      icon: 'code',
    },
    {
      id: 'interests',
      title: 'Interests',
      primary: 'Building applications, backend systems, learning new technologies',
      secondary: null,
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
};

export const projectsData = {
  number: '03',
  eyebrow: 'PROJECTS',
  heading: 'Selected Projects',
  description:
    "A collection of projects I've worked on, from industry experience to university and personal projects.",
  githubProfileUrl: 'https://github.com/YomalPeiris',
  items: [
    {
      id: 'elseware-gdp',
      title: 'Elseware GDP',
      category: 'Industry Project',
      description:
        'Developer Portal with Achievements and Cloud Saves management.',
      details:
        'Contributed to Developer Portal modules enabling developers to configure game achievements, manage cloud save states, and integrate backend online services cleanly.',
      technologies: ['React', 'Node.js', 'MongoDB', 'REST API'],
      image: '/images/project-elseware.svg',
      githubUrl: 'https://github.com/YomalPeiris',
      liveUrl: '',
    },
    {
      id: 'farmers-market',
      title: 'Farmers Market',
      category: 'University Project',
      description:
        'A marketplace connecting farmers, buyers and transporters.',
      details:
        'Web marketplace built to connect agricultural producers directly with buyers and logistics providers, supporting produce listings, order management, and delivery coordination.',
      technologies: ['PHP', 'MySQL', 'JavaScript'],
      image: '/images/project-farmers-market.svg',
      githubUrl: 'https://github.com/YomalPeiris',
      liveUrl: '',
    },
    {
      id: 'homesync',
      title: 'HomeSync',
      category: 'University / IoT Project',
      description:
        'Smart Home Monitoring & Control System for real-time device management.',
      details:
        'Real-time smart home monitoring and device control dashboard integrating environmental telemetry and responsive room appliance controls.',
      technologies: ['React', 'Node.js', 'IoT'],
      image: '/images/project-homesync.svg',
      githubUrl: 'https://github.com/YomalPeiris',
      liveUrl: '',
    },
    {
      id: 'mern-post-app',
      title: 'MERN Post App',
      category: 'Personal Project',
      description:
        'A simple post application built to explore the MERN ecosystem.',
      details:
        'Full-stack post management application created to explore RESTful Express APIs, Mongoose schema design, and component-driven React state management.',
      technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
      image: '/images/project-mern-posts.svg',
      githubUrl: 'https://github.com/YomalPeiris',
      liveUrl: '',
    },
  ],
};

export const skillsData = {
  number: '04',
  eyebrow: 'SKILLS',
  heading: 'My Tech Stack',
  description:
    'Technologies, tools and platforms I work with and have experience in.',
  categories: [
    {
      id: 'languages',
      title: 'Languages',
      icon: 'code',
      skills: [
        { id: 'javascript', name: 'JavaScript' },
        { id: 'php', name: 'PHP' },
        { id: 'java', name: 'Java' },
        { id: 'python', name: 'Python' },
        { id: 'c', name: 'C' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      icon: 'monitor',
      skills: [
        { id: 'react', name: 'React' },
        { id: 'html5', name: 'HTML5' },
        { id: 'css3', name: 'CSS3' },
        { id: 'tailwind', name: 'Tailwind CSS' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      icon: 'server',
      skills: [
        { id: 'nodejs', name: 'Node.js' },
        { id: 'express', name: 'Express.js' },
        { id: 'php', name: 'PHP' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      icon: 'database',
      skills: [
        { id: 'mongodb', name: 'MongoDB' },
        { id: 'mysql', name: 'MySQL' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      icon: 'wrench',
      skills: [
        { id: 'git', name: 'Git' },
        { id: 'github', name: 'GitHub' },
        { id: 'vscode', name: 'VS Code' },
        { id: 'docker', name: 'Docker' },
        { id: 'aws', name: 'AWS' },
      ],
    },
  ],
};

export const contactData = {
  number: '05',
  eyebrow: 'CONTACT',
  heading: 'Let’s work together',
  description:
    'Have a project idea, collaboration opportunity or just want to say hi? Feel free to reach out.',
  channels: [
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
