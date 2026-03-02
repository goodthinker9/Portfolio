import { 
  Code2, Database, Palette, GitBranch, 
  Terminal, Cloud, Figma, Package 
} from 'lucide-react'

export const skills = [
  { name: 'React', level: 95, icon: <Code2 size={32} /> },
  { name: 'JavaScript', level: 90, icon: <Terminal size={32} /> },
  { name: 'Node.js', level: 85, icon: <Database size={32} /> },
  { name: 'CSS/SCSS', level: 92, icon: <Palette size={32} /> },
  { name: 'Git', level: 88, icon: <GitBranch size={32} /> },
  { name: 'Cloud Services', level: 80, icon: <Cloud size={32} /> },
  { name: 'UI/UX Design', level: 85, icon: <Figma size={32} /> },
  { name: 'TypeScript', level: 88, icon: <Code2 size={32} /> },
]

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured online shopping platform with cart, checkout, and payment integration.',
    tech: ['React', 'Node.js', 'MongoDB'],
    demoLink: '#',
    githubLink: '#',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates and team features.',
    tech: ['React', 'Firebase', 'Tailwind'],
    demoLink: '#',
    githubLink: '#',
  },
  {
    id: 3,
    title: 'Portfolio Generator',
    description: 'AI-powered portfolio builder that creates stunning personal websites.',
    tech: ['React', 'Python', 'OpenAI'],
    demoLink: '#',
    githubLink: '#',
  },
  {
    id: 4,
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for tracking social media performance and engagement.',
    tech: ['React', 'D3.js', 'API'],
    demoLink: '#',
    githubLink: '#',
  },
  {
    id: 5,
    title: 'Real-time Chat App',
    description: 'Messaging application with support for groups, media sharing, and reactions.',
    tech: ['React', 'Socket.io', 'Express'],
    demoLink: '#',
    githubLink: '#',
  },
  {
    id: 6,
    title: 'Weather Forecast App',
    description: 'Beautiful weather application with location-based forecasts and alerts.',
    tech: ['React', 'Weather API', 'CSS'],
    demoLink: '#',
    githubLink: '#',
  },
]

export const experience = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovations Inc.',
    date: '2022 - Present',
    description: 'Leading development of enterprise web applications. Mentoring junior developers and implementing best practices.',
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    company: 'Digital Solutions Agency',
    date: '2020 - 2022',
    description: 'Built custom web solutions for diverse clients. Collaborated with design teams to deliver pixel-perfect implementations.',
  },
  {
    id: 3,
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    date: '2018 - 2020',
    description: 'Developed responsive user interfaces and contributed to the company\'s design system.',
  },
]

export const socialLinks = [
  { name: 'GitHub', icon: 'github', link: '#' },
  { name: 'LinkedIn', icon: 'linkedin', link: '#' },
  { name: 'Twitter', icon: 'twitter', link: '#' },
]
