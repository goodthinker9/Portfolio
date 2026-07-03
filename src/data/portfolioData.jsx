import { 
  Code2, Database, Palette, GitBranch, 
  Terminal, Cloud, Server, Globe
} from 'lucide-react'

export const skills = [
  { name: 'React.js', level: 92, icon: <Code2 size={32} />, category: 'Frontend' },
  { name: 'JavaScript / ES6+', level: 90, icon: <Terminal size={32} />, category: 'Frontend' },
  { name: 'Node.js & Express', level: 88, icon: <Server size={32} />, category: 'Backend' },
  { name: 'MySQL & Workbench', level: 85, icon: <Database size={32} />, category: 'Backend' },
  { name: 'REST API Design', level: 87, icon: <Globe size={32} />, category: 'Backend' },
  { name: 'CSS / Tailwind', level: 90, icon: <Palette size={32} />, category: 'Frontend' },
  { name: 'Git & GitHub', level: 88, icon: <GitBranch size={32} />, category: 'Tools' },
  { name: 'Cloud & Deployment', level: 78, icon: <Cloud size={32} />, category: 'Tools' },
]

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-stack online store with product management, cart, secure checkout, and order tracking. Built with React, Node.js, and MySQL.',
    tech: ['React', 'Node.js', 'MySQL', 'Express'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    demoLink: '#',
    githubLink: '#',
    category: 'Full Stack',
  },
  {
    id: 2,
    title: 'Task Management System',
    description: 'Collaborative project management tool with real-time updates, team workspaces, role-based access, and MySQL-backed persistence.',
    tech: ['React', 'Express', 'MySQL', 'Socket.io'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80',
    demoLink: '#',
    githubLink: '#',
    category: 'Full Stack',
  },
  {
    id: 3,
    title: 'Restaurant Booking App',
    description: 'Online reservation platform with table management, real-time availability, and email confirmations.',
    tech: ['React', 'Node.js', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    demoLink: '#',
    githubLink: '#',
    category: 'Full Stack',
  },
  {
    id: 4,
    title: 'Analytics Dashboard',
    description: 'Business intelligence dashboard with interactive charts, data filtering, and exportable reports connected to a live MySQL database.',
    tech: ['React', 'Node.js', 'MySQL', 'Chart.js'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    demoLink: '#',
    githubLink: '#',
    category: 'Full Stack',
  },
  {
    id: 5,
    title: 'Real-Time Chat App',
    description: 'Messaging application with group chats, media sharing, message reactions, and persistent chat history in MySQL.',
    tech: ['React', 'Socket.io', 'Express', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80',
    demoLink: '#',
    githubLink: '#',
    category: 'Full Stack',
  },
  {
    id: 6,
    title: 'Blog & CMS Platform',
    description: 'Content management system with rich-text editor, categories, comments, and an admin panel — fully backed by MySQL.',
    tech: ['React', 'Node.js', 'MySQL', 'REST API'],
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',
    demoLink: '#',
    githubLink: '#',
    category: 'Full Stack',
  },
]

export const experience = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovations Co.',
    date: '2022 — Present',
    description: 'Lead development of enterprise-grade web applications using React and Node.js. Architect MySQL database schemas, design RESTful APIs, and mentor a team of junior developers.',
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    company: 'Digital Agency',
    date: '2020 — 2022',
    description: 'Delivered custom full-stack solutions for diverse clients. Collaborated closely with design and product teams to build performant, scalable applications with MySQL backends.',
  },
  {
    id: 3,
    title: 'Frontend Developer',
    company: 'StartupHub',
    date: '2018 — 2020',
    description: 'Built responsive React interfaces, contributed to the component library, and integrated frontend with Node.js + MySQL REST APIs.',
  },
]

export const socialLinks = [
  { name: 'GitHub', icon: 'github', link: '#' },
  { name: 'LinkedIn', icon: 'linkedin', link: '#' },
  { name: 'Twitter', icon: 'twitter', link: '#' },
]
