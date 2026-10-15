import { motion } from 'framer-motion'
import { Monitor, Server, Database, Wrench } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import '../styles/Skills.css'

const skillGroups = [
  {
    category: 'Frontend',
    icon: Monitor,
    color: '#4A90D9',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'React Router', 'Axios', 'Framer Motion'],
  },
  {
    category: 'Backend',
    icon: Server,
    color: '#7B68EE',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'Middleware', 'JWT'],
  },
  {
    category: 'Database',
    icon: Database,
    color: '#2ECC71',
    skills: ['MySQL', 'Relational Design', 'SQL Queries', 'JOINs', 'Foreign Keys', 'Aggregations'],
  },
  {
    category: 'Tools',
    icon: Wrench,
    color: '#E67E22',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vite', 'npm'],
  },
]

export default function Skills() {
  return (
    <PageTransition>
      <main className="skills-page page-wrapper">
        <div className="skills-container">
          <motion.div
            className="section-header"
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5}}
          >
            <h1>My <span className="accent">Skills</span></h1>
            <p>Technologies and tools I've worked with and continue to develop.</p>
          </motion.div>

          <div className="skills-groups">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                className="skill-group"
                initial={{opacity: 0, y: 30}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.5, delay: gi * 0.1}}
              >
                <div className="group-header">
                  <div className="group-icon" style={{color: group.color}}>
                    <group.icon size={24} />
                  </div>
                  <h2>{group.category}</h2>
                </div>
                <div className="skill-badges">
                  {group.skills.map((skill, si) => (
                    <motion.span
                      key={skill}
                      className="skill-badge"
                      initial={{opacity: 0, scale: 0.8}}
                      whileInView={{opacity: 1, scale: 1}}
                      viewport={{once: true}}
                      transition={{duration: 0.3, delay: gi * 0.05 + si * 0.05}}
                      whileHover={{scale: 1.08}}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </PageTransition>
  )
}
