import PageTransition from '../components/PageTransition'
import ProjectCard from '../components/ProjectCard'
import { motion } from 'framer-motion'
import '../styles/Projects.css'

const projects = [
  {
    title: 'Course Management System',
    description: 'A full-stack web application for managing academic courses, enrollments, and student progress. Features user authentication, role-based access control, and a clean dashboard interface.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
    githubUrl: '#',
    demoUrl: null,
  },
  {
    title: 'Student Management System',
    description: 'Comprehensive platform for tracking student records, grades, attendance, and academic performance. Includes admin panel, reporting features, and relational database design.',
    tags: ['React', 'Node.js', 'MySQL', 'Express', 'Authentication'],
    githubUrl: '#',
    demoUrl: null,
  },
  {
    title: 'Inventory Management System',
    description: 'Business inventory tracker with product categorization, stock level monitoring, purchase orders, and supplier management. Built with real-time stock alerts.',
    tags: ['React', 'Node.js', 'MySQL', 'REST API', 'Axios'],
    githubUrl: '#',
    demoUrl: null,
  },
  {
    title: 'Expense & Budget Manager',
    description: 'Personal finance application for tracking expenses, setting budgets, and visualizing spending patterns. Features category-based filtering and monthly summaries.',
    tags: ['React', 'Node.js', 'MySQL', 'CSS Modules', 'Chart.js'],
    githubUrl: '#',
    demoUrl: null,
  },
]

export default function Projects() {
  return (
    <PageTransition>
      <main className="projects-page page-wrapper">
        <div className="projects-container">
          <motion.div
            className="section-header"
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5}}
          >
            <h1>My <span className="accent">Projects</span></h1>
            <p>Things I've built — management systems, full-stack apps, and more.</p>
            <p className="projects-note">
              ⚠️ GitHub and demo links are placeholders — real links will be added soon.
            </p>
          </motion.div>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} {...project} index={i} />
            ))}
          </div>
        </div>
      </main>
    </PageTransition>
  )
}
