import { motion } from 'framer-motion'
import SectionTransition from './SectionTransition'

const SKILLS = ['React', 'JavaScript', 'Node.js', 'Python', 'HTML5', 'CSS3', 'TypeScript', 'MongoDB']

function SkillsSection() {
  return (
    <SectionTransition id="habilidades" className="skills-section">
      <motion.h2
        style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '3rem'
        }}
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Habilidades
      </motion.h2>
      <motion.div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '2rem',
          overflow: 'visible'
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {SKILLS.map((skill, index) => (
          <motion.div
            key={skill}
            className="skill-card-animated"
            style={{
              padding: '2rem',
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              borderRadius: '20px',
              textAlign: 'center',
              cursor: 'pointer',
              position: 'relative'
            }}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{
              scale: 1.1,
              boxShadow: '0 10px 30px rgba(99, 102, 241, 0.3)',
              y: -5,
              zIndex: 20
            }}
          >
            <h3 style={{ fontSize: '1.5rem', color: '#ffffff', margin: 0 }}>{skill}</h3>
          </motion.div>
        ))}
      </motion.div>
    </SectionTransition>
  )
}

export default SkillsSection
