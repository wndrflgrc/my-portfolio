// export const skills = [
//   'React',
//   'Next.js',
//   'Remix',
//   'TypeScript',
//   'Tailwind',
//   'Playwright',
//   'Jest',
//   'Docker',
//   'AWS EC2',
//   'AWS Lambda',
//   'Kibana',
//   'ELK Stack',
//   'REST APIs',
//   'GitHub Copilot',
//   'SEO',
// ];

export const skills = [
  // Frontend
  'React',
  'Next.js',
  'Vue.js',
  'Nuxt.js',
  'Remix',
  'TypeScript',
  'Tailwind CSS',
  'UI Libraries',

  // State Management & Data
  'Zustand',
  'TanStack Query',
  'Apollo Client',
  'REST APIs',
  'Zod',

  // Backend
  'NestJS',

  // Testing & Monitoring
  'Playwright',
  'Jest',
  'Sentry',
  'Elasticsearch',
  'Kibana',
  'ELK Stack',

  // Infrastructure & Tools
  'Docker',
  'AWS EC2',
  'AWS Lambda',
  'Git',
  'Redis',
  'Socket.IO',
  'AI-Assisted Development',

  // Other
  'Technical SEO',
  'CI/CD',
];

export interface IExperience {
  title: string;
  company: string;
  period: string;
  emoji: string;
  highlights: readonly string[];
}

export const experience: readonly IExperience[] = [
  {
    title: 'Software Engineer',
    company: 'Winn Tech Inc.',
    period: 'Jul 2026 — Sep 2026',
    emoji: '📄',
    highlights: [
      'Continued building and shipping production features, translating requirements from managers and designers into polished, reliable releases',
      'Maintained scalable component architectures and feature logic, ensuring consistency and maintainability across applications',
      'Leveraged AI-assisted development tools to accelerate implementation while personally reviewing, testing, and refining all code before release',
      'Performed pre-release testing, monitored production systems daily, and resolved issues to maintain operational stability',
      'Contributed to sprint planning, estimation, technical documentation, and development task coordination across a multinational team',
      'Transitioned with the entire IT team from DoWinn Group to its sister company, continuing in the same role without interruption to ongoing development',
    ],
  },
  {
    title: 'Frontend Developer',
    company: 'DW Group',
    period: 'Jun 2024 — Jul 2026',
    emoji: '🛠️',
    highlights: [
      'Built and shipped production features end to end, translating requirements from managers and designers into polished, reliable releases',
      'Designed scalable, reusable component architectures and owned feature logic to keep applications consistent and maintainable',
      'Used AI-assisted development tools to accelerate implementation while maintaining ownership of code quality and final deliverables',
      'Wrote end-to-end and unit tests, monitored production systems, and resolved issues to support stable operations',
      'Contributed to sprint planning and estimation, maintained technical documentation, and collaborated with local and international team members',
    ],
  },
] as const satisfies readonly IExperience[];

// export const experience = {
//   title: 'Frontend Developer',
//   company: 'DW Group',
//   period: 'Jun 2024 — Present',
//   emoji: '🛠️',
//   highlights: [
//     'Shipped React / Next.js apps with Tailwind for internal + customer-facing platforms',
//     'Wrote end-to-end + unit tests with Playwright and Jest',
//     'Deployed and debugged on AWS EC2 + Lambda, containerised with Docker',
//     'Built dashboards on top of Elasticsearch / Kibana (ELK)',
//     'Used Copilot to move faster — still own every line that ships',
//   ],
// };

export const funFacts = [
  { emoji: '☕', text: 'Runs on coffee and curiosity' },
  { emoji: '🎨', text: 'Obsessed with clean UI details' },
  { emoji: '🌏', text: 'Based in Taguig City, PH' },
  { emoji: '🧪', text: 'Tests things before they break' },
];

export const stickyColors = [
  'bg-yellow-100 dark:bg-yellow-200/90 text-yellow-950',
  'bg-pink-100 dark:bg-pink-200/90 text-pink-950',
  'bg-sky-100 dark:bg-sky-200/90 text-sky-950',
  'bg-emerald-100 dark:bg-emerald-200/90 text-emerald-950',
];

export const contact = {
  email: 'valleser0502@gmail.com',
  github: 'https://github.com/wndrflgrc',
  githubHandle: 'wndrflgrc',
  location: 'Taguig City, PH',
};
