export const CAREERS = {
  'Frontend Developer': {
    icon: '🎨',
    description: 'Build beautiful, interactive user interfaces. Work with HTML, CSS, JavaScript, and modern frameworks.',
    avgSalary: '$75k – $130k',
    demandLevel: 'High',
    requiredSkills: ['HTML/CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Git'],
    optionalSkills: ['Vue.js', 'Next.js', 'GraphQL', 'Testing'],
    timeToReady: '6–12 months',
  },
  'Backend Developer': {
    icon: '⚙️',
    description: 'Design server-side logic, APIs, and databases. Focus on performance, security, and scalability.',
    avgSalary: '$80k – $140k',
    demandLevel: 'Very High',
    requiredSkills: ['Node.js', 'Python', 'SQL', 'REST APIs', 'Git', 'Linux'],
    optionalSkills: ['Docker', 'Redis', 'GraphQL', 'Microservices'],
    timeToReady: '8–14 months',
  },
  'Full Stack Developer': {
    icon: '🔧',
    description: 'Handle both frontend and backend. Build complete applications end-to-end.',
    avgSalary: '$85k – $150k',
    demandLevel: 'Very High',
    requiredSkills: ['JavaScript', 'React', 'Node.js', 'SQL', 'REST APIs', 'Git'],
    optionalSkills: ['TypeScript', 'Docker', 'AWS', 'GraphQL'],
    timeToReady: '10–18 months',
  },
  'Data Analyst': {
    icon: '📊',
    description: 'Analyze datasets to extract insights and support business decisions.',
    avgSalary: '$65k – $110k',
    demandLevel: 'High',
    requiredSkills: ['Python', 'SQL', 'Excel', 'Tableau', 'Statistics'],
    optionalSkills: ['R', 'Machine Learning basics', 'Spark'],
    timeToReady: '6–10 months',
  },
  'UX Designer': {
    icon: '✏️',
    description: 'Create intuitive user experiences through research, wireframing, and design.',
    avgSalary: '$70k – $120k',
    demandLevel: 'High',
    requiredSkills: ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    optionalSkills: ['Motion Design', 'HTML/CSS basics', 'Usability Testing'],
    timeToReady: '6–10 months',
  },
  'Product Manager': {
    icon: '🗺️',
    description: 'Lead product vision and strategy, balancing user needs with business goals.',
    avgSalary: '$90k – $160k',
    demandLevel: 'High',
    requiredSkills: ['Product Strategy', 'Roadmapping', 'User Stories', 'Analytics', 'Communication'],
    optionalSkills: ['SQL basics', 'A/B Testing', 'OKRs'],
    timeToReady: '8–14 months',
  },
  'DevOps Engineer': {
    icon: '🚀',
    description: 'Bridge development and operations. Automate pipelines and manage infrastructure.',
    avgSalary: '$90k – $155k',
    demandLevel: 'Very High',
    requiredSkills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'AWS/GCP', 'Python/Bash'],
    optionalSkills: ['Terraform', 'Ansible', 'Monitoring', 'Security'],
    timeToReady: '10–16 months',
  },
  'Data Scientist': {
    icon: '🔬',
    description: 'Apply machine learning and statistics to solve complex business problems.',
    avgSalary: '$95k – $165k',
    demandLevel: 'Very High',
    requiredSkills: ['Python', 'Statistics', 'Machine Learning', 'SQL', 'Data Visualization'],
    optionalSkills: ['Deep Learning', 'Spark', 'R', 'Cloud ML Platforms'],
    timeToReady: '12–18 months',
  },
  'Cloud Architect': {
    icon: '☁️',
    description: 'Design cloud infrastructure strategies. Ensure scalable, secure, cost-effective systems.',
    avgSalary: '$120k – $190k',
    demandLevel: 'Very High',
    requiredSkills: ['AWS/Azure/GCP', 'Networking', 'Security', 'Infrastructure as Code', 'Microservices'],
    optionalSkills: ['FinOps', 'Compliance', 'Multi-cloud'],
    timeToReady: '14–24 months',
  },
};

