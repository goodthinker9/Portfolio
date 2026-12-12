const groups = [
  {
    name: 'Frontend',
    note: 'Interfaces that stay fast and readable on any screen.',
    color: '#7db4e8',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'React Router', 'Vite'],
  },
  {
    name: 'Backend & data',
    note: 'APIs, authentication and relational data.',
    color: '#8fd6a8',
    skills: ['Node.js', 'Express', 'MySQL', 'JWT', 'Axios', 'REST APIs'],
  },
  {
    name: 'Tools & workflow',
    note: 'The daily setup for building and shipping.',
    color: '#a99bdc',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'npm'],
  },
]

export default function SkillsWindow() {
  return (
    <div className="skills-win">
      <div className="win-intro">
        <div>
          <h2>Skills</h2>
          <p>The tools I use to take an idea from sketch to a working product.</p>
        </div>
      </div>

      {groups.map((group) => (
        <section className="skill-group" key={group.name}>
          <header>
            <span className="skill-dot" style={{ background: group.color }} />
            <h3>{group.name}</h3>
          </header>
          <p className="skill-note">{group.note}</p>
          <div className="chips">
            {group.skills.map((skill) => (
              <span className="chip" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
