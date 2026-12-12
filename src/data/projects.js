export const projects = [
  {
    slug: 'hackathon-management-system',
    title: 'Hackathon Management System',
    category: 'Full-Stack',
    tint: '#f5a05f',
    description:
      'A full-stack platform for organizing and running hackathons end-to-end. Handles participant registration, team formation, project submission, judge scoring, and live leaderboards. Built with role-based access control for admins, judges, and participants.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'REST API', 'Auth'],
    githubUrl: 'https://github.com/goodthinker9/Hackathon-Management-System',
    demoUrl: 'https://hackathon-management-system-pi.vercel.app/',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&q=80&fit=crop',
  },
  {
    slug: 'national-exit-exam-platform',
    title: 'National Exit Exam Platform',
    category: 'Full-Stack',
    tint: '#7db4e8',
    description:
      'An online examination platform designed for national-level exit assessments. Features timed exams, multiple-choice question banks, automatic grading, student result dashboards, and administrative controls for exam scheduling and publishing.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'REST API'],
    githubUrl: 'https://github.com/goodthinker9/national-exit-exam-platform',
    demoUrl: 'https://national-exit-exam-platform.vercel.app/',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=80&fit=crop',
  },
  {
    slug: 'netflix-clone',
    title: 'Netflix Clone',
    category: 'Frontend',
    tint: '#e37b78',
    description:
      'A pixel-faithful recreation of the Netflix UI featuring a responsive homepage, browsable content rows, hero banner with featured titles, hover previews, and a working authentication flow. Built to practice component architecture and real-world UI patterns.',
    tags: ['React', 'CSS', 'JavaScript', 'Responsive Design'],
    githubUrl: 'https://github.com/goodthinker9/Netflix',
    demoUrl: 'https://netflix-smoky-gamma.vercel.app/',
    image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=900&q=80&fit=crop',
  },
  {
    slug: 'apple-website-clone',
    title: 'Apple Website Clone',
    category: 'Frontend',
    tint: '#b9bec8',
    description:
      "A high-fidelity clone of Apple's marketing website with smooth scroll-driven animations, product showcase sections, and a fully responsive layout. Demonstrates advanced CSS, animation timing, and attention to design detail.",
    tags: ['React', 'CSS', 'Framer Motion', 'Responsive'],
    githubUrl: 'https://github.com/goodthinker9/apple',
    demoUrl: 'https://apple-rho-seven.vercel.app/',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&q=80&fit=crop',
  },
  {
    slug: 'amazon-clone',
    title: 'Amazon Clone',
    category: 'Full-Stack',
    tint: '#ecc268',
    description:
      'A full-featured e-commerce clone of Amazon including product listings, search and filter, individual product pages, a shopping cart with quantity management, and a checkout flow. Demonstrates state management and complex UI composition.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'Cart', 'Auth'],
    githubUrl: 'https://github.com/goodthinker9/Amazonclone',
    demoUrl: 'https://amazonclone-umber.vercel.app/',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=80&fit=crop',
  },
  {
    slug: 'abe-garage',
    title: 'Abe Garage',
    category: 'Full-Stack',
    tint: '#8fd6a8',
    description:
      'A full-stack garage management system for an automotive service business. Manages customer vehicles, service orders, employee assignments, invoicing, and service history. Includes an admin dashboard with reporting and role-based access.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'REST API', 'Roles'],
    githubUrl: 'https://github.com/goodthinker9/abe-garage',
    demoUrl: null,
    image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=900&q=80&fit=crop',
  },
  {
    slug: 'expense-budget-system',
    title: 'Expense & Budget System',
    category: 'Full-Stack',
    tint: '#a99bdc',
    description:
      'A personal finance platform for tracking income, expenses, and budgets. Features category-based expense logging, monthly budget goals with progress tracking, visual spending breakdowns via charts, and an overview dashboard with balance summaries. Supports multi-category budgeting and historical spending analysis.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'REST API', 'Charts'],
    githubUrl: 'https://github.com/goodthinker9/expense-budget-management-system',
    demoUrl: 'https://expense-budget-management-system.vercel.app/',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=80&fit=crop',
  },
  {
    slug: 'fixmytown',
    title: 'FixMyTown',
    category: 'Full-Stack',
    tint: '#5fc9b0',
    description:
      'A civic issue reporting platform where residents report broken water points, power outages, potholes and garbage buildup with a photo and a map pin. Reports appear on a public map and list that anyone can filter by category, status or distance, and neighbours can upvote the issues they also care about. Every report keeps a status timeline, and admins get a review queue, one-click status updates and a dashboard with charts and an AI weekly summary.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Supabase', 'Vercel', 'Render'],
    githubUrl: 'https://github.com/goodthinker9/fixmytown',
    demoUrl: 'https://fixmytown-sigma.vercel.app',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&q=80&fit=crop',
  },
]

export const folderPositions = [
  { x: 10, y: 22 },
  { x: 9, y: 58 },
  { x: 23, y: 76 },
  { x: 78, y: 20 },
  { x: 88, y: 48 },
  { x: 74, y: 70 },
  { x: 87, y: 78 },
  { x: 24, y: 20 },
]

export const liveDemoCount = projects.filter((p) => p.demoUrl).length

export const techCount = new Set(projects.flatMap((p) => p.tags)).size