export const ROADMAP_PHASES = {
  'Frontend Developer': [
    {
      phase: 1,
      title: 'Foundation Skills',
      duration: '8 weeks',
      description: 'Master the core building blocks of web development',
      resources: [
        { id: 'fe-r1', title: 'HTML5 & CSS3 Fundamentals', type: 'course', duration: '20h', url: 'https://freecodecamp.org', free: true },
        { id: 'fe-r2', title: 'JavaScript Essentials', type: 'course', duration: '30h', url: 'https://javascript.info', free: true },
        { id: 'fe-r3', title: 'Responsive Web Design Certification', type: 'certification', duration: '15h', url: 'https://freecodecamp.org', free: true },
        { id: 'fe-r4', title: 'Build a Personal Portfolio Site', type: 'project', duration: '10h', url: '#', free: true },
      ],
    },
    {
      phase: 2,
      title: 'Professional Skills',
      duration: '10 weeks',
      description: 'Learn modern frameworks and professional tooling',
      resources: [
        { id: 'fe-r5', title: 'React.js Complete Course', type: 'course', duration: '25h', url: 'https://react.dev', free: true },
        { id: 'fe-r6', title: 'Git & GitHub Mastery', type: 'course', duration: '8h', url: 'https://git-scm.com', free: true },
        { id: 'fe-r7', title: 'Tailwind CSS Deep Dive', type: 'course', duration: '10h', url: 'https://tailwindcss.com', free: true },
        { id: 'fe-r8', title: 'Build a React E-Commerce App', type: 'project', duration: '20h', url: '#', free: true },
      ],
    },
    {
      phase: 3,
      title: 'Advanced Specialization',
      duration: '8 weeks',
      description: 'Master advanced patterns and industry practices',
      resources: [
        { id: 'fe-r9', title: 'TypeScript for React Developers', type: 'course', duration: '15h', url: 'https://typescriptlang.org', free: true },
        { id: 'fe-r10', title: 'Performance Optimization', type: 'course', duration: '10h', url: 'https://web.dev', free: true },
        { id: 'fe-r11', title: 'Meta Frontend Developer Certificate', type: 'certification', duration: '30h', url: 'https://coursera.org', free: false },
        { id: 'fe-r12', title: 'Build a Full SaaS Dashboard', type: 'project', duration: '25h', url: '#', free: true },
      ],
    },
  ],
  'Backend Developer': [
    {
      phase: 1,
      title: 'Foundation Skills',
      duration: '8 weeks',
      description: 'Learn programming fundamentals and server basics',
      resources: [
        { id: 'be-r1', title: 'Python Programming Fundamentals', type: 'course', duration: '20h', url: 'https://python.org', free: true },
        { id: 'be-r2', title: 'SQL & Database Design', type: 'course', duration: '15h', url: 'https://sqlbolt.com', free: true },
        { id: 'be-r3', title: 'Linux Command Line Basics', type: 'course', duration: '10h', url: 'https://linuxcommand.org', free: true },
        { id: 'be-r4', title: 'Build a CLI To-Do App', type: 'project', duration: '8h', url: '#', free: true },
      ],
    },
    {
      phase: 2,
      title: 'Professional Skills',
      duration: '10 weeks',
      description: 'Build APIs and work with real databases',
      resources: [
        { id: 'be-r5', title: 'REST API Design with Node.js', type: 'course', duration: '20h', url: 'https://nodejs.org', free: true },
        { id: 'be-r6', title: 'PostgreSQL Advanced', type: 'course', duration: '15h', url: 'https://postgresql.org', free: true },
        { id: 'be-r7', title: 'Authentication & Security Patterns', type: 'course', duration: '12h', url: 'https://owasp.org', free: true },
        { id: 'be-r8', title: 'Build a REST API Backend', type: 'project', duration: '20h', url: '#', free: true },
      ],
    },
    {
      phase: 3,
      title: 'Advanced Specialization',
      duration: '8 weeks',
      description: 'Microservices, performance, and cloud deployment',
      resources: [
        { id: 'be-r9', title: 'Docker & Containerization', type: 'course', duration: '15h', url: 'https://docker.com', free: true },
        { id: 'be-r10', title: 'Microservices Architecture', type: 'course', duration: '20h', url: 'https://microservices.io', free: true },
        { id: 'be-r11', title: 'Google IT Support Certificate', type: 'certification', duration: '40h', url: 'https://coursera.org', free: false },
        { id: 'be-r12', title: 'Deploy Scalable API on Cloud', type: 'project', duration: '20h', url: '#', free: true },
      ],
    },
  ],
  'Data Analyst': [
    {
      phase: 1,
      title: 'Foundation Skills',
      duration: '6 weeks',
      description: 'Learn data fundamentals and core tools',
      resources: [
        { id: 'da-r1', title: 'Excel for Data Analysis', type: 'course', duration: '12h', url: 'https://coursera.org', free: true },
        { id: 'da-r2', title: 'SQL for Data Analysis', type: 'course', duration: '15h', url: 'https://mode.com/sql-tutorial', free: true },
        { id: 'da-r3', title: 'Statistics Fundamentals', type: 'course', duration: '10h', url: 'https://khanacademy.org', free: true },
        { id: 'da-r4', title: 'Analyze a Sales Dataset', type: 'project', duration: '8h', url: '#', free: true },
      ],
    },
    {
      phase: 2,
      title: 'Professional Skills',
      duration: '8 weeks',
      description: 'Python for data and visualization mastery',
      resources: [
        { id: 'da-r5', title: 'Python for Data Analysis', type: 'course', duration: '20h', url: 'https://pandas.pydata.org', free: true },
        { id: 'da-r6', title: 'Data Visualization with Tableau', type: 'course', duration: '15h', url: 'https://tableau.com', free: true },
        { id: 'da-r7', title: 'Google Data Analytics Certificate', type: 'certification', duration: '40h', url: 'https://coursera.org', free: false },
        { id: 'da-r8', title: 'Build an Analytics Dashboard', type: 'project', duration: '15h', url: '#', free: true },
      ],
    },
    {
      phase: 3,
      title: 'Advanced Specialization',
      duration: '8 weeks',
      description: 'Advanced analytics and business intelligence',
      resources: [
        { id: 'da-r9', title: 'Advanced SQL & Window Functions', type: 'course', duration: '12h', url: 'https://mode.com', free: true },
        { id: 'da-r10', title: 'Business Intelligence Strategy', type: 'course', duration: '10h', url: 'https://coursera.org', free: true },
        { id: 'da-r11', title: 'Machine Learning for Analysts', type: 'course', duration: '20h', url: 'https://coursera.org', free: true },
        { id: 'da-r12', title: 'End-to-End BI Project', type: 'project', duration: '20h', url: '#', free: true },
      ],
    },
  ],
  'DevOps Engineer': [
    {
      phase: 1,
      title: 'Foundation Skills',
      duration: '8 weeks',
      description: 'Linux, scripting, and version control',
      resources: [
        { id: 'do-r1', title: 'Linux Administration Basics', type: 'course', duration: '20h', url: 'https://linuxcommand.org', free: true },
        { id: 'do-r2', title: 'Bash Scripting Mastery', type: 'course', duration: '12h', url: 'https://bash.cyberciti.biz', free: true },
        { id: 'do-r3', title: 'Git & DevOps Workflows', type: 'course', duration: '10h', url: 'https://git-scm.com', free: true },
        { id: 'do-r4', title: 'Automate a Deployment Script', type: 'project', duration: '10h', url: '#', free: true },
      ],
    },
    {
      phase: 2,
      title: 'Professional Skills',
      duration: '10 weeks',
      description: 'Containers, CI/CD, and cloud fundamentals',
      resources: [
        { id: 'do-r5', title: 'Docker Deep Dive', type: 'course', duration: '15h', url: 'https://docker.com', free: true },
        { id: 'do-r6', title: 'AWS Cloud Practitioner Essentials', type: 'certification', duration: '12h', url: 'https://aws.amazon.com/training', free: true },
        { id: 'do-r7', title: 'CI/CD with GitHub Actions', type: 'course', duration: '10h', url: 'https://docs.github.com/actions', free: true },
        { id: 'do-r8', title: 'Deploy App with Docker + CI/CD', type: 'project', duration: '15h', url: '#', free: true },
      ],
    },
    {
      phase: 3,
      title: 'Advanced Specialization',
      duration: '10 weeks',
      description: 'Kubernetes, IaC, and site reliability',
      resources: [
        { id: 'do-r9', title: 'Kubernetes Fundamentals', type: 'course', duration: '20h', url: 'https://kubernetes.io', free: true },
        { id: 'do-r10', title: 'Terraform for Infrastructure', type: 'course', duration: '15h', url: 'https://developer.hashicorp.com', free: true },
        { id: 'do-r11', title: 'Monitoring with Prometheus & Grafana', type: 'course', duration: '12h', url: 'https://grafana.com', free: true },
        { id: 'do-r12', title: 'Build Full DevOps Pipeline', type: 'project', duration: '25h', url: '#', free: true },
      ],
    },
  ],
};

