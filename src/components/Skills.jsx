import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  FaReact,
  FaJs,
  FaNode,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaDocker
} from 'react-icons/fa'
import { SiTypescript, SiMongodb, SiPostgresql, SiTailwindcss } from 'react-icons/si'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const skills = [
    { name: 'React', icon: FaReact, color: '#61DAFB', level: 90 },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', level: 95 },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', level: 85 },
    { name: 'Node.js', icon: FaNode, color: '#339933', level: 88 },
    { name: 'Python', icon: FaPython, color: '#3776AB', level: 80 },
    { name: 'HTML5', icon: FaHtml5, color: '#E34F26', level: 95 },
    { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6', level: 90 },
    { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4', level: 85 },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248', level: 75 },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', level: 80 },
    { name: 'Git', icon: FaGitAlt, color: '#F05032', level: 90 },
    { name: 'Docker', icon: FaDocker, color: '#2496ED', level: 70 }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5, rotate: -180 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 15
      }
    }
  }

  return (
    <section id="skills" className="skills" ref={ref}>
      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header">
          <motion.span
            className="section-number"
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            02
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ delay: 0.3 }}
          >
            Habilidades
          </motion.h2>
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              variants={itemVariants}
              whileHover={{
                scale: 1.1,
                rotate: [0, -5, 5, -5, 0],
                zIndex: 10
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="skill-icon"
                style={{ color: skill.color }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <skill.icon />
              </motion.div>
              <h3>{skill.name}</h3>
              <div className="skill-bar-container">
                <motion.div
                  className="skill-bar"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: 'easeOut' }}
                  style={{ backgroundColor: skill.color }}
                />
              </div>
              <span className="skill-level">{skill.level}%</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Skills
