import { motion } from 'framer-motion'
import { skills } from '../data/portfolioData.jsx'

const categories = ['All', 'Frontend', 'Backend', 'Tools']

function Skills() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const grouped = {
    Frontend: skills.filter(s => s.category === 'Frontend'),
    Backend: skills.filter(s => s.category === 'Backend'),
    Tools: skills.filter(s => s.category === 'Tools'),
  }

  return (
    <section className="skills" id="skills">
      <div className="container">
        <motion.span
          className="section-label centered"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What I Work With
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span>Skills</span>
        </motion.h2>

        {Object.entries(grouped).map(([cat, catSkills]) => (
          <div className="skills-category" key={cat}>
            <motion.h4
              className="skills-cat-title"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {cat}
            </motion.h4>
            <motion.div
              className="skills-grid"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {catSkills.map((skill, index) => (
                <motion.div
                  className="skill-card"
                  key={index}
                  variants={fadeInUp}
                >
                  <div className="skill-icon">{skill.icon}</div>
                  <h3 className="skill-name">{skill.name}</h3>
                  <div className="skill-level-text">{skill.level}%</div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-progress"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.2, delay: index * 0.08, ease: 'easeOut' }}
                      viewport={{ once: true }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