const genericRoadmap = (role) => [
  {
    phase: 1, title: 'Foundation Skills', duration: '8 weeks',
    description: `Build core competencies for ${role}`,
    resources: [
      { id: `${role}-r1`, title: 'Core Fundamentals Course', type: 'course', duration: '20h', url: '#', free: true },
      { id: `${role}-r2`, title: 'Hands-on Practice Project', type: 'project', duration: '15h', url: '#', free: true },
    ],
  },
  {
    phase: 2, title: 'Professional Skills', duration: '10 weeks',
    description: `Develop professional-level skills for ${role}`,
    resources: [
      { id: `${role}-r3`, title: 'Professional Tools & Practices', type: 'course', duration: '25h', url: '#', free: true },
      { id: `${role}-r4`, title: 'Industry Certification', type: 'certification', duration: '20h', url: '#', free: false },
      { id: `${role}-r5`, title: 'Real-World Project', type: 'project', duration: '20h', url: '#', free: true },
    ],
  },
  {
    phase: 3, title: 'Advanced Specialization', duration: '8 weeks',
    description: `Advanced expertise for ${role}`,
    resources: [
      { id: `${role}-r6`, title: 'Advanced Concepts', type: 'course', duration: '20h', url: '#', free: true },
      { id: `${role}-r7`, title: 'Capstone Project', type: 'project', duration: '30h', url: '#', free: true },
    ],
  },
];

export const getRoadmapForRole = (role) => ROADMAP_PHASES[role] || genericRoadmap(role);
